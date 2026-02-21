import { StatusLogType } from "../CopilotAI/utils/types";
import {
  Change,
  DashboardTableRow,
  EventMetadata,
  MetadataItem,
  Primitive,
} from "./types";

export const headers = [
  "Status",
  "Batch ID",
  "Anchor Time (UTC)",
  "Event Count",
  "Merkle Root",
];

export const headerToKeyMap: Record<string, keyof DashboardTableRow> = {
  Status: "status",
  "Batch ID": "batchId",
  "Anchor Time (UTC)": "anchorTime",
  "Event Count": "eventCount",
  "Merkle Root": "merkleRoot",
};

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
};

const isPrimitive = (v: unknown): v is Primitive =>  v === null || typeof v === "string" || typeof v === "number" || typeof v === "boolean";

const isMetadataItem = (v: unknown): v is MetadataItem => typeof v === "object" && v !== null && "Key" in v && "Value" in v;

const isMetadataArray = (v: unknown): v is MetadataItem[] =>  Array.isArray(v) && v.every(isMetadataItem);

export const normalizeApiMetadata = (
  metadata: MetadataItem[],
  prune = true
): EventMetadata => {
  const structured = normalizeMetadataStructure(metadata);
  return prune ? pruneEmptyMetadata(structured) : structured;
};

export const normalizeMetadataStructure = (metadata: MetadataItem[]): EventMetadata => {
  const result: EventMetadata = {};

  metadata.forEach(({ Key, Value }) => {
    if (isPrimitive(Value)) {
      result[Key] = Value;
      return;
    }

    // Array of MetadataItem arrays (e.g., GPU metrics, batched logs)
    if (Array.isArray(Value) && Value.length > 0 && Value.every(isMetadataArray)) {
      result[Key] = Value.map((entry) => normalizeMetadataStructure(entry));
      return;
    }

    // Single array of MetadataItem (nested object)
    if (isMetadataArray(Value)) {
      result[Key] = normalizeMetadataStructure(Value);
      return;
    }

    // Fallback for unknown/malformed values
    result[Key] = null;
  });

  return result;
};

export const pruneEmptyMetadata = (data: EventMetadata): EventMetadata => {
  const result: EventMetadata = {};

  Object.entries(data).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    // Primitive
    if (isPrimitive(value)) {
      if (typeof value === "string" && value.trim() === "") return;
      result[key] = value;
      return;
    }

    // Array
    if (Array.isArray(value)) {
      const cleaned = value
        .map((v) =>
          typeof v === "object" && v !== null ? pruneEmptyMetadata(v as EventMetadata) : v
        )
        .filter((v) => {
          if (typeof v === "object" && v !== null) {
            return Object.keys(v).length > 0;
          }
          if (Array.isArray(v)) {
            return v.length > 0;
          }
          return v !== null && v !== undefined && v !== "";
        });

      if (cleaned.length > 0) result[key] = cleaned;
      return;
    }

    // Object
    if (typeof value === "object") {
      const child = pruneEmptyMetadata(value as EventMetadata);
      if (Object.keys(child).length > 0) result[key] = child;
    }
  });

  return result;
};

export const normalizeExecutionLog = (
  executionlog: MetadataItem[]
): EventMetadata => {
  return normalizeMetadataStructure(executionlog);
};

export const diffObjects = (
  oldObj: EventMetadata,
  newObj: EventMetadata,
  basePath = ""
): Change[] => {
  let changes: Change[] = [];

  const keys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);

  keys.forEach((key) => {
    const path = basePath ? `${basePath}.${key}` : key;
    const oldVal = oldObj[key];
    const newVal = newObj[key];

    // Both arrays
    if (Array.isArray(oldVal) && Array.isArray(newVal)) {
      const max = Math.max(oldVal.length, newVal.length);
      for (let i = 0; i < max; i++) {
        changes = changes.concat(
          diffObjects(
            (oldVal[i] as EventMetadata) || {},
            (newVal[i] as EventMetadata) || {},
            `${path}[${i}]`
          )
        );
      }
      return;
    }

    // Both objects
    if (
      typeof oldVal === "object" &&
      oldVal !== null &&
      typeof newVal === "object" &&
      newVal !== null
    ) {
      changes = changes.concat(
        diffObjects(oldVal as EventMetadata, newVal as EventMetadata, path)
      );
      return;
    }

    // Primitive change
    if (oldVal !== newVal) {
      changes.push({
        path,
        oldValue: oldVal as string | number | null,
        newValue: newVal as string | number | null,
      });
    }
  });

  return changes;
};

export const isEmptyValue = (v: unknown) => {
  return (
    v === null ||
    v === undefined ||
    (typeof v === "string" && v.trim() === "") ||
    (Array.isArray(v) && v.length === 0)
  );
};

export const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

export const getArrayItemTitle = (
  parentKey: string,
  value: unknown,
  index: number
): string => {
  if (!isPlainObject(value)) return ""; // skip primitives

  const obj = value as Record<string, unknown>;

  // Keys to skip for title
  const skipKeys = ["name", "query", "objective"];

  // Filter for meaningful keys
  const meaningfulKeys = Object.keys(obj).filter(
    k =>
      !skipKeys.includes(k) &&
      obj[k] !== null &&
      obj[k] !== undefined &&
      (typeof obj[k] !== "string" || obj[k].trim() !== "") &&
      (typeof obj[k] !== "object" || (Array.isArray(obj[k]) ? obj[k].length > 0 : Object.keys(obj[k]).length > 0))
  );

  if (meaningfulKeys.length === 0) return ""; // nothing meaningful, skip title

  // Take first meaningful key for display
  // const firstKey = meaningfulKeys[0];
  // const val = obj[firstKey];
  // const valStr = typeof val === "string" ? val : JSON.stringify(val);

  // Include parentKey and array index
  return `${parentKey}[${index}]`;
  // return `${parentKey}[${index}] → ${firstKey}: ${valStr.length > 40 ? valStr.slice(0, 40) + "…" : valStr}`;
};


