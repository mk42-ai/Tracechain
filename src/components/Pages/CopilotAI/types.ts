import { RefObject } from "react";
import { MessageType } from "./utils/types";

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
}

export interface CopilotAIProps {
  messages: ChatMessage[];
}

export interface CopilotMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
}

export interface CopilotAIProps {
  messages: CopilotMessage[];
}

export interface InputTextBoxProps {
  inputText: string;
  setInputText: React.Dispatch<React.SetStateAction<string>>;
  handleSend: () => void;
  handleKeyDown: (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  isSending: boolean;
  promotedMessages?: string[];
  showScrollButton?: boolean;
  scrollToBottom?: () => void;
  isStreaming: boolean;
  handleStop: () => void;
  isSessionCreating: boolean;
}

export interface MessageBoxProps {
  messages: MessageType[];
  isSending?: boolean;
}

export interface UseCopilotChatProps {
  messages: CopilotMessage[];
  setMessages: React.Dispatch<React.SetStateAction<CopilotMessage[]>>;
}

export interface ActionCardProps {
  Icon: React.ElementType;
  title: string;
  description: string;
}

export type SendMessagePayload = {
  endpointId: string;
  query: string;
  pluginIds: string[];
  reasoningMode?: string;
  responseMode: "stream" | "sync" | "webhook";
  debugMode?: "on" | "off";
  modelConfigs: {
    fulfillmentPrompt: string;
    stopTokens: string[];
    maxTokens: number;
    temperature: number;
    presencePenalty: number;
    frequencyPenalty: number;
    topP: number;
  };
  fulfillmentOnly?: boolean;
  regenerate?: {
    messageId: string;
  };
};

export type StoredMessages = {
  messages: MessageType[];
  timestamp: number;
};

export interface UseScrollToBottomButtonProps<
  T extends HTMLElement = HTMLElement
> {
  containerRef: RefObject<T | null>;
  isStreaming: boolean;
  isSending: boolean;
}

export interface PromotedMessagesCarouselProps {
  messages: string[];
  onSelect: (msg: string) => void;
}

export interface StopSendButtonProps {
  isStreaming: boolean;
  isSending: boolean;
  isSessionCreating: boolean;
  inputText: string;
  handleSend: () => void;
  handleStop: () => void;
}

export interface ApiErrorPayload {
  message: string;
  errorCode?: string;
}
