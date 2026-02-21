import { useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { BatchesTableRow, BatchParams } from "../types";
import { formatDateTime, statusMap } from "../constants";
import { usePaginatedFetch } from "../../../../hooks/usePaginatedApi";
import { BatchService } from "../../../../api/services/batch/batch.service";
import { setSearch } from "../../../../store/slices/batchSlice";

export const useBatch = () => {
    const dispatch = useDispatch();

    const {
        data: batches,
        loading,
        loadingMore,
        hasMore,
        fetchData: fetchBatchList,
        handleLoadMore,
        containerRef,
        setData: setBatches,
        queryRef,
        resetAndFetch,
    } = usePaginatedFetch<BatchesTableRow, BatchParams>({
        fetchFunction: async (params) => {
            const response = await BatchService.getBatchList(params);
            return (response.data || []).map(event => ({
                id: event.id,
                status: event.status,
                batchId: event.batchId,
                anchorTime: event.status === "anchored" ? formatDateTime(event.anchoredAt) : "--",
                eventCount: `${event.eventCount}`,
                block: event.status === "anchored" ? `${event.blockchain?.blockNumber ?? "--"}` : "--",
                merkleRoot: event.merkleRoot,
                gasUsed: `${event.blockchain?.gasUsed ?? "--"}`,
            }));
        },
        minLoadingDelay: 1000,
    });

    const [filterStatus, setFilterStatus] = useState<string>("All Batches");
    const [from, setFrom] = useState<string>("");
    const [to, setTo] = useState<string>("");

    // Filter by status
    const handleFilterClick = useCallback((status: string) => {
        setBatches([]);
        const apiStatus = status === "All Batches" ? undefined : statusMap[status];
        queryRef.current = { ...queryRef.current, status: apiStatus };
        setFilterStatus(status);
        setFrom("");
        setTo("");
        containerRef.current?.scrollTo({ top: 0 });
        dispatch(setSearch("")); // clear Redux search on status switch
        resetAndFetch({ status: apiStatus });
    }, [containerRef, dispatch, queryRef, resetAndFetch, setBatches]);

    // Search batches
    const handleSearch = useCallback((search: string) => {
        setBatches([]);
        setFilterStatus("All Batches");
        setFrom("");
        setTo("");
        containerRef.current?.scrollTo({ top: 0 });
        queryRef.current = { ...queryRef.current, search };
        resetAndFetch({ search });
    }, [containerRef, queryRef, resetAndFetch, setBatches]);

    // Filter by date range
    const handleTimeRange = useCallback((fromDate?: string, toDate?: string) => {
        if (!fromDate || !toDate) return;
        setBatches([]);
        setFilterStatus("All Batches");
        setFrom(fromDate);
        setTo(toDate);
        containerRef.current?.scrollTo({ top: 0 });
        queryRef.current = {
            ...queryRef.current,
            createdFrom: new Date(fromDate).toISOString(),
            createdTo: new Date(toDate).toISOString(),
        };
        dispatch(setSearch("")); // clear Redux search on time range filter
        resetAndFetch({
            createdFrom: new Date(fromDate).toISOString(),
            createdTo: new Date(toDate).toISOString(),
        });
    }, [containerRef, dispatch, queryRef, resetAndFetch, setBatches]);

    return {
        batches,
        loading,
        loadingMore,
        hasMore,
        filterStatus,
        from,
        to,
        setFrom,
        setTo,
        fetchBatchList,
        handleFilterClick,
        handleLoadMore,
        handleSearch,
        handleTimeRange,
        containerRef,
    };
};

// OLD CODE
// import { useRef, useState } from "react";
// import { useDispatch } from "react-redux";
// import { BatchesTableRow, BatchStatus } from "../types";
// import { formatDateTime, statusMap } from "../constants";
// import { useApiError } from "../../../../hooks/useApiError";
// import { setSearch } from "../../../../store/slices/batchSlice";
// import { GetBatchListParams } from "../../../../api/services/batch/types";
// import { BatchService } from "../../../../api/services/batch/batch.service";

// export const useBatch = () => {
//     const { handleApiError } = useApiError();
//     const dispatch = useDispatch();
//     const [batches, setBatches] = useState<BatchesTableRow[]>([]);
//     const [loading, setLoading] = useState(false);
//     const [loadingMore, setLoadingMore] = useState(false);
//     const [hasMore, setHasMore] = useState(true);
//     const [filterStatus, setFilterStatus] = useState<string>("All Batches");
//     const [from, setFrom] = useState<string>("");
//     const [to, setTo] = useState<string>("");

//     const queryRef = useRef<{
//         status?: BatchStatus;
//         search?: string;
//         createdFrom?: string;
//         createdTo?: string;
//     }>({});
//     const isResettingRef = useRef(false);
//     const containerRef = useRef<HTMLDivElement | null>(null);
//     const pageRef = useRef(1);
//     const lastScrollTopRef = useRef(0);

//     const fetchBatchList = async (paramsOverride?: Partial<GetBatchListParams>, append = false) => {
//         if (append && (loadingMore || !hasMore || isResettingRef.current)) return;

//         if (!append) {
//             isResettingRef.current = true;
//             setLoading(true);
//             pageRef.current = 1;
//         } else {
//             setLoadingMore(true);
//         }

//         const startTime = Date.now();

//         try {
//             const pageToFetch = append ? pageRef.current + 1 : 1;
//             const params: GetBatchListParams = {
//                 page: pageToFetch,
//                 limit: 30,
//                 sortBy: "createdAt",
//                 sortOrder: "desc",
//                 ...queryRef.current,
//                 ...paramsOverride,
//             };

//             const response = await BatchService.getBatchList(params);
//             const events = response.data || [];

//             const data = events.map(event => ({
//                 id: event.id,
//                 status: event.status,
//                 batchId: event.batchId,
//                 anchorTime: event.status === "anchored" ? formatDateTime(event.anchoredAt) : "--",
//                 eventCount: `${event.eventCount}`,
//                 block: event.status === "anchored" ? `${event.blockchain?.blockNumber ?? "--"}` : "--",
//                 merkleRoot: event.merkleRoot,
//                 gasUsed: `${event.blockchain?.gasUsed ?? "--"}`,
//             }));

//             setBatches(prev => (append ? [...prev, ...data] : data));

//             if (append && data.length > 0) pageRef.current = pageToFetch;

//             setHasMore(data.length === params.limit);
//         } catch (error) {
//             handleApiError(error);
//         } finally {
//             if (append) {
//                 const elapsed = Date.now() - startTime;
//                 const minDelay = 1000;
//                 const delay = Math.max(minDelay - elapsed, 0);

//                 setTimeout(() => {
//                     setLoadingMore(false);
//                 }, delay);
//             } else {
//                 setLoading(false);
//                 isResettingRef.current = false;
//             }
//         }
//     };

//     const handleFilterClick = (status: string) => {
//         setBatches([]);
//         const apiStatus =
//             status === "All Batches" ? undefined : statusMap[status];

//         containerRef.current?.scrollTo({ top: 0 });

//         setFilterStatus(status);
//         setFrom("");
//         setTo("");
//         pageRef.current = 1;
//         setHasMore(true);

//         queryRef.current = { status: apiStatus };
//         dispatch(setSearch(""));
//         fetchBatchList({}, false);
//     };


//     const handleSearch = (query: string) => {
//         containerRef.current?.scrollTo({ top: 0 });

//         setBatches([]);
//         setFilterStatus("All Batches");
//         pageRef.current = 1;
//         setHasMore(true);

//         queryRef.current = { search: query };
//         fetchBatchList({}, false);
//     };

//     const handleTimeRange = (from?: string, to?: string) => {
//         if (!from || !to) return;

//         setBatches([]);
//         containerRef.current?.scrollTo({ top: 0 });

//         setFilterStatus("All Batches");
//         pageRef.current = 1;
//         setHasMore(true);

//         queryRef.current = {
//             createdFrom: new Date(from).toISOString(),
//             createdTo: new Date(to).toISOString(),
//         };
//         dispatch(setSearch(""));
//         fetchBatchList({}, false);
//     };

//     const handleLoadMore = (e: React.UIEvent<HTMLDivElement>) => {
//         if (loadingMore || !hasMore) return;

//         const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
//         const isScrollingDown = scrollTop > lastScrollTopRef.current;
//         lastScrollTopRef.current = scrollTop;

//         if (!isScrollingDown) return;

//         if (scrollHeight - scrollTop - clientHeight < 60) {
//             fetchBatchList({}, true);
//         }
//     };

//     return {
//         batches,
//         loading,
//         hasMore,
//         filterStatus,
//         from,
//         to,
//         setFrom,
//         setTo,
//         fetchBatchList,
//         handleFilterClick,
//         handleLoadMore,
//         handleSearch,
//         handleTimeRange,
//         containerRef,
//         loadingMore,
//     };
// };