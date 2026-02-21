import { usePaginatedFetch } from "../../../../hooks/usePaginatedApi";
import { DashboardTableRow } from "../types";
import { formatDateTime } from "../../Batches/constants";
import { BatchService } from "../../../../api/services/batch/batch.service";
import { GetBatchListParams, BatchListType, BatchStats } from "../../../../api/services/batch/types";
import { useApiError } from "../../../../hooks/useApiError";
import { useState } from "react";

export const useDashboardBatch = () => {
    const { handleApiError } = useApiError();

    const {
        data: batches,
        loading,
        loadingMore,
        hasMore,
        fetchData,
        handleLoadMore,
        containerRef,
        resetAndFetch,
        setData: setBatches,
    } = usePaginatedFetch<DashboardTableRow, GetBatchListParams>({
        fetchFunction: async (params) => {
            const response = await BatchService.getBatchList(params);
            const events: BatchListType[] = response.data || [];
            return events.map(event => ({
                id: event.id,
                status: event.status,
                batchId: event.batchId,
                anchorTime: formatDateTime(event.anchoredAt),
                eventCount: `${event.eventCount}`,
                block: `${event.blockchain?.blockNumber ?? "--"}`,
                merkleRoot: event.merkleRoot,
                gasUsed: `${event.blockchain?.gasUsed ?? "--"}`,
            }));
        },
        initialParams: { sortBy: "createdAt", sortOrder: "desc", status: "anchored" },
        pageSize: 10,
    });

    // Optional helper to fetch specific batch subsets (e.g., total, today, failed)
    const fetchBatchesWithFilter = (
        status?: "anchored" | "pending" | "failed" | "processing",
        createdFrom?: string,
        createdTo?: string
    ) => resetAndFetch({ status, createdFrom, createdTo });

    /** ---------------- DASHBOARD BATCH STATS ---------------- */
    const [batchStats, setBatchStats] = useState<BatchStats | null>(null);
    const [batchStatsLoading, setBatchStatsLoading] = useState(false);

    const fetchBatchStats = async () => {
        setBatchStatsLoading(true);
        try {
            const response = await BatchService.getBatchStats();
            setBatchStats(response.data ?? null);
        } catch (error) {
            handleApiError(error);
        } finally {
            setBatchStatsLoading(false);
        }
    };

    return {
        batches,
        loading,
        loadingMore,
        hasMore,
        fetchData,
        handleLoadMore,
        containerRef,
        setBatches,
        // fetchBatchSubset,
        resetAndFetch,
        fetchBatchesWithFilter,
        batchStats,
        batchStatsLoading,
        fetchBatchStats,
    };
};

// import { useRef, useState } from "react";
// import { DashboardTableRow } from "../types";
// import { formatDateTime } from "../../Batches/constants";
// import { useApiError } from "../../../../hooks/useApiError";
// import { BatchService } from "../../../../api/services/batch/batch.service";
// import { BatchListType, GetBatchListParams } from "../../../../api/services/batch/types";

// export const useDashboardBatch = () => {
//     const { handleApiError } = useApiError();
//     const [batches, setBatches] = useState<DashboardTableRow[]>([]);
//     const [loading, setLoading] = useState<boolean>(false);
//     const [loadingMore, setLoadingMore] = useState<boolean>(false);
//     const [hasMore, setHasMore] = useState<boolean>(true);
//     const pageRef = useRef(1);

//     const fetchBatchList = async (
//         status?: "anchored" | "pending" | "failed" | "processing",
//         limit?: number,
//         append: boolean = false,
//         createdFrom?: string,
//         createdTo?: string,
//         setState?: React.Dispatch<React.SetStateAction<DashboardTableRow[] | undefined>>
//     ) => {
//         if (append && (loadingMore || !hasMore)) return;

//         if (append) setLoadingMore(true);
//         else setLoading(true);
//         try {
//             const pageToFetch = append ? pageRef.current + 1 : 1;

//             const params: GetBatchListParams = {
//                 sortBy: "createdAt",
//                 sortOrder: "desc",
//                 status,
//                 page: pageToFetch,
//                 ...(limit !== undefined && { limit }),
//                 createdFrom,
//                 createdTo,
//             };

//             const response = await BatchService.getBatchList(params);
//             const events: BatchListType[] = response.data || [];

//             const data: DashboardTableRow[] = events.map(event => ({
//                 id: event.id,
//                 status: event.status,
//                 batchId: event.batchId,
//                 anchorTime: formatDateTime(event.anchoredAt),
//                 eventCount: `${event.eventCount}`,
//                 block: `${event.blockchain?.blockNumber ?? "--"}`,
//                 merkleRoot: event.merkleRoot,
//                 gasUsed: `${event.blockchain?.gasUsed ?? "--"}`,
//             }));

//             if (setState) {
//                 setState(prev => [...(prev || []), ...data]);
//             } else {
//                 setBatches(prev => append ? [...prev, ...data] : data);
//             }

//             if (append && data.length > 0) pageRef.current = pageToFetch;
//             else pageRef.current = 1;

//             if (append) {
//                 setHasMore(data.length === limit);
//             } else {
//                 setHasMore(true);
//             }
//         } catch (error) {
//             handleApiError(error);
//         } finally {
//             if (append) {
//                 setLoadingMore(false);
//             } else {
//                 setLoading(false);
//             }
//         }
//     };

//     const handleLoadMore = (e: React.UIEvent<HTMLDivElement>) => {
//         const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
//         if (scrollHeight - scrollTop - clientHeight < 60) {
//             fetchBatchList("anchored", 10, true);
//         }
//     };

//     return {
//         batches,
//         loading,
//         loadingMore,
//         hasMore,
//         setBatches,
//         fetchBatchList,
//         handleLoadMore,
//         setLoading,
//     };
// };