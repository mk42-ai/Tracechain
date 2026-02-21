export interface BlockchainInfo {
  chainId: string;
  chainName: string;
  transactionHash: string;
  blockNumber: number;
  blockHash: string;
  explorerLink: string;
  contractAddress: string;
  gasUsed: number;
}

export interface BatchDetails {
  id: string;
  batchId: string;
  status: string;
  eventCount: number;
  blobPath: string;
  merkleRoot: string;
  blockchain: BlockchainInfo;
  anchoredAt: string;
  isCompliant: boolean;
}

export interface GetBatchParams {
  batchId: string;
}

export interface BlockchainInfo {
  chainId: string;
  transactionHash: string;
  blockNumber: number;
  explorerLink: string;
  contractAddress: string;
  gasUsed: number;
}

export interface BatchListType {
  id: string;
  batchId: string;
  status: string;
  eventCount: number;
  blobPath: string;
  merkleRoot: string;
  blockchain: BlockchainInfo;
  anchoredAt: string;
  isCompliant: boolean;
}

export interface GetBatchListParams {
  // pagination
  page?: number;
  limit?: number;

  // basic filters
  status?: string;
  isCompliant?: boolean;
  isAnchored?: boolean;

  // event count filters
  minEventCount?: number;
  maxEventCount?: number;

  // batch / merkle filters
  batchId?: string;
  merkleRoot?: string;

  // blockchain filters
  chainId?: number;
  chainName?: string;
  transactionHash?: string;
  blockNumber?: number;
  blockHash?: string;
  contractAddress?: string;

  // date filters (ISO strings)
  createdFrom?: string;
  createdTo?: string;
  updatedFrom?: string;
  updatedTo?: string;
  anchoredFrom?: string;
  anchoredTo?: string;
  
  // sorting
  sortBy?: "createdAt" | "updatedAt" | "anchoredAt";
  sortOrder?: "asc" | "desc";
  
  // search
  search?: string;
}

export interface BatchStats {
  totalBatches: number;
  totalAnchored: number;
  totalFailed: number;
  totalPending: number;
  totalProcessing: number;
  anchoredToday: number;
  complianceScore: number;
}
