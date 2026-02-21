import { EventItem, GetEventsListParams } from "../../../../api/services/events/types";
import { EventService } from "../../../../api/services/events/events.service";
import { usePaginatedFetch } from "../../../../hooks/usePaginatedApi";
import { useApiError } from "../../../../hooks/useApiError";

export const useAccessLog = (initialParams?: GetEventsListParams) => {
  const { handleApiError } = useApiError();

  const {
    data,
    loading,
    loadingMore,
    hasMore,
    error,
    fetchData,
    handleLoadMore,
    containerRef,
    resetAndFetch,
    setData,
    queryRef,
  } = usePaginatedFetch<EventItem, GetEventsListParams>({
    fetchFunction: async (params) => {
      try {
        const response = await EventService.getEventsList(params);
        return response.data ?? [];
      } catch (err) {
        const processedError = handleApiError(err);
        throw new Error(processedError.message || "Failed to load access logs");
      }
    },
    initialParams,
    pageSize: 30,
    minLoadingDelay: 0,
  });

  // Optional helper to reset and fetch with new params (e.g., filters)
  const resetLogs = (paramsOverride?: Partial<GetEventsListParams>) => {
    setData([]);
    resetAndFetch(paramsOverride);
  };

  return {
    data,
    loading,
    loadingMore,
    error,
    hasMore,
    fetchData,
    resetLogs,
    handleLoadMore,
    containerRef,
    queryRef,
    setData,
  };
};


// import { useEffect, useRef, useState, useCallback } from "react";
// import {
//   EventItem,
//   GetEventsListParams,
// } from "../../../../api/services/events/types";
// import { useApiError } from "../../../../hooks/useApiError";
// import { EventService } from "../../../../api/services/events/events.service";

// export const useAccessLog = (initialParams?: GetEventsListParams) => {
//   const { handleApiError } = useApiError();

//   const [data, setData] = useState<EventItem[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [loadingMore, setLoadingMore] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const pageRef = useRef(1);
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const lastScrollTopRef = useRef(0);
//   const fetchingRef = useRef(false);

//   const fetchLogs = useCallback(
//     async (append = false, paramsOverride?: Partial<GetEventsListParams>) => {
//       if (fetchingRef.current) return;
//       if (append && !hasMore) return;

//       fetchingRef.current = true;
//       if (!append) setLoading(true);
//       else setLoadingMore(true);
//       setError(null);

//       const pageToFetch = append ? pageRef.current + 1 : 1;

//       const params: GetEventsListParams = {
//         page: pageToFetch,
//         limit: 30,
//         sortBy: "createdAt",
//         sortOrder: "desc",
//         ...initialParams,
//         ...paramsOverride,
//       };

//       try {
//         const response = await EventService.getEventsList(params);
//         const events = response.data ?? [];

//         setData((prev) => (append ? [...prev, ...events] : events));
//         setHasMore(events.length === params.limit);

//         if (append && events.length > 0) pageRef.current = pageToFetch;
//         if (!append) pageRef.current = 1;
//       } catch (err) {
//         setError(handleApiError(err)?.message ?? "Failed to load access logs");
//       } finally {
//         fetchingRef.current = false;
//         if (!append) setLoading(false);
//         else setLoadingMore(false);
//       }
//     },
//     [initialParams, handleApiError, hasMore]
//   );

//   // Initial fetch
//   useEffect(() => {
//     fetchLogs();
//   }, [fetchLogs]);

//   const handleLoadMore = (e: React.UIEvent<HTMLDivElement>) => {
//     const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
//     const isScrollingDown = scrollTop > lastScrollTopRef.current;
//     lastScrollTopRef.current = scrollTop;

//     if (!isScrollingDown) return;

//     if (scrollHeight - scrollTop - clientHeight < 60) {
//       fetchLogs(true);
//     }
//   };

//   return {
//     data,
//     loading,
//     loadingMore,
//     error,
//     hasMore,
//     fetchLogs,
//     containerRef,
//     handleLoadMore,
//   };
// };
