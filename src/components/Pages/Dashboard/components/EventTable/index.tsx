import { useState } from "react";
import Loader from "../../../../Loader";
import OnChainAnchor from "./OnChainAnchor";
import { EventTableProps } from "../../types";
import CustomDropdown from "./CustomDropdown";
import EventDataModal from "./EventDataModal";
import TamperDetection from "./TamperDetection";
import EventDataPanel from "./EventDataPanel";

const EventTable: React.FC<EventTableProps> = ({
    events,
    eventInspector,
}) => {
    const {
        loading,
        selectedEventId,
        rootHash,
        tamperLoading,
        // tamperError,
        eventState,
        verifyResult,
        verifyLoading,
        verifyError,
        eventDetailsLoading,
        handleSelectChange,
        handleVerifyClick,
        handleMetadataChange,
        handleStartEdit,
        handleSaveModification,
    } = eventInspector;

    const { editableMetadata, editMode } = eventState;
    const [eventModal, setEventModal] = useState<boolean>(false);

    return (
        <div className="bg-glass col-span-1 w-full rounded-xl h-full border border-[#1f3c447f] shadow-lg">
            {/* Table Title */}
            <div className="bg-gradient-linear rounded-tl-xl px-3 py-2">
                <span className="text-[12px] font-sohne font-medium leading-4 text-[#66B4CC]">
                    Event Inspector
                </span>
            </div>

            {/* Target Event ID */}
            <CustomDropdown
                label="Event"
                value={selectedEventId}
                disabled={eventDetailsLoading}
                loading={loading}
                onChange={handleSelectChange}
                options={events?.map((e) => ({ value: e.eventId, label: e.eventId })) || []}
                scrollRef={eventInspector.containerRef}
                loadingMore={eventInspector.loadingMore}
                handleLoadMore={eventInspector.handleLoadMore}
            />
            {eventDetailsLoading
                ? <Loader className="justify-center items-center mb-2" />
                : <div>
                    {/* Merkle Root Hash */}
                    {selectedEventId && (
                        <div className="px-3 mt-1">
                            <div className="flex flex-col ">
                                <div className="py-2">
                                    <div className="text-[12px] font-sohne font-normal leading-5 text-[#CECECE]">
                                        Merkle Root Hash
                                    </div>
                                </div>

                                <div className="px-2 py-1 border border-[#6D6D6D] rounded-sm">
                                    {rootHash ? (
                                        <div className="text-[12px] font-sohne font-normal leading-5 text-[#66B4CC] break-all select-text">
                                            {rootHash}
                                        </div>
                                    ) : (
                                        <div className="text-[12px] font-sohne font-normal leading-5 italic text-[#8D8D8D]">
                                            Root hash not available
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Metadata & Tamper Detection */}
                    {editableMetadata && (
                        <div className="px-3 mt-4">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                                {/* LEFT: Event Data */}
                                <EventDataPanel
                                    editableMetadata={editableMetadata}
                                    editMode={editMode}
                                    tamperLoading={tamperLoading}
                                    verifyLoading={verifyLoading}
                                    handleStartEdit={handleStartEdit}
                                    handleSaveModification={handleSaveModification}
                                    handleVerifyClick={handleVerifyClick}
                                    handleMetadataChange={(path, value) => handleMetadataChange(path, value)}
                                    openModal={() => setEventModal(true)}
                                />
                                {/* RIGHT COLUMN */}
                                <div className="grid grid-rows-2 gap-3 h-full">
                                    {/* TOP: Tamper Detection */}
                                    <TamperDetection eventInspector={eventInspector} />
                                    {/* BOTTOM: On-Chain Anchor */}
                                    <OnChainAnchor eventInspector={eventInspector} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Footer Actions */}
                    <div className="mt-3">
                        <div className="grid grid-cols-1 px-3 py-1 space-y-2">
                            {/* {verifyLoading && (
                                <span className="text-[12px] font-sohne font-semibold leading-4 text-[#66B4CC]">
                                    Verifying integrity on blockchain…
                                </span>
                            )} */}

                            {!verifyLoading && verifyResult?.isValid && (
                                <div
                                    style={{
                                        boxShadow: '0px 2px 6px 0px rgba(13, 10, 44, 0.08)',
                                    }}
                                    className="flex items-start gap-3 p-3 rounded-lg border border-[#3BB795]/50 bg-[#052923]">
                                    {/* <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#3BB795]/25 text-[#3BB795]">
                                        <CheckIcon />
                                    </div> */}
                                    <div>
                                        <div className="text-[14px] font-sohne leading-4 text-[#3BB795] font-bold tracking-wide">Verification Passed</div>
                                        <div className="mt-2 text-[14px] font-sohne leading-4 text-[#3BB795] font-normal">
                                            Reconstructed root matches the blockchain root.
                                        </div>
                                        <div className="text-[14px] font-sohne leading-4 text-[#3BB795] font-normal">
                                            Data is authentic and has not been tampered with.
                                        </div>
                                    </div>
                                </div>
                            )}

                            {!verifyLoading && verifyResult && !verifyResult.isValid && (
                                <div
                                    style={{
                                        boxShadow: '0px 2px 6px 0px rgba(13, 10, 44, 0.08)',
                                    }}
                                    className="flex items-start gap-3 p-3 rounded-lg border border-[#F8BD00]/50 bg-[#2C2007]">
                                    {/* <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#F8BD00]/25 text-[#F8BD00]">
                                        <CrossIcon />
                                    </div> */}
                                    <div>
                                        <div className="text-[14px] font-sohne leading-4 text-[#F8BD00] font-bold tracking-wide">Verification Failed</div>
                                        <div className="mt-2 text-[14px] font-sohne leading-4 text-[#F8BD00] font-normal">
                                            Reconstructed root does not match the blockchain root.
                                        </div>
                                        <div className="text-[14px] font-sohne leading-4 text-[#F8BD00] font-normal">Event integrity cannot be confirmed.</div>
                                    </div>
                                </div>
                            )}

                            {verifyError && (
                                <span className="text-[12px] font-sohne font-semibold leading-4 text-[#E57373]">
                                    {verifyError}
                                </span>
                            )}
                        </div>

                        {/* Bottom Buttons */}
                        {/* <div className="flex items-center justify-end px-3 my-4 gap-2">
                            <div className="flex gap-2">
                                <button
                                    onClick={handleVerifyClick}
                                    disabled={!selectedEventId || editMode}
                                    className={`w-25.75 h-7 rounded-sm text-[12px] font-sohne font-normal
                            ${!selectedEventId || editMode
                                            ? "bg-[#2D7186]/50 text-[#FAF9F6]/50 cursor-not-allowed"
                                            : "bg-[#2D7186] text-[#FAF9F6] hover:bg-[#398CA8] cursor-pointer"}
                            `}>
                                    Verify Integrity
                                </button>
                                {editableMetadata && !editMode && (
                                    <button
                                        className="bg-[#2D7186] px-3 h-7 rounded-sm text-[12px] font-sohne text-[#FAF9F6] cursor-pointer"
                                        onClick={handleStartEdit}
                                    >
                                        Modify Data
                                    </button>
                                )}
                                {editableMetadata && editMode && (
                                    <button
                                        className="bg-[#4ED1A1] px-3 h-7 rounded-sm text-[12px] font-sohne font-medium text-[#0E2A33] cursor-pointer"
                                        disabled={tamperLoading}
                                        onClick={handleSaveModification}
                                    >
                                        {tamperLoading ? "Tampering..." : "Save Modification"}
                                    </button>
                                )}
                            </div>
                            {tamperError && (
                                <span className="text-[12px] font-sohne font-semibold leading-4 text-[#E57373]">
                                    {tamperError}
                                </span>
                            )}
                        </div> */}
                    </div>
                </div>
            }
            <EventDataModal isOpen={eventModal} onClose={() => setEventModal(false)} data={editableMetadata} editMode={editMode} onChange={handleMetadataChange} />
        </div>
    );
};

export default EventTable;