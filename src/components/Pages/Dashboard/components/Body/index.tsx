import EventTable from "../EventTable";
import DashboardTable from "../Table";
import CollectiveCards from "../CollectiveCards";
import { headers } from "../../constants";
import { DashboardBodyProps } from "../../types";

const DashboardBody: React.FC<DashboardBodyProps> = ({
    totalBatches,
    todayBatches,
    failedBatches,
    complianceScore,
    batches,
    loading = false,
    events,
    loadingEvent = false,
    onScrollEnd,
    verifyResult,
    verifyLoading,
    verifyError,
    hasMore,
    eventInspector,
    loadingMore,
    Statsloading,
}) => {

    return (
        <div className="mt-3 flex flex-col h-[calc(100vh-80px)] overflow-y-auto yScrollbar">
            <CollectiveCards
                totalBatches={totalBatches}
                todayBatches={todayBatches}
                failedBatches={failedBatches}
                complianceScore={complianceScore}
                loading={Statsloading}
                events={events}
                loadingEvent={loadingEvent}
                eventInspector={eventInspector}
            />
            <div className="mt-3 mb-5 min-h-0 grid grid-cols-2 gap-3 items-start">
                <div className="h-[40vh]">
                    <DashboardTable
                        title="Recent Anchor Batches"
                        data={batches}
                        headers={headers}
                        loading={loading}
                        onScroll={onScrollEnd}
                        hasMore={hasMore}
                        loadingMore={loadingMore}
                    />
                </div>
                <div className="min-h-0">
                    <EventTable
                        events={events}
                        onEventIdChange={eventInspector.handleEventIdChange}
                        verifyResult={verifyResult}
                        setVerifyResult={eventInspector.setVerifyResult}
                        verifyLoading={verifyLoading}
                        verifyError={verifyError}
                        eventInspector={eventInspector}
                    />
                </div>
            </div>
        </div>
    )
}

export default DashboardBody;