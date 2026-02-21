import React from 'react';
import Modal from '../../../../Modal';
import RenderMetadata from './RenderMetadata';
import { EventDataModalProps } from '../../types';
import EventQuery from '../EventDataDetails/EventQuery';
import ExecutionPlan from '../EventDataDetails/ExecutionPlan';
import EventResponse from '../EventDataDetails/EventResponse';
import { fakeEventResponseMessage, fakeStatusLogs } from '../../constants';

const EventDataModal: React.FC<EventDataModalProps> = ({
    isOpen,
    onClose,
    data,
    editMode,
    onChange,
}) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Event Data Details">
            <div className="flex w-full h-full gap-4 overflow-hidden">
                {/* First Column (NO SCROLL) */}
                <div className="w-2/5.5 min-w-0 overflow-hidden">
                    {data && (
                        <div className="bg-glass-second flex flex-col border border-[#6D6D6D]/40 rounded-lg h-full">
                            <div className="px-3 py-2 border-b border-[#6D6D6D]/50">
                                <div className="text-[12px] font-sohne font-medium text-[#66B4CC]">
                                    Event Data
                                </div>
                            </div>

                            <div className="p-3 h-full overflow-y-auto overflow-x-hidden yScrollbar">
                                <RenderMetadata
                                    data={data}
                                    editMode={editMode}
                                    onChange={onChange}
                                    DataType="modal"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Second Column (ONLY SCROLLABLE AREA) */}
                <div className="flex-1 min-w-0 h-full overflow-y-auto overflow-x-hidden yScrollbar">
                    <div className="flex flex-col gap-3 pr-1">
                        <EventQuery editMode={editMode} data={data} />
                        <ExecutionPlan statusLogs={fakeStatusLogs} data={data} />
                        <EventResponse
                            data={data}
                            editMode={editMode}
                            message={fakeEventResponseMessage}
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default EventDataModal;