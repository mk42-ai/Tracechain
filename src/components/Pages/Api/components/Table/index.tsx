import React from "react";
import { ApiTableProps, ApiTableRow } from "../../types";
import { headerToKeyMap, statusStyles } from "../../constants";

const ApiTable: React.FC<ApiTableProps> = ({ title = "API Keys", data, headers }) => {

    return (
        <div className="bg-glass col-span-1 w-full rounded-xl">
            {/* Table Title */}
            {title && (
                <div className="bg-gradient-linear rounded-tl-xl px-3 py-2">
                    <span className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC] dark:text-[#66B4CC]">
                        {title}
                    </span>
                </div>
            )}
            {/* Table Header */}
            <div
                className="grid px-3 py-2 h-9 gap-2"
                style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
            >
                {headers.map((header: string) => (
                    <div key={header} className="min-w-0 w-full overflow-hidden">
                        <span className="text-[12px] font-sohne font-medium leading-4 text-[#8D8D8D] dark:text-[#8D8D8D] truncate">
                            {header}
                        </span>
                    </div>
                ))}
            </div>
            {/* Table Body */}
            <div className="yScrollbar h-60">
                {data.map((row: ApiTableRow, idx: number) => (
                    <React.Fragment key={row.id}>
                        {idx !== 0 && (<div className="w-full h-px bg-[#2D7186] opacity-30"></div>)}
                        <div className="grid px-3 py-2 items-center gap-2" style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}>
                            {headers.map((header: string) => {
                                const dataKey = headerToKeyMap[header];
                                const value = row[dataKey] || (Array.isArray(row[dataKey as keyof ApiTableRow]) ? [] : "--");

                                if (dataKey === "keyName") {
                                    return (
                                        <div key={header} className="min-w-0 w-full overflow-hidden">
                                            <div className="flex flex-col">
                                                <span className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6] truncate">
                                                    {row.keyName}
                                                </span>
                                                <span className="text-[12px] font-mono font-normal leading-5 text-[#66B4CC] truncate">
                                                    {row.keyValue}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                }

                                if (dataKey === "scopes") {
                                    const scopes = row.scopes || [];
                                    return (
                                        <div key={header} className="min-w-0 w-full overflow-hidden">
                                            <div className="flex flex-wrap gap-2">
                                                {scopes.map((scope) => (
                                                    <span key={scope} className="bg-[#1E1E1E] px-2 py-1 rounded-full text-[12px] font-sohne font-normal leading-5 text-[#CECECE] whitespace-nowrap">
                                                        {scope}
                                                    </span>
                                                ))}
                                                {scopes.length === 0 && (
                                                    <span className="text-[12px] font-sohne font-medium leading-4 text-[#6B6B6B]">--</span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                }

                                if (dataKey === "status") {
                                    const statusValue = value as ApiTableRow["status"];
                                    const style = statusStyles[statusValue] ?? statusStyles["active"];
                                    return (
                                        <div key={header} className={`${style.bg} w-[70px] min-w-[70px] px-2 py-1 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-full flex items-center justify-center overflow-hidden`}>
                                            <span className={`text-[12px] font-sohne font-normal leading-4 capitalize truncate ${style.text}`}>
                                                {statusValue}
                                            </span>
                                        </div>
                                    );
                                }
                                return (
                                    <div key={header} className="min-w-0 w-full overflow-hidden">
                                        <span className="text-[12px] font-sohne font-medium leading-4 text-[#CECECE] truncate">
                                            {value}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default ApiTable;
