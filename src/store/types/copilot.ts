import { MessageType } from "../../components/Pages/CopilotAI/utils/types";

export interface CopilotStateProps {
  inputText: string;
  isSending: boolean;
  isPaused: boolean;
  isStreaming: boolean;
  abortController?: AbortController;
  isSessionCreating: boolean;
  sessionId: string | null;
  messages: MessageType[];
}
