import { CopilotStateProps } from "../types/copilot";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  BotMessageType,
  MessageType,
} from "../../components/Pages/CopilotAI/utils/types";

const initialState: CopilotStateProps = {
  inputText: "",
  isSending: false,
  isPaused: false,
  isStreaming: false,
  isSessionCreating: false,
  sessionId: null,
  messages: [],
};

const copilotReducer = createSlice({
  name: "copilot",
  initialState,
  reducers: {
    setInputText: (state, action: PayloadAction<string>) => {
      state.inputText = action.payload;
    },

    setIsSending: (state, action: PayloadAction<boolean>) => {
      state.isSending = action.payload;
    },

    setIsPaused: (state, action: PayloadAction<boolean>) => {
      state.isPaused = action.payload;
    },

    setIsStreaming: (state, action: PayloadAction<boolean>) => {
      state.isStreaming = action.payload;
    },

    setAbortController: (
      state,
      action: PayloadAction<AbortController | undefined>
    ) => {
      state.abortController = action.payload;
    },

    setIsSessionCreating: (state, action: PayloadAction<boolean>) => {
      state.isSessionCreating = action.payload;
    },

    setSessionId: (state, action: PayloadAction<string | null>) => {
      state.sessionId = action.payload;
    },

    addMessage: (state, action: PayloadAction<MessageType>) => {
      state.messages.push(action.payload);
    },

    setMessages: (state, action: PayloadAction<MessageType[]>) => {
      state.messages = action.payload || [];
    },
    updateLastBotMessage: (
      state,
      action: PayloadAction<Partial<Omit<BotMessageType, "author">>>
    ) => {
      const lastMessage = state.messages[state.messages.length - 1];

      if (!lastMessage || lastMessage.author !== "bot") return;

      // Append streamed text
      if (typeof action.payload.message === "string") {
        lastMessage.message =
          (lastMessage.message ?? "") + action.payload.message;
      }

      // Append status logs instead of overwriting
      if (action.payload.statusLogs?.length) {
        lastMessage.statusLogs = [
          ...(lastMessage.statusLogs ?? []),
          ...action.payload.statusLogs,
        ];
      }

      // Assign remaining fields safely
      Object.assign(lastMessage, {
        ...action.payload,
        message: lastMessage.message,
        statusLogs: lastMessage.statusLogs,
      });
    },
    completeLastBotMessage: (state) => {
      const lastIndex = state.messages.length - 1;
      const lastMessage = state.messages[lastIndex];

      if (!lastMessage || lastMessage.author !== "bot") return;

      state.messages[lastIndex] = {
        ...lastMessage,
        status: "complete",
        isFetching: false,
      };
    },

    resetCopilot: (state) => {
      state.inputText = "";
      state.isSending = false;
      state.isSessionCreating = false;
      state.sessionId = null;
      state.messages = [];
    },
  },
});

export const {
  setInputText,
  setIsSending,
  setIsSessionCreating,
  setSessionId,
  addMessage,
  setMessages,
  resetCopilot,
  setIsPaused,
  setIsStreaming,
  setAbortController,

  /* new exports */
  updateLastBotMessage,
  completeLastBotMessage,
} = copilotReducer.actions;

export default copilotReducer.reducer;
