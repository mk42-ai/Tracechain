// import { useState } from "react";
import BatchesTable from "../Table";
import { ExportIcon } from "../../../../Icons";
import { BatchesBodyProps } from "../../types";
import DateRangeFilter from "../DateRangeFilter";
import { exportCSV, headers, headerToKeyMap } from "../../constants";

const BatchesBody: React.FC<BatchesBodyProps> = ({
    batches,
    filterStatus,
    onFilterClick,
    buttons,
    loading = false,
    handleLoadMore,
    from,
    setFrom,
    to,
    setTo,
    handleTimeRange,
    loadingMore,
}) => {
    // const [selectedIds, setSelectedIds] = useState<string[]>([]);

    // const selectAll = batches.length > 0 && selectedIds.length === batches.length;

    // const handleToggleAll = () => {
    //     if (selectAll) setSelectedIds([]);
    //     else setSelectedIds(batches.map(r => r.id));
    // };

    // const handleToggleRow = (id: string) => {
    //     setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    // };

    const exportToCSV = () => {
        exportCSV(batches, headers, headerToKeyMap, "batches");
    };


    return (
        <div className="mt-3 flex flex-col h-[calc(100vh-80px)] overflow-y-auto yScrollbar">
            <div className="flex justify-between items-center w-full mb-3">
                <div className="flex">
                    {buttons.map(btn => (
                        <div
                            key={btn}
                            className={`px-3 py-1 rounded-sm mr-2 cursor-pointer transition-all duration-200 
                                ${filterStatus === btn
                                    ? "bg-[#2D7186] hover:bg-[#3189A3]"
                                    : "bg-glass hover:bg-[#2D7186]/40"
                                }`}
                            onClick={() => onFilterClick(btn)}
                        >
                            <span className="text-[12px] font-sohne font-normal leading-5 text-[#FAF9F6]">
                                {btn}
                            </span>
                        </div>
                    ))}
                </div>
                <div className="flex">
                    <DateRangeFilter
                        from={from}
                        setFrom={setFrom}
                        to={to}
                        setTo={setTo}
                        onApply={(from, to) => {
                            handleTimeRange(from || "", to || "");
                        }}
                    />
                    <div className="bg-glass px-3 py-1 rounded-sm cursor-pointer transition-all duration-200 hover:bg-[#2D7186]/40" onClick={exportToCSV}>
                        <div className="flex items-center">
                            <ExportIcon className="stroke-current text-[#C6C6C6]" />
                            <span className="ml-1 text-[12px] font-sohne font-normal leading-5 text-[#FAF9F6]">
                                Export CSV
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 min-h-0  pb-4">
                <BatchesTable
                    data={batches}
                    headers={headers}
                    // selectedIds={selectedIds}
                    // selectAll={selectAll}
                    // onToggleAll={handleToggleAll}
                    // onToggleRow={handleToggleRow}
                    loading={loading}
                    handleLoadMore={handleLoadMore}
                    loadingMore={loadingMore}
                />
            </div>
        </div>
    );
};


export default BatchesBody;
