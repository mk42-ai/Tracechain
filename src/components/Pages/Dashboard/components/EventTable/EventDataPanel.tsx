import React from "react";
import RenderMetadata from "./RenderMetadata";
import { EventDataPanelProps } from "../../types";
import IconButtonWithTooltip from "./IconButtonWithTooltip";
import { ModifyDataIcon, SaveIcon, VerifyIntegrityIcon, ViewInDetailIcon } from "../../../../Icons";

const EventDataPanel: React.FC<EventDataPanelProps> = ({
    editableMetadata,
    editMode,
    tamperLoading,
    verifyLoading,
    handleStartEdit,
    handleSaveModification,
    handleVerifyClick,
    handleMetadataChange,
    openModal,
}) => {
    return (
        <div className="bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#6D6D6D]/50">
                <div className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">Event Data</div>
                <div className="flex items-center justify-center">
                    <IconButtonWithTooltip
                        onClick={openModal}
                        disabled={editMode}
                        size={20}
                        tooltipPosition="bottom"
                        className="mr-2 rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        tooltip="View in detail"
                    >
                        <ViewInDetailIcon className={editMode ? "text-[#FAF9F6]" : "text-[#66B4CC]"} />
                    </IconButtonWithTooltip>

                    <IconButtonWithTooltip
                        disabled={verifyLoading || editMode}
                        size={20}
                        onClick={handleVerifyClick}
                        className="mr-2 rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        tooltip="Verify integrity"
                    >
                        <VerifyIntegrityIcon className={editMode ? "text-[#FAF9F6]" : "text-[#66B4CC]"} />
                    </IconButtonWithTooltip>

                    {!editMode ? (
                        <IconButtonWithTooltip
                            size={20}
                            onClick={handleStartEdit}
                            className="rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            tooltip="Modify data"
                        >
                            <ModifyDataIcon className="text-[#66B4CC]" />
                        </IconButtonWithTooltip>
                    ) : (
                        <IconButtonWithTooltip
                            size={20}
                            disabled={tamperLoading}
                            onClick={handleSaveModification}
                            className="rounded px-px py-px bg-[#66B4CC33] hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            tooltip="Save data"
                        >
                            <SaveIcon className="text-[#66B4CC]" />
                        </IconButtonWithTooltip>
                    )}
                </div>
            </div>

            <div className="flex-1 max-h-110 overflow-y-auto p-3 yScrollbar">
                <RenderMetadata
                    data={editableMetadata}
                    editMode={editMode}
                    onChange={handleMetadataChange}
                    DataType="eventTable"
                />
            </div>
        </div>
    );
};

export default EventDataPanel;