export const fakeStatusLogs: StatusLogType[] = [
  {
    statusType: "analyzing",
    statusMessage: "Analyzing user request",
    stepQuery: "User wants blockchain event data details",
    retrievedAgents: [],
    executedAgents: [],
    time: new Date(),
  },
  {
    statusType: "plan_created",
    statusMessage: "Executing the agents...",
    stepQuery:
      "Search LinkedIn for ‘Arsh Goyal’ and retrieve the primary profile details, including skills and education, and provide two alternative profiles for cross-checking.",
    retrievedAgents: [
      {
        pluginId: "plugin-rest-1",
        name: "LinkedIn Search Agent",
        identifier: "rest_api",
        url: "https://api.blockchain.dev/events",
        method: "GET",
        statusCode: 200,
        queryParams: {
          ip: "192.168.1.1",
        },
      },
    ],
    executedAgents: [],
    queryPlan: {
      objective: "Fetch and analyze blockchain event data",
      steps: [
        {
          query: "Fetch event metadata",
          depends: [],
          agents: [
            {
              agentId: "agent-1",
              operationId: "get-event-meta",
            },
          ],
        },
        {
          query: "Retrieve transaction logs",
          depends: [0],
          agents: [
            {
              agentId: "agent-2",
              operationId: "get-transaction-logs",
            },
          ],
        },
      ],
    },
  },
  {
    statusType: "agents_retrieved",
    statusMessage: "Agents execution completed",
    stepQuery:
      "Search LinkedIn for ‘Arsh Goyal’ and retrieve the primary profile details, including skills and education, and provide two alternative profiles for cross-checking.",
    retrievedAgents: [
      {
        pluginId: "plugin-rest-1",
        name: "LinkedIn Search Agent",
        identifier: "rest_api",
        url: "https://api.blockchain.dev/events",
        method: "GET",
        statusCode: 200,
        queryParams: {
          ip: "192.168.1.1",
        },
      },
    ],
    executedAgents: [],
  },
  {
    statusType: "executing",
    statusMessage: "Executing agents",
    retrievedAgents: [],
    executedAgents: [
      {
        pluginId: "plugin-rest-1",
        name: "Blockchain REST API",
        identifier: "rest_api",
        url: "https://api.blockchain.dev/events/123",
        method: "GET",
        bodyParams: {
          todo: "Fetch event details",
        },
        statusCode: 200,
      },
    ],
  },
  {
    statusType: "execution_completed",
    statusMessage: "Execution completed successfully",
    retrievedAgents: [],
    executedAgents: [],
    stepExecutionOutput: {
      stepId: "step-4",
      stage: "completed",
      output: "Event data fetched and verified successfully",
      isExecuted: true,
      isSuccess: true,
      executionTimeInMilliseconds: 1240,
    },
  },
];

export const fakeEventResponseMessage = `
Here are the blockchain details for all batches:

1. Batch ID: batch-20251223192411  
   Anchored At: 2025-12-23T19:26:11.948Z  
   Block Number: 10699801  
   Chain ID: 5887  
   Contract Address: 0x2DB95eA41d1c1EBF91A7098C21D2F3F6DE069dA2  
   Transaction Hash: 0x2dc719c65e41fd3752462093358f3776aa953476f798fdd01e75f512288f840e  
   Explorer Link: https://mantrascan.io/dukong/tx/0x2dc719c65e41fd3752462093358f3776aa953476f798fdd01e75f512288f840e

2. Batch ID: batch-20251223130126  
   Anchored At: 2025-12-23T13:06:10.063Z  
   Block Number: 31028368  
   Chain ID: 80002  
   Contract Address: 0x2DB95eA41d1c1EBF91A7098C21D2F3F6DE069dA2  
   Transaction Hash: 0x9aea948ae5b0069e018cdccacec6b0675b32a5c4cd6703b35b8b69c55076ee61  
   Explorer Link: https://amoy.polygonscan.com/tx/0x9aea948ae5b0069e018cdccacec6b0675b32a5c4cd6703b35b8b69c55076ee61

3. Batch ID: batch-20251223124241  
   Anchored At: 2025-12-23T12:46:10.125Z  
   Block Number: 31027568  
   Chain ID: 80002  
   Contract Address: 0x2DB95eA41d1c1EBF91A7098C21D2F3F6DE069dA2  
   Transaction Hash: 0x49246d4298e4c2a212b6598d2d63cf49f4f55ff5986f3b0b7d72cae3f0999c90  
   Explorer Link: https://amoy.polygonscan.com/tx/0x49246d4298e4c2a212b6598d2d63cf49f4f55ff5986f3b0b7d72cae3f0999c90

The other batches are currently in processing and do not have blockchain anchoring details available yet.

A consolidated PDF report containing all available blockchain details has been generated.  
You can download it here:  
[Download the PDF report](https://airevdev.blob.core.windows.net/on-demand-dev/g9NezXZ2yc.pdf?sv=2025-11-05&st=2025-12-24T06%3A57%3A29Z&se=2025-12-24T07%3A07%3A29Z&sr=b&sp=r&sig=QJv2n9gkFC6rAXGLPPD8XvkSXD0vBoNRhbvxr%2Bnq%2F14%3D)
`;
