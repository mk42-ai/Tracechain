import { Dispatch, SetStateAction } from "react";
import { SendMessagePayload } from "../types";
import { ExecutionLog } from "./executionLogsTypes";

export interface InputParams {
  operationId?: string;
  pathParams?: Record<string, string>;
  queryParams?: Record<string, string>;
  bodyParams?: Record<string, string>;
  analysisPrompt?: string;
  analysisContextData?: string;
}

export type StepExecutionOutput = {
  description?: string;
  stepId: string;
  stage: string;
  pluginId?: string;
  pluginName?: string;
  inputParams?: InputParams;
  output: string;
  isExecuted: boolean;
  isSuccess: boolean;
  executionTimeInMilliseconds: number;
  error?: string;
};

export type BotMessageStatus = "streaming" | "complete" | "error" | "loading";

export type ExecutePlugin = {
  pluginId: string;
  name: string;
  identifier:
    | "rest_api"
    | "mqtt"
    | "media_knowledge"
    | "youtube"
    | "document"
    | "audio"
    | "video"
    | "image"
    | "vision";
  url: string;
  method: string;
  bodyParams: {
    todo: string;
  };
  statusCode: number;
};

export type TStatusLogsStatusType =
  | "analyzing"
  | "plan_created"
  | "agents_retrieved"
  | "executing"
  | "execution_completed"
  | "execution_log_created"
  | "fulfilling"
  | "fulfillment_completed";

export type RetrievedPlugin = {
  pluginId: string;
  name: string;
  identifier:
    | "rest_api"
    | "mqtt"
    | "media_knowledge"
    | "youtube"
    | "document"
    | "audio"
    | "video"
    | "image"
    | "vision";
  url: string;
  method: string;
  queryParams?: {
    ip: string;
  };
  bodyParams?: { company_name?: string; name?: string };
  statusCode: number;
};

type AgentStep = {
  agentId: string;
  operationId: string;
};

export type QueryPlanStepsType = {
  query: string;
  depends: number[]; // Indices of dependent steps
  agents: AgentStep[];
};

export type QueryPlanType = {
  objective: string;
  steps: QueryPlanStepsType[];
};

export type StatusLogType = {
  stepQuery?: string;
  statusType: TStatusLogsStatusType;
  statusMessage: string;
  retrievedAgents: RetrievedPlugin[];
  executedAgents: ExecutePlugin[];
  executionLog?: ExecutionLog;
  time?: Date;
  queryPlan?: QueryPlanType;
  stepExecutionOutput?: StepExecutionOutput; // for rag v2
  //   executionPlan?: any; // for rag v2, initial execution plan
};

export type TMetrics = {
  fulfillmentTimeSec: number;
  inputTokens: number;
  outputTokens: number;
  ragTimeSec: number;
  totalTimeSec: number;
  totalTokens: number;
};

export type BotMessageType = {
  id: string;
  sessionId: string;
  message: string;
  file?: {
    name: string;
    type: string;
    url: string;
    searchLevel?: string;
    id?: string;
  } | null;
  author: "bot";
  errorMessage?: string;
  isFetching: boolean;
  status: BotMessageStatus;
  executedAgents?: ExecutePlugin[];
  statusLogs?: StatusLogType[];
  rtl?: boolean;
  executionLog?: ExecutionLog;
  payloadData?: SendMessagePayload;
  metrics: TMetrics | null;
  isOpenLogs: boolean;
  thumbnail?: string;
  videoUrl?: string;
};

export type UserMessageType = {
  id: string;
  message: string;
  file?: {
    name: string;
    type: string;
    url: string;
    searchLevel?: string;
    id?: string;
  } | null;
  errorMessage?: string;
  author: "user";
  rtl?: boolean;
  isFetching?: boolean;
  hideLogo?: boolean;
  status?: BotMessageStatus;
  payloadData?: SendMessagePayload;
  metrics?: TMetrics | null;
  statusLogs?: unknown[];
  thumbnail?: string;
  videoUrl?: string;
};

export type MessageType = BotMessageType | UserMessageType;

export type CreateBotMessageParams = {
  message?: string;
  id?: string;
  sessionId?: string;
  isFetching?: boolean;
  status?: BotMessageStatus;
  executedAgents?: ExecutePlugin[];
  executionLog?: ExecutionLog;
  payload?: SendMessagePayload;
  metrics?: TMetrics | null;
  file?: {
    name: string;
    type: string;
    url: string;
    searchLevel?: string;
    id?: string;
  };
  thumbnail?: string;
  videoUrl?: string;
};

export type TCreateUserMessage = {
  message: string;
  payload: SendMessagePayload;
};

export type TReplaceLastBotMessage = {
  setMessages: Dispatch<SetStateAction<MessageType[]>>;
  message: string;
  status: BotMessageStatus;
  id?: string;
  sessionId?: string;
  executedAgents?: ExecutePlugin[];
  executionLog?: ExecutionLog;
  payload?: SendMessagePayload;
  metrics?: TMetrics | null;
  thumbnail?: string;
  videoUrl?: string;
  file?: {
    name: string;
    type: string;
    url: string;
    searchLevel?: string;
    id?: string;
  };
};

export type AppendBotMessageType = {
  setMessages: Dispatch<SetStateAction<MessageType[]>>;
  statusLog?: StatusLogType;
  newMessage?: string;
  executedAgents?: ExecutePlugin[];
  id: string;
  sessionId: string;
  errorMessage?: string;
  executionLog?: ExecutionLog;
  payloadData: SendMessagePayload;
  metrics?: TMetrics | null;
};
