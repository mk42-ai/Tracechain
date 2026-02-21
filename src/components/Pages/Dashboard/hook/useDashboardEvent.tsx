import { startTransition, useState } from "react";
import { useApiError } from "../../../../hooks/useApiError";
import { diffObjects, normalizeApiMetadata, normalizeExecutionLog, pruneEmptyMetadata } from "../constants";
import { Change, EventMetadata, NestedMetadata } from "../types";
import { EventService } from "../../../../api/services/events/events.service";
import { ApiKeyValue, EventItem, GetEventsListParams, VerifyEventResponseData } from "../../../../api/services/events/types";
import { usePaginatedFetch } from "../../../../hooks/usePaginatedApi";

export const useDashboardEvent = () => {
    const { handleApiError } = useApiError();

    // Paginated fetch for events list
    const {
        data: events,
        loading,
        loadingMore,
        hasMore,
        fetchData: fetchEventsList,
        handleLoadMore,
        containerRef,
        setData: setEvents,
        resetAndFetch,
    } = usePaginatedFetch<EventItem, GetEventsListParams>({
        fetchFunction: (params) => EventService.getEventsList(params).then(res => res.data || []),
        initialParams: { sortBy: "createdAt", sortOrder: "desc", anchored: true },
        pageSize: 100,
    });

    /** ---------------- DASHBOARD EVENTS STATS ---------------- */
    const [totalEvents, setTotalEvents] = useState<number>(0);
    const [totalEventsLoading, setTotalEventsLoading] = useState(false);

    const fetchTotalEventsSecured = async () => {
        setTotalEventsLoading(true);
        try {
            const response = await EventService.getEventSecuredCount();
            setTotalEvents(response.data.count);
        } catch (error) {
            handleApiError(error);
        } finally {
            setTotalEventsLoading(false);
        }
    };

    // Verification states
    const [verifyResult, setVerifyResult] = useState<VerifyEventResponseData | null>(null);
    const [verifyLoading, setVerifyLoading] = useState(false);
    const [verifyError, setVerifyError] = useState<string | null>(null);

    // Event Inspector states
    const [selectedEventId, setSelectedEventId] = useState("");
    const [showDetection, setShowDetection] = useState<boolean | null>(null);
    const [tamperLoading, setTamperLoading] = useState(false);
    const [unTamper, setUnTamper] = useState(false);
    const [tamperError, setTamperError] = useState<string | null>(null);

    const [eventState, setEventState] = useState<{
        originalMetadata: EventMetadata | null;
        editableMetadata: EventMetadata | null;
        editMode: boolean;
        changes: Change[];
    }>({
        originalMetadata: null,
        editableMetadata: null,
        editMode: false,
        changes: [],
    });
    const [eventDetailsLoading, setEventDetailsLoading] = useState(false);

    const handleEventIdChange = async (eventId: string) => {
        setVerifyLoading(true);
        setVerifyError(null);
        try {
            const response = await EventService.verifyEvent(
                { eventId },
                { eventId }
            );
            if (response.data) {
                setVerifyResult(response.data);
            } else {
                setVerifyResult(null);
            }
        } catch (error) {
            console.error(error);
            setVerifyError("Failed to verify event");
            setVerifyResult(null);
            handleApiError(error);
        } finally {
            setVerifyLoading(false);
        }
    };

    // Add new states
    const [selectedBatch, setSelectedBatch] = useState<typeof events[0]["batch"] | null>(null);

    const handleSelectChange = async (eventId: string) => {
        if (!eventId) return;

        setSelectedEventId(eventId);
        setVerifyResult(null);
        setUnTamper(false);
        setShowDetection(null);
        setTamperError(null);
        setEventDetailsLoading(true);

        try {
            const response = await EventService.getEventById(eventId, { anchored: true });
            const event = response?.data;
            if (!event) return;

            // Normalize metadata
            const normalized = normalizeApiMetadata(event.metadata);

            if (Array.isArray(event.metadata)) {
                const executionlogItem = event.metadata.find((m) => m.Key === "executionlog");
                if (executionlogItem && Array.isArray(executionlogItem.Value)) {
                    const flatValue = (executionlogItem.Value as (ApiKeyValue | ApiKeyValue[])[])
                        .flatMap(item => Array.isArray(item) ? item : [item]);

                    normalized.executionlog = normalizeExecutionLog(flatValue);
                }
            }

            const editableClone = structuredClone(normalized);

            startTransition(() => {
                setEventState({
                    originalMetadata: normalized,
                    editableMetadata: editableClone,
                    editMode: false,
                    changes: [],
                });

                // Set batch info in state
                setSelectedBatch(event.batch || null);
            });

            // Keep events list in sync
            setEvents((prev) => {
                const idx = prev.findIndex((e) => e.eventId === event.eventId);
                if (idx === -1) return prev;
                const updated = [...prev];
                updated[idx] = event;
                return updated;
            });
        } catch (error) {
            handleApiError(error);
        } finally {
            setEventDetailsLoading(false);
        }
    };

    const handleVerifyClick = () => {
        if (!selectedEventId) return;
        handleEventIdChange(selectedEventId);
        setUnTamper(false);
    };

    const handleTamperEvent = async (metadataOverride?: EventMetadata) => {
        if (!selectedEventId || !eventState.editableMetadata) return;

        setTamperLoading(true);
        setTamperError(null);

        try {
            const cleanMetadata = pruneEmptyMetadata(
                metadataOverride ?? eventState.editableMetadata
            );

            await EventService.TamperEvent({
                eventId: selectedEventId,
                metadata: cleanMetadata,
            });

            setShowDetection(true);
        } catch (error: unknown) {
            setTamperError(
                error instanceof Error ? error.message : "Failed to tamper event"
            );
            handleApiError(error);
        } finally {
            setTamperLoading(false);
        }
    };


    const updateByPath = (
        obj: NestedMetadata,
        pathArr: (string | number)[],
        value: NestedMetadata
    ): NestedMetadata => {
        if (pathArr.length === 0) return value;

        const [head, ...rest] = pathArr;

        if (typeof head === "number") {
            const arr: NestedMetadata[] = Array.isArray(obj) ? [...obj] : [];
            while (arr.length <= head) arr.push(null);
            arr[head] = updateByPath(arr[head] ?? {}, rest, value);
            return arr;
        } else {
            const objAsObject: { [key: string]: NestedMetadata } =
                obj && typeof obj === "object" && !Array.isArray(obj) ? obj as { [key: string]: NestedMetadata } : {};
            return {
                ...objAsObject,
                [head]: updateByPath(
                    objAsObject[head] ?? (typeof rest[0] === "number" ? [] : {}),
                    rest,
                    value
                ),
            };
        }
    };

    const handleMetadataChange = (path: string, value: NestedMetadata) => {
        if (!eventState.editableMetadata) return;

        const parsePath = (path: string): (string | number)[] => {
            const parts: (string | number)[] = [];
            path.split(".").forEach((part) => {
                const arrayRegex = /([^[\]]+)|\[(\d+)\]/g;
                let match;
                while ((match = arrayRegex.exec(part)) !== null) {
                    if (match[1]) parts.push(match[1]);
                    else if (match[2]) parts.push(Number(match[2]));
                }
            });
            return parts;
        };

        const keys = parsePath(path);

        setEventState(prev => ({
            ...prev,
            editableMetadata: updateByPath(prev.editableMetadata, keys, value) as EventMetadata,
        }));
    };

    const handleStartEdit = () => {
        setUnTamper(false);
        setVerifyResult(null);
        setShowDetection(null);

        setEventState((prev) => ({
            ...prev,
            editMode: true,
            changes: [],
        }));
    };

    const handleSaveModification = () => {
        if (!eventState.originalMetadata || !eventState.editableMetadata) return;

        const diff = diffObjects(
            eventState.originalMetadata,
            eventState.editableMetadata
        );

        setEventState((prev) => ({
            ...prev,
            changes: diff,
            editMode: false,
        }));

        setShowDetection(true);

        // pass the exact snapshot
        handleTamperEvent(eventState.editableMetadata);
    };

    // Get selected event and root hash
    const selectedEvent = events?.find((e) => e.eventId === selectedEventId);
    const rootHash = selectedEvent?.merkleProof?.rootHash || "";

    return {
        events,
        loading,
        loadingMore,
        hasMore,
        containerRef,
        fetchEventsList,
        handleLoadMore,
        setEvents,

        verifyResult,
        verifyLoading,
        verifyError,
        handleEventIdChange,
        setVerifyResult,

        selectedEventId,
        selectedEvent,
        rootHash,
        showDetection,
        tamperLoading,
        unTamper,
        tamperError,
        eventState,
        eventDetailsLoading,

        handleSelectChange,
        handleVerifyClick,
        handleTamperEvent,
        handleMetadataChange,
        handleStartEdit,
        handleSaveModification,
        resetAndFetch,

        /** dashboard */
        totalEvents,
        totalEventsLoading,
        fetchTotalEventsSecured,

        // Selected batch
        selectedBatch,
    };
};

