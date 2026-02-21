import { v4 as uuidv4 } from "uuid";
import { ApiErrorPayload, SendMessagePayload } from "../types";
import { Dispatch, SetStateAction } from "react";
import { ExecutionLog } from "./executionLogsTypes";
import {
  AppendBotMessageType,
  BotMessageType,
  CreateBotMessageParams,
  ExecutePlugin,
  MessageType,
  StatusLogType,
  TCreateUserMessage,
  TMetrics,
  TReplaceLastBotMessage,
  UserMessageType,
} from "./types";
import { AppDispatch } from "../../../../store";
import { updateLastBotMessage } from "../../../../store/slices/copilotSlice";

export const isBotMessage = (message: MessageType): message is BotMessageType =>
  message?.author === "bot";

export const createUserMessage = ({
  message,
  payload,
}: TCreateUserMessage): UserMessageType => {
  return {
    id: uuidv4(),
    message,
    payloadData: payload,
    author: "user",
  };
};

export const createBotMessage = ({
  message = "",
  // id,
  sessionId,
  isFetching = false,
  status = "loading",
  executedAgents,
  executionLog,
  payload,
  metrics = null,
  file,
  thumbnail,
  videoUrl,
}: CreateBotMessageParams): BotMessageType => {
  return {
    id: uuidv4(),
    sessionId: sessionId || Date.now().toString(),
    message: status === "error" ? "" : message,
    errorMessage: status === "error" ? message : undefined,
    author: "bot",
    isFetching,
    status,
    executedAgents,
    executionLog,
    payloadData: payload,
    isOpenLogs: true,
    metrics,
    ...(file ? { file } : {}),
    ...(thumbnail ? { thumbnail } : {}),
    ...(videoUrl ? { videoUrl } : {}),
  };
};

export const replaceLastBotMessage = ({
  setMessages,
  status,
  id,
  sessionId,
  executionLog,
  executedAgents,
  message,
  file,
  payload,
  metrics = null,
  thumbnail,
  videoUrl,
}: TReplaceLastBotMessage) => {
  setMessages((prev) => [
    ...prev.slice(0, -1),
    createBotMessage({
      message,
      id,
      sessionId,
      isFetching: false,
      status,
      executedAgents,
      executionLog,
      payload,
      metrics,
      file,
      thumbnail,
      videoUrl,
    }),
  ]);
};

export const appendBotMessage = ({
  setMessages,
  statusLog,
  newMessage,
  executedAgents,
  id,
  sessionId,
  executionLog,
  errorMessage,
  payloadData,
  metrics = null,
}: AppendBotMessageType) => {
  setMessages((prev) => {
    const lastMessage = prev[prev.length - 1];
    const isLastBotMessage = isBotMessage(lastMessage);

    // If there's no bot message yet, create one
    if (!isLastBotMessage) {
      const botMessage = createBotMessage({
        message: newMessage || "",
        id,
        sessionId,
        isFetching: false,
        status: errorMessage ? "error" : "streaming",
        executedAgents,
        executionLog,
        payload: payloadData,
        metrics,
      });
      if (statusLog) {
        botMessage.statusLogs = [statusLog];
      }
      if (errorMessage) {
        botMessage.errorMessage = errorMessage;
      }
      return [...prev, botMessage];
    }

    // Update existing bot message
    return prev.map((message, index) => {
      if (isBotMessage(message) && index === prev.length - 1) {
        const statusLogs = message?.statusLogs ? [...message.statusLogs] : [];
        if (statusLog) {
          statusLogs.push(statusLog);
        }
        const currentMessage = `${message.message}${newMessage || ""}`;
        const arabicChars = /[\u0600-\u06FF]/;

        return {
          ...message,
          message: currentMessage,
          id,
          sessionId,
          isFetching: false,
          status: errorMessage ? "error" : "streaming",
          executedAgents: executedAgents?.length
            ? executedAgents
            : message.executedAgents,
          statusLogs,
          errorMessage: errorMessage || message.errorMessage,
          rtl: arabicChars.test(currentMessage), //* align message to right side
          executionLog,
          payloadData: payloadData,
          metrics: metrics || message.metrics,
        };
      }
      return message;
    });
  });
};

export const botStreamingCompleted = (
  setMessages: Dispatch<SetStateAction<MessageType[]>>
) => {
  setMessages((prev) =>
    prev.map((message, index) => {
      if (isBotMessage(message) && index === prev.length - 1) {
        return {
          ...message,
          status: "complete",
          isFetching: false,
          statusLogList: undefined,
        };
      }
      return message;
    })
  );
};

type AppendBotMessageReduxArgs = {
  dispatch: AppDispatch;
  newMessage?: string;
  executedAgents?: ExecutePlugin[];
  statusLog?: StatusLogType;
  errorMessage?: string;
  executionLog?: ExecutionLog;
  payloadData?: SendMessagePayload;
  metrics?: TMetrics | null;
};

export const appendBotMessageRedux = ({
  dispatch,
  newMessage,
  executedAgents,
  statusLog,
  errorMessage,
  executionLog,
  payloadData,
  metrics,
}: AppendBotMessageReduxArgs) => {
  dispatch(
    updateLastBotMessage({
      message: newMessage,
      executedAgents,
      executionLog,
      payloadData,
      metrics,
      errorMessage,
      status: errorMessage ? "error" : "streaming",
      statusLogs: statusLog ? [statusLog] : undefined,
    })
  );
};

export const isApiErrorPayload = (data: unknown): data is ApiErrorPayload => {
  return (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof (data as Record<string, unknown>).message === "string"
  );
};
