import { Dispatch, SetStateAction } from "react";
import {
  EventItem,
  VerifyEventResponseData,
} from "../../../api/services/events/types";
import { useDashboardEvent } from "./hook/useDashboardEvent";
import { CustomTooltipProps } from "../../CustomTooltip/type";
import { StatusLogType } from "../CopilotAI/utils/types";

export interface DashboardTableRow {
  id: string;
  status: string;
  batchId: string;
  anchorTime: string;
  eventCount: string;
  merkleRoot: string;
}

export interface DashboardTableProps {
  title?: string;
  data: DashboardTableRow[];
  headers: string[];
  loading?: boolean;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
  hasMore?: boolean;
  loadingMore?: boolean;
}

export interface DashboardBodyProps {
  totalBatches: number | undefined;
  todayBatches: number | undefined;
  failedBatches: number | undefined;
  complianceScore: number | undefined;
  batches: DashboardTableRow[];
  loading?: boolean;
  Statsloading?: boolean;
  onScrollEnd?: (e: React.UIEvent<HTMLDivElement>) => void;
  events: EventItem[];
  loadingEvent?: boolean;
  verifyResult?: VerifyEventResponseData | null;
  verifyLoading?: boolean;
  verifyError?: string | null;
  hasMore?: boolean;
  eventInspector: ReturnType<typeof useDashboardEvent>;
  loadingMore?: boolean;
}

export interface DashboardCollectiveCardsProps {
  totalBatches: number | undefined;
  todayBatches: number | undefined;
  failedBatches: number | undefined;
  complianceScore: number | undefined;
  loading?: boolean;
  events: EventItem[];
  loadingEvent?: boolean;
  eventInspector: ReturnType<typeof useDashboardEvent>;
}

export interface EventTableProps {
  events: EventItem[];
  onEventIdChange: (eventId: string) => void;
  verifyResult?: VerifyEventResponseData | null;
  setVerifyResult: Dispatch<SetStateAction<VerifyEventResponseData | null>>;
  verifyLoading?: boolean;
  verifyError?: string | null;
  eventInspector: ReturnType<typeof useDashboardEvent>;
}

export interface MetadataItem {
  Key: string;
  Value: Primitive | MetadataItem[] | MetadataItem[][];
}

export type Primitive = string | number | boolean | null;

export interface EventMetadata {
  [key: string]: Primitive | EventMetadata | (Primitive | EventMetadata)[];
}
export type EventMetadataArray = EventMetadata[];
export interface EventMetadataObject {
  [key: string]: EventMetadata;
}

export type EventMetadataValue = Primitive | EventMetadata;

export interface Change {
  path: string;
  oldValue: string | number | null;
  newValue: string | number | null;
}

export interface CustomDropdownProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
  loading?: boolean;
  loadingMore?: boolean;
  scrollRef?: React.RefObject<HTMLDivElement | null>; // container from usePaginatedFetch
  handleLoadMore?: (e: React.UIEvent<HTMLDivElement>) => void; // from usePaginatedFetch
}

export type DetectionStatus = "tampered" | "clean" | "fixed" | null;

export interface TamperResponse {
  message: "success";
  data: {
    eventId: string;
    tampered: boolean;
  };
}
export interface IconButtonWithTooltipProps {
  tooltip: string | CustomTooltipProps;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  tooltipPosition?: "top" | "bottom" | "left" | "right";
  size?: number;
  wrapText?: boolean | "soft" | "hard";
  maxWidth?: number;
  lineClamp?: number;
}

export interface EventDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: EventMetadata | null; // allow null
  onChange: (path: string, value: EventMetadataValue) => void;
  editMode: boolean;
}

export interface EventResponseProps {
  data: EventMetadata | null;
  editMode: boolean;
  message: string;
}

export interface EventQueryProps {
  data: EventMetadata | null;
  editMode: boolean;
}

export interface ExecutionPlanProps {
  data: EventMetadata | null;
  statusLogs?: StatusLogType[];
}

export interface RenderMetadataProps {
  data: EventMetadata;
  path?: string;
  onChange: (path: string, value: EventMetadataValue) => void;
  editMode: boolean;
  DataType?: string;
  depth?: number;
  omitKeys?: string[];
}

export interface DashboardCardProps {
  title: string;
  value: React.ReactNode;
  extraText?: string;
  icon?: React.ReactNode;
  iconColor?: string;
  suffix?: string;
}

export type NestedMetadata =
  | Primitive
  | NestedMetadata[]
  | { [key: string]: NestedMetadata };

export interface TamperDetectionProps {
  eventInspector: ReturnType<typeof useDashboardEvent>;
}

export interface OnChainAnchorProps {
  eventInspector: ReturnType<typeof useDashboardEvent>;
}

export interface EventDataPanelProps {
  editableMetadata: EventMetadata;
  editMode: boolean;
  tamperLoading: boolean;
  verifyLoading: boolean;
  handleStartEdit: () => void;
  handleSaveModification: () => void;
  handleVerifyClick: () => void;
  handleMetadataChange: (path: string, value: NestedMetadata) => void; // correct signature
  openModal: () => void;
}