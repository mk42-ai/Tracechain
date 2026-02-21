import {
  EventItem,
  GetEventsListParams,
} from "../../../api/services/events/types";

// Represents a single row in the Access Log Table
export interface AccessLogTableRow {
  id: string;
  eventId: string;
  eventType: string;
  logUri?: string; // optional if log is not available
  time?: string;
  user?: string;
  apiKey?: string;
  ip?: string;
  endpoint?: string;
  method?: string;
  resultCode?: string;
  resultTone?: ResultTone;
}

export type ResultTone = "success" | "error" | "throttle";

// Props for the AccessLogTable component
export interface AccessLogTableProps {
  title?: string;
  data: AccessLogTableRow[];
  headers: string[];
  loading: boolean;
  loadingMore?: boolean;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  handleLoadMore?: (e: React.UIEvent<HTMLDivElement>) => void;
  error?: string | null;
}

// Detailed request info for a selected row
export interface RequestDetailsData {
  selectedKey: string;
  apiKeyMasked: string;
  environment: string;
  createdAt: string;
  lastUsed: string;
  lastUsedContext: string;
  owner: string;
  scopes: string[];
  auditTrail: string;
}

// Result of the access log fetching hook
export interface UseEventsListResult {
  data: EventItem[];
  loading: boolean;
  loadingMore?: boolean;
  hasMore?: boolean;
  error: string | null;
  refetch: (params?: GetEventsListParams) => void;
  containerRef?: React.RefObject<HTMLDivElement>;
  handleLoadMore?: (e: React.UIEvent<HTMLDivElement>) => void;
}

// Props for the AccessLogBody component
export interface AccessLogBodyProps {
  tableData: AccessLogTableRow[];
  loading: boolean;
  loadingMore?: boolean;
  error: string | null;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  handleLoadMore?: (e: React.UIEvent<HTMLDivElement>) => void;
  onRefresh?: () => void;
}

// export interface AccessLogTableRow {
//   id: string;
//   time: string;
//   user: string;
//   apiKey: string;
//   ip: string;
//   endpoint: string;
//   method: string;
//   resultCode: string;
//   resultTone: "success" | "error" | "throttle";
// }
