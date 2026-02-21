import {
  EventMetadata,
  Primitive,
} from "../../../components/Pages/Dashboard/types";

export interface GetEventsListParams {
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "updatedAt" | "anchoredAt";
  sortOrder?: "asc" | "desc";
  batchId?: string;
  eventId?: string;
  eventType?: "RESOURCE_USAGE" | string;
  eventHash?: string;
  anchored?: boolean;
  createdFrom?: string;
  createdTo?: string;
  updatedFrom?: string;
  updatedTo?: string;
  anchoredFrom?: string;
  anchoredTo?: string;
}

export interface KeyValue {
  Key: string;
  Value: string | KeyValue[];
}

export interface GetEventsListResponse {
  message: string;
  data: EventItem[];
}

export interface VerifyEventQueryParams {
  eventId: string;
}

export interface VerifyEventRequestBody {
  eventId: string;
}

export interface VerifyEventResponseData {
  isValid: boolean;
}

export interface VerifyEventResponse {
  message: string;
  data: VerifyEventResponseData;
}

export interface TamperEventQueryParams {
  eventId: string;
}

export interface TamperResourceUsage {
  gpuSeconds: number;
  tokensIn: number;
  tokensOut: number;
  memoryUsed: number;
}

export interface TamperLogPayload {
  requestId: string;
  userId: string;
  prompt: string;
  response: string;
  statusCode: number;
  latencyMs: number;
}

export interface TamperEventMetadata {
  eventId: string;
  eventType: string;
  companyId: string;
  agentId: string;
  endpointId: string;
  outputTokens: number;
  inputTokens: number;
  reasoningMode: string;
  modelId: string;
  clusterId: string;
  gpuPoolId: string;
  region: string;
  timestamp: string;
  resourceUsage: TamperResourceUsage;
  logPayload: TamperLogPayload;
}

export interface TamperEventRequestBody {
  eventId: string;
  metadata: EventMetadata;
}

export interface TamperEventResponseData {
  eventId: string;
  tampered: boolean;
}

export interface UnTamperEventQueryParams {
  eventId: string;
}

export interface UnTamperEventRequestBody {
  eventId: string;
}

export interface MerkleProof {
  rootHash: string;
}

export type GetEventByIdParams = {
  sortBy?: "createdAt" | "updatedAt" | "anchoredAt";
  sortOrder?: "asc" | "desc";
  batchId?: string;
  eventType?: "RESOURCE_USAGE" | "TRANSACTION" | "ANCHOR" | string;
  eventHash?: string;
  anchored?: boolean;
  createdFrom?: string;
  createdTo?: string;
  updatedFrom?: string;
  updatedTo?: string;
  anchoredFrom?: string;
  anchoredTo?: string;
  agentId?: string;
};

export interface ApiKeyValue {
  Key: string;
  Value: Primitive | ApiKeyValue[] | ApiKeyValue[][];
}

export interface BlockchainInfo {
  chainId: string;
  chainName: string;
  transactionHash: string;
  blockNumber: number;
  explorerLink: string;
  contractAddress: string;
  gasUsed: number;
}

export interface BatchInfo {
  id: string;
  batchId: string;
  status: string;
  eventCount: number;
  merkleRoot: string;
  blockchain: BlockchainInfo;
  anchoredAt: string;
  isCompliant: boolean;
}

export interface EventItem {
  id: string;
  eventId: string;
  batchId: string;
  eventType: string;
  metadata: ApiKeyValue[];
  eventHash: string;
  anchored: boolean;
  logUri: string;
  anchoredAt?: string;
  merkleProof?: MerkleProof;
  batch?: BatchInfo;
}

export interface EventSecuredCountData {
  count: number;
}

export interface EventSecuredCountResponse {
  message: string;
  data: EventSecuredCountData;
}
