import { AccessLogTableRow, RequestDetailsData } from "./types";

// export const headerToKeyMap: Record<string, keyof AccessLogTableRow> = {
//   "Time (UTC)": "time",
//   "User / API key": "user",
//   IP: "ip",
//   Endpoint: "endpoint",
//   Method: "method",
//   Result: "resultCode",
// };

// export const headers = ["Time (UTC)", "User / API key", "IP", "Endpoint", "Method", "Result"];

// export const accessLog: AccessLogTableRow[] = [
//   {
//     id: "log-1",
//     time: "2025-11-27 08:21:02",
//     user: "rta-prod-ingestor",
//     apiKey: "trc_live_52a9...b4b9",
//     ip: "192.168.4.12",
//     endpoint: "/v1/ingest/events",
//     method: "POST",
//     resultCode: "200",
//     resultTone: "success",
//   },
//   {
//     id: "log-2",
//     time: "2025-11-27 07:58:10",
//     user: "copilot-analytics",
//     apiKey: "trc_live_9f3d...8a11",
//     ip: "10.0.12.5",
//     endpoint: "/v1/batches",
//     method: "GET",
//     resultCode: "200",
//     resultTone: "success",
//   },
//   {
//     id: "log-3",
//     time: "2025-11-27 06:12:33",
//     user: "unknown-client",
//     apiKey: "N/A",
//     ip: "185.23.44.19",
//     endpoint: "/v1/keys",
//     method: "POST",
//     resultCode: "401",
//     resultTone: "error",
//   },
//   {
//     id: "log-4",
//     time: "2025-11-27 05:44:09",
//     user: "legacy-migration",
//     apiKey: "trc_live_dead...beef",
//     ip: "172.16.2.14",
//     endpoint: "/v1/ingest/events",
//     method: "POST",
//     resultCode: "429",
//     resultTone: "throttle",
//   },
//   {
//     id: "log-1",
//     time: "2025-11-27 08:21:02",
//     user: "rta-prod-ingestor",
//     apiKey: "trc_live_52a9...b4b9",
//     ip: "192.168.4.12",
//     endpoint: "/v1/ingest/events",
//     method: "POST",
//     resultCode: "200",
//     resultTone: "success",
//   },
//   {
//     id: "log-2",
//     time: "2025-11-27 07:58:10",
//     user: "copilot-analytics",
//     apiKey: "trc_live_9f3d...8a11",
//     ip: "10.0.12.5",
//     endpoint: "/v1/batches",
//     method: "GET",
//     resultCode: "200",
//     resultTone: "success",
//   },
//   {
//     id: "log-3",
//     time: "2025-11-27 06:12:33",
//     user: "unknown-client",
//     apiKey: "N/A",
//     ip: "185.23.44.19",
//     endpoint: "/v1/keys",
//     method: "POST",
//     resultCode: "401",
//     resultTone: "error",
//   },
//   {
//     id: "log-4",
//     time: "2025-11-27 05:44:09",
//     user: "legacy-migration",
//     apiKey: "trc_live_dead...beef",
//     ip: "172.16.2.14",
//     endpoint: "/v1/ingest/events",
//     method: "POST",
//     resultCode: "429",
//     resultTone: "throttle",
//   },
//   {
//     id: "log-1",
//     time: "2025-11-27 08:21:02",
//     user: "rta-prod-ingestor",
//     apiKey: "trc_live_52a9...b4b9",
//     ip: "192.168.4.12",
//     endpoint: "/v1/ingest/events",
//     method: "POST",
//     resultCode: "200",
//     resultTone: "success",
//   },
//   {
//     id: "log-2",
//     time: "2025-11-27 07:58:10",
//     user: "copilot-analytics",
//     apiKey: "trc_live_9f3d...8a11",
//     ip: "10.0.12.5",
//     endpoint: "/v1/batches",
//     method: "GET",
//     resultCode: "200",
//     resultTone: "success",
//   },
//   {
//     id: "log-3",
//     time: "2025-11-27 06:12:33",
//     user: "unknown-client",
//     apiKey: "N/A",
//     ip: "185.23.44.19",
//     endpoint: "/v1/keys",
//     method: "POST",
//     resultCode: "401",
//     resultTone: "error",
//   },
//   {
//     id: "log-4",
//     time: "2025-11-27 05:44:09",
//     user: "legacy-migration",
//     apiKey: "trc_live_dead...beef",
//     ip: "172.16.2.14",
//     endpoint: "/v1/ingest/events",
//     method: "POST",
//     resultCode: "429",
//     resultTone: "throttle",
//   },
// ];

export const headerToKeyMap: Record<string, keyof AccessLogTableRow> = {
  "Event ID": "eventId",
  "Event Type": "eventType",
  "Logs": "logUri",
};

export const headers = ["Event ID", "Event Type", "Logs"];

export const accessLog: AccessLogTableRow[] = [
  {
    id: "log-1",
    eventId: "event-okd9a",
    eventType: "RESOURCE_USAGE",
    logUri: "https://airevdev.blob.core.windows.net/on-demand-dev/tracechain-logs/batch-20251204113525/event-okd9a.json"
  },
];

export const resultStyles: Record<AccessLogTableRow["eventType"], { bg: string; text: string }> = {
  success: {
    bg: "bg-[#0F3C4E]",
    text: "text-[#67C8E3]",
  },
  error: {
    bg: "bg-[#4B0404]",
    text: "text-[#FF7878]",
  },
  throttle: {
    bg: "bg-[#2F2F2F]",
    text: "text-[#A3A3A3]",
  },
};

export const requestDetails: RequestDetailsData = {
  selectedKey: "2025-11-27T08:21:02Z",
  apiKeyMasked: "trc_live_52a9f1c9e7a0*************b4b9",
  environment: "Production",
  createdAt: "2025-11-18 • 09:32 UTC",
  lastUsed: "2 min ago",
  lastUsedContext: "Ingest API",
  owner: "api@rta.gov",
  scopes: ["ingest:events", "read:batches"],
  auditTrail:
    `2025-11-27T08:21:02Z "used" ip=192.168.4.12 endpoint=/v1/ingest/events 2025-11-26T19:02:10Z "policy-update" scopes=[ingest:events, read:batches] 2025-11-21T06:15:44Z "created"\nactor=security@tracechain.dev`,
};

export const timeOptions = [
  { label: "Last 24 hours", value: "24h" },
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
];

export const resultOptions = [
  { label: "All (success + denied)", value: "all" },
  { label: "Success only", value: "success" },
  { label: "Denied only", value: "denied" },
];

export const apiKeyOptions = [
  { label: "Any key", value: "any" },
  { label: "rta-prod-ingestor", value: "rta-prod-ingestor" },
  { label: "copilot-analytics", value: "copilot-analytics" },
  { label: "legacy-migration", value: "legacy-migration" },
];

export const endpointOptions = [
  { label: "Any endpoint", value: "any" },
  { label: "/v1/ingest/events", value: "/v1/ingest/events" },
  { label: "/v1/batches", value: "/v1/batches" },
  { label: "/v1/keys", value: "/v1/keys" },
];