// import { startTransition, useState } from "react";
// import { useApiError } from "../../../../hooks/useApiError";
// import { diffObjects, normalizeApiMetadata, normalizeExecutionLog, pruneEmptyMetadata } from "../constants";
// import { Change, EventMetadata, NestedMetadata } from "../types";
// import { EventService } from "../../../../api/services/events/events.service";
// import { ApiKeyValue, EventItem, GetEventsListParams, VerifyEventResponseData } from "../../../../api/services/events/types";

// export const useDashboardEvent = () => {
//     const { handleApiError } = useApiError();
//     const [events, setEvents] = useState<EventItem[]>([]);
//     const [loading, setLoading] = useState<boolean>(false);
//     const [verifyResult, setVerifyResult] = useState<VerifyEventResponseData | null>(null);
//     const [verifyLoading, setVerifyLoading] = useState<boolean>(false);
//     const [verifyError, setVerifyError] = useState<string | null>(null);

//     // Event Inspector States
//     const [selectedEventId, setSelectedEventId] = useState("");
//     const [showDetection, setShowDetection] = useState<boolean | null>(null);
//     const [tamperLoading, setTamperLoading] = useState(false);
//     const [unTamper, setUnTamper] = useState(false);
//     const [tamperError, setTamperError] = useState<string | null>(null);

