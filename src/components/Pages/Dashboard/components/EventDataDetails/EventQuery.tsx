import React from "react";
import { CopyIcon } from "../../../../Icons";
import { EventQueryProps } from "../../types";
import { copyToClipboard } from "../../../../../utils/copyToClipboard";
import IconButtonWithTooltip from "../EventTable/IconButtonWithTooltip";
import { normalizeText } from "../../utils";
// import { MarkdownRenderer } from "../../../CopilotAI/MessageBox/MarkdownRedndered";

const EventQuery: React.FC<EventQueryProps> = ({ data, editMode }) => {
    const query = normalizeText(data?.query);

    const emptyMessage =
        "No query was provided for this event. This may occur if the request was aborted or generated automatically.";

    return (
        <div className="bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#6D6D6D]/50">
                <div className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
                    Query
                </div>
                <div className="flex items-center justify-center">
                    <IconButtonWithTooltip
                        onClick={() => query && copyToClipboard(query)}
                        disabled={editMode || !query}
                        size={20}
                        tooltipPosition="bottom"
                        className="group rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        tooltip="Copy"
                    >
                        <CopyIcon className="text-[#66B4CC] group-hover:text-[#FAF9F6]" />
                    </IconButtonWithTooltip>
                </div>
            </div>

            {/* Query Content */}
            <div className="flex-1 max-h-full overflow-y-auto p-3 yScrollbar">
                {query ? (
                    <div className="text-[#CECECE] text-sm leading-6">
                         {/* <MarkdownRenderer content={query} /> */}
                        <span className="font-sohne font-normal">{query}
                        </span>
                    </div>
                ) : (
                    <span className="italic text-[#9A9A9A]">{emptyMessage}</span>
                )}
            </div>
        </div>
    );
};

export default EventQuery;
