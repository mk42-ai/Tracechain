// import { useState } from "react";
import AccessLogTable from "../Table";
// import Select from "../../../../Select";
import RequestDetails from "../RequestDetails";
import {
    // apiKeyOptions,
    // endpointOptions,
    headers,
    requestDetails,
    // resultOptions,
    // timeOptions,
} from "../../constants";
// import { PlusIcon } from "../../../../Icons";
import { AccessLogBodyProps } from "../../types";

const AccessLogBody: React.FC<AccessLogBodyProps> = ({
    tableData,
    loading,
    loadingMore,
    error,
    containerRef,
    handleLoadMore,
}) => {
    // const [timeRange, setTimeRange] = useState("24h");
    // const [result, setResult] = useState("all");
    // const [apiKey, setApiKey] = useState("any");
    // const [endpoint, setEndpoint] = useState("any");

    const showDetails = false;

    return (
        <div className="mt-3 space-y-3 flex flex-col h-[calc(100vh-100px)]">
            {/* Header + Add Button */}
            {/* <div className="flex items-center justify-between">
                <p className="text-[14px] font-sohne italic text-[#999]">
                    Review who called TraceChain APIs, from where, and whether access was granted or blocked.
                </p>
                <button className="bg-[#2D7186] w-10 h-10 rounded-md flex items-center justify-center">
                    <PlusIcon />
                </button>
            </div> */}

            {/* Filters */}
            {/* <div className="bg-glass rounded-xl border border-[#1F3C44] p-4 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <Select label="Time Range" value={timeRange} options={timeOptions} onChange={setTimeRange} />
                    <Select label="Result" value={result} options={resultOptions} onChange={setResult} />
                    <Select label="API Key" value={apiKey} options={apiKeyOptions} onChange={setApiKey} />
                    <Select label="Endpoint" value={endpoint} options={endpointOptions} onChange={setEndpoint} />
                </div>
            </div> */}

            {/* Table */}
            <div className="flex-1 min-h-0">
                <AccessLogTable
                    title="Requests"
                    data={tableData}
                    headers={headers}
                    loading={loading}
                    loadingMore={loadingMore}
                    error={error}
                    containerRef={containerRef}
                    handleLoadMore={handleLoadMore}
                />
                {showDetails && <RequestDetails data={requestDetails} />}
            </div>
        </div>
    );
};

export default AccessLogBody;
