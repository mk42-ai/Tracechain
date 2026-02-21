import { useEffect } from "react";
import DashboardBody from "./components/Body";
import DashboardHeader from "./components/Header";
import { useDashboardBatch } from "./hook/useDashboardBatch";
import { useDashboardEvent } from "./hook/useDashboardEvent";

const DashboardPage = () => {
    const {
        batches,
        loading,
        loadingMore,
        hasMore,
        batchStats,
        batchStatsLoading,
        handleLoadMore,
        fetchBatchesWithFilter,
        setBatches,
        fetchBatchStats,
    } = useDashboardBatch();

    const eventInspector = useDashboardEvent();

    useEffect(() => {
        // Only fetch batch stats initially
        fetchBatchStats();

        // Fetch main batch list for display
        setBatches([]);
        fetchBatchesWithFilter("anchored");

        // Fetch events for the inspector
        eventInspector.fetchEventsList();

        // fetch NON-paginated dashboard events
        eventInspector.fetchTotalEventsSecured();
    }, []);

    return (
        <div className="mt-5 mr-5">
            <DashboardHeader />
            <DashboardBody
                events={eventInspector.events}
                loadingEvent={eventInspector.loading}
                totalBatches={batchStats?.totalAnchored}
                todayBatches={batchStats?.anchoredToday}
                failedBatches={batchStats?.totalFailed}
                complianceScore={batchStats?.complianceScore}
                batches={batches}
                loading={loading}
                Statsloading={batchStatsLoading}
                onScrollEnd={handleLoadMore}
                eventInspector={eventInspector}
                hasMore={hasMore}
                loadingMore={loadingMore}
            />
        </div>
    );
};

export default DashboardPage;
