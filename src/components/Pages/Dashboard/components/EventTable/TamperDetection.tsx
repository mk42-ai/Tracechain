import { useState, useRef, useEffect } from "react";
import { CheckIcon, TamperRightArrowIcon, ViewInDetailIcon } from "../../../../Icons";
import { TamperDetectionProps } from "../../types";
import IconButtonWithTooltip from "./IconButtonWithTooltip";

const TamperDetection: React.FC<TamperDetectionProps> = ({ eventInspector }) => {
    const { showDetection, unTamper, eventState } = eventInspector;
    const { changes } = eventState;

    const [viewAll, setViewAll] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Detect outside clicks
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setViewAll(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div ref={containerRef} className="bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#6D6D6D]/50">
                <div className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">Detection</div>
                <div className="flex items-center justify-center">
                    <IconButtonWithTooltip
                        onClick={() => setViewAll(!viewAll)}
                        size={20}
                        tooltipPosition="bottom"
                        className="rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        tooltip="View all"
                        disabled={!(showDetection && changes.length > 0)}
                    >
                        <ViewInDetailIcon className="text-[#66B4CC]" />
                    </IconButtonWithTooltip>
                </div>
            </div>

            {/* Scrollable content */}
            <div
                className={`p-3 space-y-2 yScrollbar ${viewAll ? 'overflow-y-auto' : 'overflow-hidden'}`}
                style={{ height: '200px' }}
            >
                {unTamper && (
                    <div className="flex items-center gap-3 p-4 rounded-lg border border-[#4ED1A1]/50 bg-[#4ED1A1]/20">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#4ED1A1]/25 text-[#4ED1A1]">
                            <CheckIcon className="w-6 h-6" />
                        </div>
                        <div className="flex-1 text-[#4ED1A1]">
                            <div className="font-bold text-sm uppercase tracking-wide">
                                Tampering Fixed
                            </div>
                            <div className="mt-1 text-[12px] opacity-90">
                                The event has been successfully restored to its original state.
                            </div>
                        </div>
                    </div>
                )}

                {showDetection === true && changes.length > 0 &&
                    changes.map((c, idx) => (
                        <div
                            key={idx}
                            style={{ boxShadow: '0px 2px 6px 0px rgba(13, 10, 44, 0.08)' }}
                            className="flex items-start gap-4 px-2 py-3 rounded-lg border border-[#F8BD00]/50 bg-[#2C2007]"
                        >
                            <div className="flex-1">
                                <div className="text-[14px] font-sohne font-normal leading-4 text-[#F8BD00] break-all">
                                    Tamper with {c.path}
                                </div>
                                <div className="mt-2 text-[12px] font-mono flex flex-wrap items-center gap-1 break-words">
                                    <span className="text-[14px] font-sohne font-normal leading-4 text-[#F8BD00] line-through opacity-70 break-words">
                                        {c.oldValue === "" || c.oldValue === null ? "empty" : c.oldValue}
                                    </span>
                                    <TamperRightArrowIcon className="text-[#F8BD00]" />
                                    <span className="text-[14px] font-sohne font-normal leading-4 text-[#F8BD00] break-words">
                                        {c.newValue}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default TamperDetection;
