export interface CreateChatSessionData {
  data: {
    id: string;
  };
}

export interface CreateChatSessionResponse {
  message: string;
  data: CreateChatSessionData;
}

export interface SubmitChatQueryPayload {
  sessionId: string;
  endpointId: string;
  query: string;
  agentIds?: string[];
  responseMode: "sync" | "stream";
  reasoningMode?: string;
  modelConfigs: {
    fulfillmentPrompt: string;
    stopSequences: string[];
    temperature: number;
    topP: number;
    maxTokens: number;
    presencePenalty: number;
    frequencyPenalty: number;
  };
}

export interface SubmitChatQueryMetrics {
  fulfillmentTimeSec: number;
  inputTokens: number;
  outputTokens: number;
  ragTimeSec: number;
  totalTimeSec: number;
  totalTokens: number;
}

export interface SubmitChatQueryContextMetadata {
  key: string;
  value: string;
}

export interface SubmitChatQueryResult {
  sessionId: string;
  messageId: string;
  answer: string;
  metrics: SubmitChatQueryMetrics;
  status: string;
  contextMetadata: SubmitChatQueryContextMetadata[];
}

export interface SubmitChatQueryResponseData {
  message: string;
  data: SubmitChatQueryResult;
}

export interface SubmitChatQueryResponse {
  message: string;
  data: SubmitChatQueryResponseData;
}