//     const [eventState, setEventState] = useState<{
//         originalMetadata: EventMetadata | null;
//         editableMetadata: EventMetadata | null;
//         editMode: boolean;
//         changes: Change[];
//     }>({
//         originalMetadata: null,
//         editableMetadata: null,
//         editMode: false,
//         changes: [],
//     });
//     const [eventDetailsLoading, setEventDetailsLoading] = useState(false);

//     const fetchEventsList = async (
//         params?: GetEventsListParams,
//         target: "default" | "inspector" = "default"
//     ) => {
//         if (target !== "inspector") {
//             setLoading(true);
//         }
//         try {
//             const defaultParams: GetEventsListParams = {
//                 sortBy: "createdAt",
//                 sortOrder: "desc",
//                 limit: 1000,
//                 anchored: true,
//                 ...params,
//             };

//             const response = await EventService.getEventsList(defaultParams);
//             const fetchedEvents: EventItem[] = response.data || [];

//             if (target === "inspector") {
//                 // For inspector target, you might want to handle differently
//                 // or return the data without setting state
//             } else {
//                 setEvents(fetchedEvents);
//             }
//         } catch (error) {
//             handleApiError(error);
//         } finally {
//             if (target !== "inspector") {
//                 setLoading(false);
//             }
//         }
//     };

//     const handleEventIdChange = async (eventId: string) => {
//         setVerifyLoading(true);
//         setVerifyError(null);
//         try {
//             const response = await EventService.verifyEvent(
//                 { eventId },
//                 { eventId }
//             );
//             if (response.data) {
//                 setVerifyResult(response.data);
//             } else {
//                 setVerifyResult(null);
//             }
//         } catch (error) {
//             console.error(error);
//             setVerifyError("Failed to verify event");
//             setVerifyResult(null);
//             handleApiError(error);
//         } finally {
//             setVerifyLoading(false);
//         }
//     };

//     const handleSelectChange = async (eventId: string) => {
//         if (!eventId) return;

//         setSelectedEventId(eventId);
//         setVerifyResult(null);
//         setUnTamper(false);
//         setShowDetection(null);
//         setTamperError(null);
//         setEventDetailsLoading(true);

//         try {
//             const response = await EventService.getEventById(eventId, { anchored: true });
//             const event = response?.data;
//             if (!event) return;

//             // Normalize all metadata
//             const normalized = normalizeApiMetadata(event.metadata);

//             // Special handling for executionlog
//             if (Array.isArray(event.metadata)) {
//                 const executionlogItem = event.metadata.find((m) => m.Key === "executionlog");
//                 if (executionlogItem && Array.isArray(executionlogItem.Value)) {
//                     // Flatten nested arrays safely
//                     const flatValue = (executionlogItem.Value as (ApiKeyValue | ApiKeyValue[])[])
//                         .flatMap(item => Array.isArray(item) ? item : [item]);

//                     normalized.executionlog = normalizeExecutionLog(flatValue);
//                 }
//             }

//             const editableClone = structuredClone(normalized);

//             startTransition(() => {
//                 setEventState({
//                     originalMetadata: normalized,
//                     editableMetadata: editableClone,
//                     editMode: false,
//                     changes: [],
//                 });
//             });

//             // Keep events list in sync
//             setEvents((prev) => {
//                 const idx = prev.findIndex((e) => e.eventId === event.eventId);
//                 if (idx === -1) return prev;
//                 const updated = [...prev];
//                 updated[idx] = event;
//                 return updated;
//             });
//         } catch (error) {
//             handleApiError(error);
//         } finally {
//             setEventDetailsLoading(false);
//         }
//     };

//     // const handleSelectChange = (value: string) => {
//     //     setSelectedEventId(value);
//     //     setVerifyResult(null);
//     //     setUnTamper(false);

