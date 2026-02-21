import React from "react";
import Loader from "../../../../Loader";
import { LinkOpenIcon } from "../../../../Icons";
import { AccessLogTableProps, AccessLogTableRow } from "../../types";
import { headerToKeyMap } from "../../constants";

const AccessLogTable: React.FC<AccessLogTableProps> = ({
    title = "Requests",
    data,
    headers,
    loading = false,
    loadingMore = false,
    error,
    handleLoadMore,
    containerRef,
}) => {
    return (
        <div className="bg-glass w-full rounded-2xl border border-[#1F3C44] flex flex-col h-full shadow-lg">
            {/* Table Title */}
            {title && (
                <div className="bg-gradient-linear px-4 py-2 shrink-0">
                    <span className="text-[12px] font-sohne font-medium text-[#66B4CC]">
                        {title}
                    </span>
                </div>
            )}

            {/* Table Header */}
            <div
                className="grid px-4 py-2 h-9 gap-2 bg-[#0F1214] shrink-0"
                style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
            >
                {headers.map(header => (
                    <div key={header} className="min-w-0 w-full overflow-hidden">
                        <span className="block truncate text-[12px] font-sohne font-medium text-[#8D8D8D]">
                            {header}
                        </span>
                    </div>
                ))}
            </div>

            {/* Table Body */}
            <div
                className="flex-1 min-h-0 overflow-y-auto yScrollbar"
                ref={containerRef}
                onScroll={handleLoadMore}
            >
                {/* Initial Loading */}
                {loading && data.length === 0 && (
                    <div className="flex items-center justify-center py-6">
                        <Loader className="items-center justify-center" />
                    </div>
                )}

                {/* Error */}
                {error && data.length === 0 && (
                    <div className="flex items-center justify-center py-6">
                        <span className="text-red-400 font-sohne text-sm">
                            {error}
                        </span>
                    </div>
                )}

                {/* Rows */}
                {data.map((row: AccessLogTableRow, idx: number) => (
                    <React.Fragment key={row.id}>
                        {idx !== 0 && (
                            <div className="w-full h-px bg-[#2D7186] opacity-30 transition-opacity duration-200 group-hover:opacity-15" />
                        )}

                        <div
                            className="
                                group
                                grid px-4 py-2 items-center gap-2 min-h-10
                                transition-all duration-200 ease-out
                                hover:bg-[#2D7186]/30
                                hover:backdrop-brightness-125
                                hover:shadow-[inset_0_0_0_1px_rgba(102,180,204,0.35)]
                                rounded-md
                            "
                            style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
                        >
                            {headers.map(header => {
                                const key = headerToKeyMap[header];
                                const value = row[key] ?? "--";

                                if (key === "logUri" && value !== "--") {
                                    return (
                                        <div key={header} className="min-w-0 w-full overflow-hidden">
                                            <div className="flex items-center group">
                                                <a
                                                    href={value as string}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center text-[12px] font-sohne font-medium text-[#66B4CC] underline truncate group-hover:text-[#8AD7F0] min-w-0 overflow-hidden"
                                                >
                                                    <span className="flex-1 min-w-0 overflow-hidden">Logs</span>
                                                    <LinkOpenIcon className="ml-1.5 shrink-0 stroke-current w-3 h-3" />
                                                </a>
                                            </div>
                                        </div>
                                    );
                                }
                                // Default column
                                return (
                                    <div key={header} className="min-w-0 overflow-hidden">
                                        <span
                                            className="
                                                block truncate text-[12px] font-sohne font-medium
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

                {/* Load more spinner */}
                {loadingMore && (
                    <div className="flex items-center justify-center py-4">
                        <Loader className="items-center justify-center" />
                    </div>
                )}

                {/* No Data */}
                {!loading && data.length === 0 && !error && (
                    <div className="flex items-center justify-center py-6">
                        <span className="text-[#66B4CC] font-sohne text-sm">
                            No access logs found
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AccessLogTable;
