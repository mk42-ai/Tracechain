import React from "react";
import Loader from "../../../../Loader";
import { LinkOpenIcon } from "../../../../Icons";
import { headerToKeyMap, statusStyles } from "../../constants";
import { BatchesTableProps, BatchesTableRow } from "../../types";
import { useBatch } from "../../hook/useBatch";

const BatchesTable: React.FC<BatchesTableProps> = ({
    data,
    headers,
    loading = false,
    handleLoadMore,
    loadingMore,
}) => {
    const { containerRef } = useBatch();

    return (
        <div className="bg-glass w-full rounded-xl flex flex-col h-full border border-[#1f3c447f] shadow-lg">
            {/* Table Header */}
            <div className="shrink-0 h-8">
                <div
                    className="grid gap-2 bg-gradient-linear rounded-tl-xl px-3 py-2"
                    style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
                >
                    {headers.map((header: string) => (
                        <div key={header} className="min-w-0 w-full overflow-hidden">
                            <span className="block truncate text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
                                {header}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Table Body */}
            <div className="flex-1 overflow-hidden">
                <div
                    ref={containerRef}
                    className="h-full overflow-y-auto yScrollbar"
                    onScroll={handleLoadMore}
                >
                    {data && data.length > 0 ? (
                        <div className="min-h-full">
                            {data.map((row: BatchesTableRow, idx: number) => (
                                <React.Fragment key={row.id}>
                                    {idx !== 0 && (
                                        <div className="w-full h-px bg-[#2D7186] opacity-30 transition-opacity duration-200 group-hover:opacity-15" />
                                    )}

                                    {/* Data Row */}
                                    <div
                                        className="
                                            group
                                            grid px-3 py-1 items-center min-h-10 gap-2
                                            transition-all duration-200 ease-out
                                            hover:bg-[#2D7186]/30
                                            hover:backdrop-brightness-125
                                            hover:shadow-[inset_0_0_0_1px_rgba(102,180,204,0.35)]
                                            rounded-md
                                        "
                                        style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
                                    >
                                        {headers.map((header: string) => {
                                            const key = headerToKeyMap[header];
                                            let value = row[key];

                                            if (value === "") value = "--";

                                            // Status column
                                            if (key === "status") {
                                                const statusValue =
                                                    (value as BatchesTableRow["status"])?.toLowerCase() ?? "anchored";
                                                const style = statusStyles[statusValue];

                                                return (
                                                    <div key={header} className="min-w-0 w-full overflow-hidden">
                                                        <div
                                                            className={`${style.bg}
                                                                w-22 min-w-17.5 max-w-25 px-2 py-1
                                                                shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]
                                                                rounded-full flex items-center justify-center
                                                                overflow-hidden
                                                                transition-transform duration-200
                                                                group-hover:scale-[1.05]
                                                            `}
                                                        >
                                                            <span className={`block truncate text-[12px] font-sohne font-normal leading-4 ${style.text}`}>
                                                                {statusValue}
                                                            </span>
                                                        </div>
                                                    </div>
                                                );
                                            }

                                            // Anchor time column
                                            if (key === "anchorTime") {
                                                return (
                                                    <div key={header} className="min-w-0 w-full overflow-hidden">
                                                        <span
                                                            className={`text-[12px] font-sohne font-medium leading-4 truncate transition-colors duration-200
                                                                ${value === "Accumulating..."
                                                                    ? "text-[#66B4CC]"
                                                                    : "text-[#CECECE] group-hover:text-[#E6F6FB]"
                                                                }
                                                            `}
                                                        >
                                                            {value}
                                                        </span>
                                                    </div>
                                                );
                                            }

                                            // Block #
                                            if (header === "Block #") {
                                                return (
                                                    <div key={header} className="min-w-0 w-full overflow-hidden">
                                                        <div className="flex items-center group cursor-pointer">
                                                            {value === "--" ? (
                                                                <span className="text-[12px] font-sohne font-medium leading-4 text-[#CECECE] truncate">
                                                                    {value}
                                                                </span>
                                                            ) : (
                                                                <div className="flex items-center min-w-0">
                                                                    <a
                                                                        href={`https://mantrascan.io/dukong/block/${value}`}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="
                                                                            text-[12px] font-sohne font-medium leading-4
                                                                            text-[#66B4CC] underline truncate
                                                                            group-hover:text-[#8AD7F0]
                                                                            flex-1 min-w-0 overflow-hidden
                                                                        "
                                                                    >
                                                                        {value}
                                                                    </a>
                                                                    <div className="ml-1.5 shrink-0">
                                                                        <LinkOpenIcon className="stroke-current text-[#66B4CC] group-hover:text-[#8AD7F0] w-3 h-3" />
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            }

                                            // Actions
                                            if (key === "actions") {
                                                return (
                                                    <div key={header} className="min-w-0 w-full overflow-hidden flex items-center truncate">
                                                        {value}
                                                    </div>
                                                );
                                            }

                                            // Default column
                                            return (
                                                <div key={header} className="min-w-0 w-full overflow-hidden">
                                                    <span
                                                        className="
                                                            block truncate text-[12px] font-sohne font-medium leading-4
                                                            text-[#CECECE]
                                                            transition-colors duration-200
                                                            group-hover:text-[#E6F6FB]
                                                        "
                                                    >
                                                        {value}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </React.Fragment>
                            ))}

                            {loadingMore && (
                                <div className="flex items-center justify-center py-4">
                                    <Loader className="items-center justify-center" />
                                </div>
                            )}
                        </div>
                    ) : (
                        !loading && (
                            <div className="flex items-center justify-center h-full p-6">
                                <span className="text-[#66B4CC] font-sohne text-sm">
                                    No batch records found
                                </span>
                            </div>
                        )
                    )}

                    {loading && data.length === 0 && (
                        <div className="flex items-center justify-center h-full p-6">
                            <Loader className="items-center justify-center" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BatchesTable;
