import React, { useRef, useEffect } from "react";
import { AppDispatch, RootState } from "../../../../store";
import { useDispatch, useSelector } from "react-redux";
import {
  addMessage,
  completeLastBotMessage,
  setInputText,
  setIsSending,
  setIsStreaming,
  updateLastBotMessage,
} from "../../../../store/slices/copilotSlice";
import { API_KEY, API_URL } from "../../../../constants";
import {
  ExecutePlugin,
  RetrievedPlugin,
  StatusLogType,
  TMetrics,
} from "../utils/types";
import {
  // appendBotMessageRedux,
  createBotMessage,
  createUserMessage,
  isApiErrorPayload,
} from "../utils/chatMessage";
import { SendMessagePayload } from "../types";
import { ExecutionLog } from "../utils/executionLogsTypes";
import { APP_ENV, PLUGIN_IDS_BY_ENV } from "../constants";

export const useCopilotChat = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { messages, isStreaming, isSending, sessionId, inputText } = useSelector(
    (state: RootState) => state.copilot
  );

  const executionLogRef = useRef<ExecutionLog | undefined>(undefined);
  const abortControllerRef = useRef<AbortController | null>(null);
  const stoppedRef = useRef(false);

  const executedAgents: ExecutePlugin[] = [];
  const retrievedAgents: RetrievedPlugin[] = [];

  const pluginIds = PLUGIN_IDS_BY_ENV[APP_ENV] ?? PLUGIN_IDS_BY_ENV.development;

  const payload: SendMessagePayload = {
    endpointId: "predefined-openai-gpt4.1",
    query: inputText.trim(),
    responseMode: "stream",
    debugMode: "on",
    pluginIds,
    modelConfigs: {
      fulfillmentPrompt: "",
      stopTokens: [],
      maxTokens: 0,
      temperature: 0.7,
      presencePenalty: 0,
      frequencyPenalty: 0,
      topP: 1,
    },
  };

  /** Persist survive page refresh */
  useEffect(() => {
    const wasRefreshed = sessionStorage.getItem("copilot_was_refreshed") === "1";
    sessionStorage.removeItem("copilot_was_refreshed");

    if (!wasRefreshed) return;

    if (isStreaming || isSending) {
      stoppedRef.current = true;

      dispatch(setIsStreaming(false));
      dispatch(setIsSending(false));

      dispatch(updateLastBotMessage({
        message: "[Stopped due to page refresh]",
        status: "error",
      }));
    }
  }, []);

  useEffect(() => {
    const markRefresh = () => {
      sessionStorage.setItem("copilot_was_refreshed", "1");
    };
    window.addEventListener("beforeunload", markRefresh);
    return () => {
      window.removeEventListener("beforeunload", markRefresh);
    };
  }, []);


  const handleSend = async () => {
    if (!inputText.trim() || isSending) return;

    const currentSessionId = sessionId;
    if (!currentSessionId) return console.error("No sessionId available");

    stoppedRef.current = false;
    executionLogRef.current = undefined;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    dispatch(setIsSending(true));
    dispatch(setIsStreaming(true));

    const userMessage = createUserMessage({ message: inputText.trim(), payload });
    dispatch(setInputText(""));
    dispatch(addMessage(userMessage));

    const botPlaceholder = createBotMessage({
      message: "",
      status: "streaming",
      isFetching: true,
      payload,
    });
    dispatch(addMessage(botPlaceholder));

    try {
      const response = await fetch(
        `${API_URL}/chat/v1/sessions/${currentSessionId}/query`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: API_KEY,
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to get the answer.";

        try {
          const errorBody = await response.json();
          if (errorBody?.message) {
            errorMessage = errorBody.message;
          }
        } catch {
          // ignore JSON parse failure
        }

        throw new Error(errorMessage);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("ReadableStream not supported");

      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        if (stoppedRef.current) break;
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (stoppedRef.current) break;
          const trimmed = line.trim();
          if (!trimmed || trimmed === "[DONE]" || trimmed.startsWith("event:")) continue;

          try {
            const parsed = JSON.parse(trimmed.replace(/^data:\s*/, ""));
            onMessage(parsed);
          } catch (err) {
            console.error("Failed to parse streamed line:", trimmed, err);
          }
        }
      }

      if (!stoppedRef.current) dispatch(completeLastBotMessage());
    } catch (err) {
      if (!stoppedRef.current) {
        console.error("Error sending message:", err);

        const message =
          err instanceof Error && err.message
            ? err.message
            : "Failed to get the answer.";

        showApiErrorAsBotMessage(message);
      }
    } finally {
      dispatch(setIsSending(false));
      dispatch(setIsStreaming(false));
      abortControllerRef.current = null;
    }
  };

  const onMessage = (data: unknown) => {
    if (stoppedRef.current) return;

    // String-based stream error
    if (typeof data === "string" && data.startsWith("[ERROR]")) {
      showApiErrorAsBotMessage(data.slice(8));
      stoppedRef.current = true;
      return;
    }

    // Object-based API error payload
    if (isApiErrorPayload(data)) {
      showApiErrorAsBotMessage(data.message);
      stoppedRef.current = true;
      return;
    }


    if (typeof data !== "object" || data === null) return;

    const messageData = data as Record<string, unknown>;

    const currentStatusLog = messageData.currentStatusLog as
      | { statusType?: string; executionLog?: ExecutionLog; retrievedAgents?: RetrievedPlugin[]; executedAgents?: ExecutePlugin[] }
      | undefined;

    if (currentStatusLog?.statusType === "execution_log_created") {
      executionLogRef.current = currentStatusLog.executionLog;
    }

    if (messageData.eventType === "fulfillment") {
      dispatch(updateLastBotMessage({
        message: messageData.answer as string | undefined,
        id: messageData.messageId as string,
        sessionId: messageData.sessionId as string,
        executionLog: executionLogRef.current,
      }));
    }

    if (messageData.eventType === "metricsLog") {
      dispatch(updateLastBotMessage({ metrics: messageData.publicMetrics as TMetrics | null }));
    }

    if (currentStatusLog?.retrievedAgents?.length) {
      retrievedAgents.push(...currentStatusLog.retrievedAgents);
    }

    if (messageData.eventType === "statusLog") {
      if (currentStatusLog?.executedAgents) executedAgents.push(...currentStatusLog.executedAgents);
      dispatch(updateLastBotMessage({ statusLogs: currentStatusLog ? [currentStatusLog as StatusLogType] : [], executedAgents }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleStop = () => {
    if (!isStreaming && !isSending) return;

    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    stoppedRef.current = true;

    dispatch(updateLastBotMessage({ message: "[Stopped]", status: "error" }));
    dispatch(setIsStreaming(false));
    dispatch(setIsSending(false));
  };

  const showApiErrorAsBotMessage = (errorMessage: string) => {
    dispatch(updateLastBotMessage({
      message: errorMessage,
      status: "error",
      isFetching: false,
    }));
  };


  return {
    inputText,
    setInputText: (value: string) => dispatch(setInputText(value)),
    messages,
    hasMessages: messages.length > 0,
    handleSend,
    handleKeyDown,
    isSending,
    isStreaming,
    handleStop,
  };
};
