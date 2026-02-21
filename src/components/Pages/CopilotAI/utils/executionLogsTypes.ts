// Interface for each plugin executed in the step
interface QueryParams {
  interval?: string;
  symbol?: string;
}
interface PluginData {
  pluginId: string;
  name: string;
  identifier: string;
  method: string;
  queryParams?: QueryParams; // Optional, as not all plugins may have query parameters
  bodyParams?: null; // Optional, for plugins with body parameters
  statusCode: number;
  errorResponse?: { message: string };
}

// Interface for the data structure of each step
interface StepData {
  query: string;
  queryPlan: { objective: string; steps: StepData[] } | null;
  isExecuted?: boolean;
  depends: number[];
  executedAgents: PluginData[];
  steps?: StepData[]; // Recursive type to allow for nested steps
}

// Props for the Step component
interface StepProps {
  step: StepData;
  level?: number; // Optional, with default value in the component itself
  nested?: boolean;
}

interface QueryPlan {
  objective: string;
  steps: StepData[] | null;
}

interface ExecutionLog {
  query: string;
  queryPlan?: QueryPlan;
  sessionId: string;
  messageId: string;
  // for rag v2
}

export type { ExecutionLog, PluginData, QueryPlan, StepData, StepProps };
