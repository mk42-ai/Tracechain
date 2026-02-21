import { RefreshIcon } from "../../Icons";
import { BatchesTableRow } from "./types";

export const buttons = ["All Batches", "Anchored", "Processing", "Pending", "Failed"];

export const statusMap: Record<string, "anchored" | "pending" | "failed" | "processing"> = {
  Anchored: "anchored",
  Pending: "pending",
  Failed: "failed",
  Processing: "processing",
};

export const headerToKeyMap: Record<string, keyof BatchesTableRow> = {
  "Batch ID": "batchId",
  "Status": "status",
  "Anchor Time (UTC)": "anchorTime",
  "Event Count": "eventCount",
  "Block #": "block",
  "Merkle Root": "merkleRoot",
  "Gas Used": "gasUsed",
  // "Actions": "actions",
};

export const headers = [
  "Status",
  "Batch ID",
  "Anchor Time (UTC)",
  "Event Count",
  "Block #",
  "Merkle Root",
  "Gas Used",
  // "Actions",
];

export const batches: BatchesTableRow[] = [
  {
    id: "1",
    status: "Anchored",
    batchId: "batch-20251126-0049",
    anchorTime: "2025-11-26 00:49:18",
    eventCount: "4,102",
    block: "29894050",
    merkleRoot: "0x15b8a9...",
    gasUsed: "142,500",
    actions: ""
  },
  {
    id: "2",
    status: "Anchored",
    batchId: "batch-20251126-0034",
    anchorTime: "2025-11-26 00:34:12",
    eventCount: "3,890",
    block: "29894050",
    merkleRoot: "0x9a9af7...",
    gasUsed: "138,200",
    actions: ""
  },
  {
    id: "3",
    status: "Anchored",
    batchId: "batch-20251126-0019",
    anchorTime: "2025-11-26 00:19:05",
    eventCount: "5,221",
    block: "29894050",
    merkleRoot: "0x772c35...",
    gasUsed: "155,100",
    actions: ""
  },
  {
    id: "4",
    status: "Failed",
    batchId: "batch-20251125-2359",
    anchorTime: "2025-11-25 23:59:12",
    eventCount: "2,100",
    block: "",
    merkleRoot: "0xError...",
    gasUsed: "0",
    actions: (
      <div className="flex items-center gap-2 cursor-pointer">
        <RefreshIcon className="w-3 h-3 text-[#66B4CC] hover:text-[#8AD7F0]" />
      </div>
    ),
  },
  {
    id: "5",
    status: "Pending",
    batchId: "batch-20251126-0104",
    anchorTime: "Accumulating...",
    eventCount: "1,204",
    block: "",
    merkleRoot: "",
    gasUsed: "",
    actions: ""
  },
  {
    id: "6",
    status: "Failed",
    batchId: "batch-20251125-2359",
    anchorTime: "2025-11-25 23:59:12",
    eventCount: "2,100",
    block: "",
    merkleRoot: "0xError...",
    gasUsed: "0",
    actions: (
      <div className="flex items-center gap-2 cursor-pointer">
        <RefreshIcon className="w-3 h-3 text-[#66B4CC] hover:text-[#8AD7F0]" />
      </div>
    ),
  },
  {
    id: "7",
    status: "Pending",
    batchId: "batch-20251126-0104",
    anchorTime: "Accumulating...",
    eventCount: "1,204",
    block: "",
    merkleRoot: "",
    gasUsed: "",
    actions: ""
  },
  {
    id: "8",
    status: "Failed",
    batchId: "batch-20251125-2359",
    anchorTime: "2025-11-25 23:59:12",
    eventCount: "2,100",
    block: "",
    merkleRoot: "0xError...",
    gasUsed: "0",
    actions: (
      <div className="flex items-center gap-2 cursor-pointer">
        <RefreshIcon className="w-3 h-3 text-[#66B4CC] hover:text-[#8AD7F0]" />
      </div>
    ),
  },
  {
    id: "9",
    status: "Pending",
    batchId: "batch-20251126-0104",
    anchorTime: "Accumulating...",
    eventCount: "1,204",
    block: "",
    merkleRoot: "",
    gasUsed: "",
    actions: ""
  },
  {
    id: "10",
    status: "Failed",
    batchId: "batch-20251125-2359",
    anchorTime: "2025-11-25 23:59:12",
    eventCount: "2,100",
    block: "",
    merkleRoot: "0xError...",
    gasUsed: "0",
    actions: (
      <div className="flex items-center gap-2 cursor-pointer">
        <RefreshIcon className="w-3 h-3 text-[#66B4CC] hover:text-[#8AD7F0]" />
      </div>
    ),
  },
  {
    id: "11",
    status: "Pending",
    batchId: "batch-20251126-0104",
    anchorTime: "Accumulating...",
    eventCount: "1,204",
    block: "",
    merkleRoot: "",
    gasUsed: "",
    actions: ""
  },
];

export const statusStyles: Record<string, { bg: string; text: string }> = {
  anchored: {
    bg: "bg-[#0C212B]",
    text: "text-[#66B4CC]",
  },
  pending: {
    bg: "bg-[#1B1A1A]",
    text: "text-[#8D8D8D]",
  },
  failed: {
    bg: "bg-[#4B040480]",
    text: "text-[#FF6464]",
  },
  processing: {
    bg: "bg-[#1B1A1A]",
    text: "text-[#8D8D8D]",
  },
};

export const formatDateTime = (iso: string) => {
  if (!iso) return "--";
  const date = new Date(iso);

  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    // second: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
};

export const exportCSV = <T extends object>(
  rows: T[],
  headers: string[],
  headerToKeyMap: Record<string, keyof T>,
  fileName: string
) => {
  if (!rows || rows.length === 0) return;

  const csvHeaders = headers.join(",");

  const csvRows = rows.map(row =>
    headers
      .map(h => {
        const key = headerToKeyMap[h];      // type-safe key
        const val = key ? row[key] : "";    // access value safely
        return `"${String(val ?? "").replace(/"/g, '""')}"`;
      })
      .join(",")
  );

  const csvString = [csvHeaders, ...csvRows].join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${fileName}_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

