import Step from "../../../CopilotAI/MessageBox/StatusLogs";
import {
    StatusLogType,
    TStatusLogsStatusType,
    RetrievedPlugin,
    ExecutePlugin,
    QueryPlanType,
    StepExecutionOutput
} from "../../../CopilotAI/utils/types";
import { EventMetadata, ExecutionPlanProps } from "../../types";

interface QueryPlanStep {
    query?: string;
    statusMessage?: string;
    isExecuted?: boolean;
    statusType?: TStatusLogsStatusType;
    retrievedAgents?: RetrievedPlugin[];
    executedAgents?: ExecutePlugin[];
    queryPlan?: QueryPlanType;
    time?: string | number | Date;
    stepExecutionOutput?: StepExecutionOutput;
}

interface QueryPlanStructure {
    steps: QueryPlanStep[];
}

// Type guards
const isObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;

const hasExecutionLog = (data: unknown): data is { executionlog: Record<string, unknown> } =>
    isObject(data) && "executionlog" in data && isObject(data.executionlog);

const hasSteps = (value: unknown): value is QueryPlanStructure =>
    isObject(value) && Array.isArray(value.steps);

// Production-safe step extractor
const extractQueryPlanSteps = (data?: EventMetadata | null): QueryPlanStep[] => {
    if (!hasExecutionLog(data)) return [];

    const queryPlan = data.executionlog.queryPlan;

    // NEW STRUCTURE: object with steps
    if (hasSteps(queryPlan)) return queryPlan.steps;

    // OLD STRUCTURE: array containing an object with steps
    if (Array.isArray(queryPlan)) {
        for (const item of queryPlan) {
            if (hasSteps(item)) return item.steps;
        }
    }

    return [];
};

const ExecutionPlan: React.FC<ExecutionPlanProps> = ({ data }) => {
    const rawSteps = extractQueryPlanSteps(data);

    const getValidStatusType = (
        statusType: TStatusLogsStatusType | undefined,
        isExecuted: boolean | undefined
    ): TStatusLogsStatusType => {
        if (statusType) return statusType;
        return isExecuted ? "execution_completed" : "plan_created";
    };

    const convertToDate = (time?: string | number | Date): Date | undefined => {
        if (!time) return undefined;
        const date = time instanceof Date ? time : new Date(time);
        return isNaN(date.getTime()) ? undefined : date;
    };

    const statusLogs: StatusLogType[] =
        rawSteps.length === 0
            ? [
                {
                    stepQuery: "",
                    statusMessage: "No Execution Plan available",
                    statusType: "plan_created",
                    retrievedAgents: [],
                    executedAgents: [],
                    queryPlan: undefined,
                    time: undefined,
                },
            ]
            : rawSteps.map((step): StatusLogType => ({
                stepQuery: step.query ?? "",
                statusMessage:
                    step.statusMessage ??
                    (step.isExecuted ? "Executed" : step.query ? "Pending" : "Step"),
                statusType: getValidStatusType(step.statusType, step.isExecuted),
                retrievedAgents: step.retrievedAgents ?? [],
                executedAgents: step.executedAgents ?? [],
                queryPlan: step.queryPlan,
                time: convertToDate(step.time),
                stepExecutionOutput: step.stepExecutionOutput,
            }));

    return (
        <div className="mt-3 bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#6D6D6D]/50">
                <div className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
                    Execution Plan
                </div>
            </div>
            <div className="flex-1 max-h-full overflow-y-auto p-3 yScrollbar">
                {statusLogs.map((step, index) => (
                    <Step key={index} step={step} />
                ))}
            </div>
        </div>
    );
};

export default ExecutionPlan;
