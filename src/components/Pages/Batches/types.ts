export interface BatchesBodyProps {
  batches: BatchesTableRow[];
  filterStatus: string;
  buttons: string[];
  onFilterClick: (status: string) => void;
  loading?: boolean;
  handleLoadMore?: (e: React.UIEvent<HTMLDivElement>) => void;
  from?: string;
  setFrom?: (value: string) => void;
  to?: string;
  setTo?: (value: string) => void;
  handleTimeRange: (from: string, to: string) => void;
  loadingMore?: boolean;
}
export interface BatchesTableRow {
  id: string;
  status: string;
  batchId: string;
  anchorTime: string;
  eventCount: string;
  block: string;
  merkleRoot: string;
  gasUsed: string;
  actions?: React.ReactNode;
}

export interface BatchParams {
  status?: string;
  page: number;
  limit: number;
  search?: string;
  createdFrom?: string;
  createdTo?: string;
}

export interface BatchesTableProps {
  data: BatchesTableRow[];
  headers: string[];
  selectedIds?: string[];
  selectAll?: boolean;
  onToggleAll?: () => void;
  onToggleRow?: (id: string) => void;
  loading?: boolean;
  handleLoadMore?: (e: React.UIEvent<HTMLDivElement>) => void;
  loadingMore?: boolean;
}

export interface BatchesHeaderProps {
  onSearch: (query: string) => void;
}

export interface DateRangeFilterProps {
  from?: string;
  setFrom?: (value: string) => void;
  to?: string;
  setTo?: (value: string) => void;
  onApply: (from?: string, to?: string) => void;
}

export type BatchStatus = "anchored" | "pending" | "failed" | "processing";
