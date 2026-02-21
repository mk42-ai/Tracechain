import { ApiTableRow, KeyDetailsData } from "./types";

export const headerToKeyMap: Record<string, keyof ApiTableRow> = {
  Key: "keyName",
  Status: "status",
  Scopes: "scopes",
  "Last used": "lastUsed",
};

export const headers = ["Key", "Status", "Scopes", "Last used"];

export const api: ApiTableRow[] = [
  {
    id: "rta-prod-ingestor",
    keyName: "rta-prod-ingestor",
    keyValue: "trc_live_52a9*************b4b9",
    status: "active",
    scopes: ["ingest:events", "read:batches"],
    lastUsed: "2 min ago • 192.168.4.12",
  },
  {
    id: "copilot-analytics",
    keyName: "copilot-analytics",
    keyValue: "trc_live_9f3d*************8a11",
    status: "restricted",
    scopes: ["read:batches", "read:explorer"],
    lastUsed: "3 h ago • 10.0.12.5",
  },
  {
    id: "legacy-migration",
    keyName: "legacy-migration",
    keyValue: "trc_live_dead*************beef",
    status: "revoked",
    scopes: ["ingest:events", "admin:keys"],
    lastUsed: "Revoked • 2025-11-20",
  },
  {
    id: "rta-prod-ingestor",
    keyName: "rta-prod-ingestor",
    keyValue: "trc_live_52a9*************b4b9",
    status: "active",
    scopes: ["ingest:events", "read:batches"],
    lastUsed: "2 min ago • 192.168.4.12",
  },
  {
    id: "copilot-analytics",
    keyName: "copilot-analytics",
    keyValue: "trc_live_9f3d*************8a11",
    status: "restricted",
    scopes: ["read:batches", "read:explorer"],
    lastUsed: "3 h ago • 10.0.12.5",
  },
  {
    id: "legacy-migration",
    keyName: "legacy-migration",
    keyValue: "trc_live_dead*************beef",
    status: "revoked",
    scopes: ["ingest:events", "admin:keys"],
    lastUsed: "Revoked • 2025-11-20",
  },
  {
    id: "rta-prod-ingestor",
    keyName: "rta-prod-ingestor",
    keyValue: "trc_live_52a9*************b4b9",
    status: "active",
    scopes: ["ingest:events", "read:batches"],
    lastUsed: "2 min ago • 192.168.4.12",
  },
  {
    id: "copilot-analytics",
    keyName: "copilot-analytics",
    keyValue: "trc_live_9f3d*************8a11",
    status: "restricted",
    scopes: ["read:batches", "read:explorer"],
    lastUsed: "3 h ago • 10.0.12.5",
  },
  {
    id: "legacy-migration",
    keyName: "legacy-migration",
    keyValue: "trc_live_dead*************beef",
    status: "revoked",
    scopes: ["ingest:events", "admin:keys"],
    lastUsed: "Revoked • 2025-11-20",
  },
  {
    id: "rta-prod-ingestor",
    keyName: "rta-prod-ingestor",
    keyValue: "trc_live_52a9*************b4b9",
    status: "active",
    scopes: ["ingest:events", "read:batches"],
    lastUsed: "2 min ago • 192.168.4.12",
  },
  {
    id: "copilot-analytics",
    keyName: "copilot-analytics",
    keyValue: "trc_live_9f3d*************8a11",
    status: "restricted",
    scopes: ["read:batches", "read:explorer"],
    lastUsed: "3 h ago • 10.0.12.5",
  },
  {
    id: "legacy-migration",
    keyName: "legacy-migration",
    keyValue: "trc_live_dead*************beef",
    status: "revoked",
    scopes: ["ingest:events", "admin:keys"],
    lastUsed: "Revoked • 2025-11-20",
  },
];

export const statusStyles: Record<string, { bg: string; text: string }> = {
  active: {
    bg: "bg-[#0F3C4E]",
    text: "text-[#67C8E3]",
  },
  restricted: {
    bg: "bg-[#2A2A2A]",
    text: "text-[#BFBFBF]",
  },
  revoked: {
    bg: "bg-[#4B0404]",
    text: "text-[#FF7878]",
  },
};

export const keyDetails: KeyDetailsData = {
  selectedKey: "rta-prod-ingestor",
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
