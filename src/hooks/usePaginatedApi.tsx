import { useCallback, useEffect, useRef, useState } from "react";
import { useApiError } from "./useApiError";

export const usePaginatedFetch = <T, P extends object>({
    fetchFunction,
    initialParams,
    pageSize = 30,
    mapData,
    minLoadingDelay = 0,
}: {
    fetchFunction: (params: P & { page: number; limit: number }) => Promise<T[]>;
    initialParams?: P;
    pageSize?: number;
    mapData?: (data: T[]) => T[];
    minLoadingDelay?: number;
}) => {
    const { handleApiError } = useApiError();

    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const pageRef = useRef(1); // current page
    const containerRef = useRef<HTMLDivElement | null>(null);
    const lastScrollTopRef = useRef(0);
    const queryRef = useRef<Partial<P>>(initialParams || {});
    const fetchingRef = useRef(false); // prevents duplicate fetches
    const initializedRef = useRef(false); // ensure initial fetch once
    const hasMoreRef = useRef(hasMore);
    useEffect(() => {
        hasMoreRef.current = hasMore;
    }, [hasMore]);

    const fetchData = useCallback(
        async (append: boolean = false, paramsOverride?: Partial<P>): Promise<T[]> => {
            if (fetchingRef.current) return [];
            if (append && !hasMoreRef.current) return [];

            const pageToFetch = append ? pageRef.current + 1 : 1;

            const params: P & { page: number; limit: number } = {
                ...queryRef.current,
                ...paramsOverride,
                page: pageToFetch,
                limit: pageSize,
            } as P & { page: number; limit: number };

            try {
                fetchingRef.current = true;
                if (append) setLoadingMore(true);
                else setLoading(true);

                const startTime = Date.now();
                const response = await fetchFunction(params);
                const mapped = mapData ? mapData(response) : response;

                setData(prev => (append ? [...prev, ...mapped] : mapped));

                const more = mapped.length === pageSize && mapped.length > 0;
                setHasMore(more);

                if (append && mapped.length > 0) pageRef.current = pageToFetch;
                if (!append) {
                    pageRef.current = 1;
                    queryRef.current = { ...queryRef.current, ...paramsOverride };
                }

                const elapsed = Date.now() - startTime;
                if (minLoadingDelay > elapsed) {
                    await new Promise(res => setTimeout(res, minLoadingDelay - elapsed));
                }

                return mapped;
            } catch (err) {
                const processedError = handleApiError(err);
                setError(processedError.message || "Failed to fetch data");
                return [];
            } finally {
                fetchingRef.current = false;
                if (append) setLoadingMore(false);
                else setLoading(false);
            }
        },
        [fetchFunction, mapData, pageSize, handleApiError]
    );


    // smooth scroll
    const handleLoadMore = useCallback(
        (e: React.UIEvent<HTMLDivElement>) => {
            const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;

            // Update last scroll position
            lastScrollTopRef.current = scrollTop;

            // Trigger fetch if we are within 150px from the bottom
            const distanceFromBottom = scrollHeight - scrollTop - clientHeight;

            if (distanceFromBottom < 150 && !fetchingRef.current && hasMoreRef.current) {
                fetchData(true);
            }
        },
        [fetchData]
    );


    // reset + fetch for status/filter/search
    const resetAndFetch = useCallback(
        (paramsOverride?: Partial<P>) => {
            // reset page & scroll
            pageRef.current = 1;
            lastScrollTopRef.current = 0;
            setData([]);
            setHasMore(true);
            queryRef.current = { ...paramsOverride };
            fetchData(false, paramsOverride);
        },
        [fetchData]
    );

    // initial fetch only once
    useEffect(() => {
        if (!initializedRef.current) {
            initializedRef.current = true;
            fetchData(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // empty deps ensures this runs only once


    return {
        data,
        loading,
        loadingMore,
        hasMore,
        error,
        fetchData,
        handleLoadMore,
        containerRef,
        setData,
        queryRef,
        resetAndFetch,
    };
};
