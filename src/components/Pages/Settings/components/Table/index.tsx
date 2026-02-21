import React from "react";
import { SettingsTableProps, SettingsTableRow } from "../../types";
import { headerToKeyMap, resultStyles } from "../../constants";

const SettingsTable: React.FC<SettingsTableProps> = ({ title = "Requests", data, headers }) => {

    return (
        <div className="bg-glass col-span-1 w-full rounded-2xl border border-[#1F3C44] overflow-hidden">
            {/* Table Title */}
            {title && (
                <div className="bg-gradient-linear px-4 py-2">
                    <span className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
                        {title}
                    </span>
                </div>
            )}
            {/* Table Header */}
            <div
                className="grid px-4 py-2 h-9 gap-2 bg-[#0F1214]"
                style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}
            >
                {headers.map((header: string) => (
                    <div key={header} className="min-w-0 w-full overflow-hidden">
                        <span className="text-[12px] font-sohne font-medium leading-4 text-[#8D8D8D] truncate">
                            {header}
                        </span>
                    </div>
                ))}
            </div>
            {/* Table Body */}
            <div className="yScrollbar h-60">
                {data.map((row: SettingsTableRow, idx: number) => (
                    <React.Fragment key={row.id}>
                        {idx !== 0 && (<div className="w-full h-px bg-[#2D7186] opacity-30"></div>)}
                        <div className="grid px-4 py-2 items-center gap-2" style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}>
                            {headers.map((header: string) => {
                                const dataKey = headerToKeyMap[header];
                                const value = row[dataKey] || (Array.isArray(row[dataKey as keyof SettingsTableRow]) ? [] : "--");

                                if (dataKey === "user") {
                                    return (
                                        <div key={header} className="min-w-0 w-full overflow-hidden">
                                            <div className="flex flex-col">
                                                <span className="text-[13px] font-sohne font-semibold leading-5 text-[#E6E6E6] truncate">
                                                    {row.user}
                                                </span>
                                                <span className="text-[12px] font-mono font-normal leading-5 text-[#66B4CC] truncate">
                                                    {row.apiKey}sss
                                                </span>
                                            </div>
                                        </div>
                                    );
                                }

                                if (dataKey === "ip") {
                                    return (
                                        <div key={header} className="min-w-0 w-full overflow-hidden">
                                            <span className="inline-flex bg-[#1E1E1E] text-[#9AB6BE] px-3 py-1 rounded-full text-[12px] font-sohne font-medium leading-5">
                                                {row.ip}
                                            </span>
                                        </div>
                                    );
                                }

                                if (dataKey === "resultCode") {
                                    const tone = row.resultTone;
                                    const style = resultStyles[tone] ?? resultStyles.success;
                                    return (
                                        <div key={header} className="min-w-0 w-full overflow-hidden">
                                            <span className={`${style.bg} ${style.text} inline-flex justify-center px-3 py-0 rounded-full text-[12px] font-sohne font-medium leading-5`}>
                                                {row.resultCode}
                                            </span>
                                        </div>
                                    );
                                }
                                return (
                                    <div key={header} className="min-w-0 overflow-hidden">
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

export default SettingsTable;
