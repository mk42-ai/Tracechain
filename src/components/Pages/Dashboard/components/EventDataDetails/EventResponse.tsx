import { CopyIcon } from "../../../../Icons";
import { EventResponseProps } from "../../types";
import { copyToClipboard } from "../../../../../utils/copyToClipboard";
import IconButtonWithTooltip from "../EventTable/IconButtonWithTooltip";
import { MarkdownRenderer } from "../../../CopilotAI/MessageBox/MarkdownRedndered";
import { normalizeText } from "../../utils";

const EventResponse: React.FC<EventResponseProps> = ({ data, editMode }) => {
    const answer = normalizeText(data?.answer);

    const emptyMessage =
        "This AI model did not return a response for your query.";

    return (
        <div className="mt-3 bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#6D6D6D]/50">
                <div className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
                    Response
                </div>
                <div className="flex items-center justify-center">
                    <IconButtonWithTooltip
                        onClick={() => answer && copyToClipboard(answer)}
                        disabled={editMode || !answer}
                        size={20}
                        tooltipPosition="bottom"
                        className="group rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        tooltip="Copy"
                    >
                        <CopyIcon className="text-[#66B4CC] group-hover:text-[#FAF9F6]" />
                    </IconButtonWithTooltip>
                </div>
            </div>

            <div className="flex-1 max-h-full overflow-y-auto p-3 yScrollbar">
                <div className="text-[#CECECE] text-sm leading-relaxed">
                    {answer ? (
                        <MarkdownRenderer content={answer} />
                    ) : (
                        <div className="italic text-[#9A9A9A]">
                            {emptyMessage}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventResponse;