//     //     // Update eventState when selectedEventId changes
//     //     const event = events?.find((e) => e.eventId === value);
//     //     if (!event) return;

//     //     const normalized = normalizeMetadata(event.metadata);

//     //     startTransition(() => {
//     //         setEventState({
//     //             originalMetadata: normalized,
//     //             editableMetadata: JSON.parse(JSON.stringify(normalized)),
//     //             editMode: false,
//     //             changes: [],
//     //         });
//     //     });
//     // };

//     const handleVerifyClick = () => {
//         if (!selectedEventId) return;
//         handleEventIdChange(selectedEventId);
//         setUnTamper(false);
//     };

//     const handleTamperEvent = async (metadataOverride?: EventMetadata) => {
//         if (!selectedEventId || !eventState.editableMetadata) return;

//         setTamperLoading(true);
//         setTamperError(null);

//         try {
//             const cleanMetadata = pruneEmptyMetadata(
//                 metadataOverride ?? eventState.editableMetadata
//             );

//             await EventService.TamperEvent({
//                 eventId: selectedEventId,
//                 metadata: cleanMetadata,
//             });

//             setShowDetection(true);
//         } catch (error: unknown) {
//             setTamperError(
//                 error instanceof Error ? error.message : "Failed to tamper event"
//             );
//             handleApiError(error);
//         } finally {
//             setTamperLoading(false);
//         }
//     };


//     const updateByPath = (
//         obj: NestedMetadata,
//         pathArr: (string | number)[],
//         value: NestedMetadata
//     ): NestedMetadata => {
//         if (pathArr.length === 0) return value;

//         const [head, ...rest] = pathArr;

//         if (typeof head === "number") {
//             const arr: NestedMetadata[] = Array.isArray(obj) ? [...obj] : [];
//             while (arr.length <= head) arr.push(null);
//             arr[head] = updateByPath(arr[head] ?? {}, rest, value);
//             return arr;
//         } else {
//             const objAsObject: { [key: string]: NestedMetadata } =
//                 obj && typeof obj === "object" && !Array.isArray(obj) ? obj as { [key: string]: NestedMetadata } : {};
//             return {
//                 ...objAsObject,
//                 [head]: updateByPath(
//                     objAsObject[head] ?? (typeof rest[0] === "number" ? [] : {}),
//                     rest,
//                     value
//                 ),
//             };
//         }
//     };

//     const handleMetadataChange = (path: string, value: NestedMetadata) => {
//         if (!eventState.editableMetadata) return;

//         const parsePath = (path: string): (string | number)[] => {
//             const parts: (string | number)[] = [];
//             path.split(".").forEach((part) => {
//                 const arrayRegex = /([^[\]]+)|\[(\d+)\]/g;
//                 let match;
//                 while ((match = arrayRegex.exec(part)) !== null) {
//                     if (match[1]) parts.push(match[1]);
//                     else if (match[2]) parts.push(Number(match[2]));
//                 }
//             });
//             return parts;
//         };

//         const keys = parsePath(path);

//         setEventState(prev => ({
//             ...prev,
//             editableMetadata: updateByPath(prev.editableMetadata, keys, value) as EventMetadata,
//         }));
//     };

//     const handleStartEdit = () => {
//         setUnTamper(false);
//         setVerifyResult(null);
//         setShowDetection(null);

//         setEventState((prev) => ({
//             ...prev,
//             editMode: true,
//             changes: [],
//         }));
//     };

//     const handleSaveModification = () => {
//         if (!eventState.originalMetadata || !eventState.editableMetadata) return;

//         const diff = diffObjects(
//             eventState.originalMetadata,
//             eventState.editableMetadata
//         );

//         setEventState((prev) => ({
//             ...prev,
//             changes: diff,
//             editMode: false,
//         }));

//         setShowDetection(true);

//         // pass the exact snapshot
//         handleTamperEvent(eventState.editableMetadata);
//     };

//     // Get selected event and root hash
//     const selectedEvent = events?.find((e) => e.eventId === selectedEventId);
//     const rootHash = selectedEvent?.merkleProof?.rootHash || "";

//     return {
//         // Events list
//         events,
//         loading,
//         fetchEventsList,
//         setEvents,

//         // Verification
//         verifyResult,
//         verifyLoading,
//         verifyError,
//         handleEventIdChange,
//         setVerifyResult,

//         // Event Inspector
//         selectedEventId,
//         selectedEvent,
//         rootHash,
//         showDetection,
//         tamperLoading,
//         unTamper,
//         tamperError,
//         eventState,
//         eventDetailsLoading,

//         // Event Inspector Actions
//         handleSelectChange,
//         handleVerifyClick,
//         handleTamperEvent,
//         handleMetadataChange,
//         handleStartEdit,
//         handleSaveModification,
//     };
// };