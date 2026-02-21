import { api, ApiResponse, request } from "../../axios";
import {
  EventItem,
  EventSecuredCountResponse,
  GetEventByIdParams,
  GetEventsListParams,
  // TamperEventQueryParams,
  TamperEventRequestBody,
  TamperEventResponseData,
  // UnTamperEventQueryParams,
  UnTamperEventRequestBody,
  VerifyEventQueryParams,
  VerifyEventRequestBody,
  VerifyEventResponseData,
} from "./types";

export const EventService = {
  getEventsList: (params: GetEventsListParams) =>
    request<ApiResponse<EventItem[]>>(() =>
      api.get("/tracechain/v1/admin/events/batch/", { params })
    ),
  verifyEvent: (
    queryParams: VerifyEventQueryParams,
    body: VerifyEventRequestBody
  ) =>
    request<ApiResponse<VerifyEventResponseData>>(() =>
      api.post("/tracechain/v1/admin/events/verify", body, {
        params: queryParams,
      })
    ),
  TamperEvent: (
    // queryParams: TamperEventQueryParams,
    body: TamperEventRequestBody
  ) =>
    request<ApiResponse<TamperEventResponseData>>(() =>
      api.post("/tracechain/v1/admin/events/tamper", body, {
        // params: queryParams,
      })
    ),
  UnTamperEvent: (
    // queryParams: UnTamperEventQueryParams,
    body: UnTamperEventRequestBody
  ) =>
    request<ApiResponse>(() =>
      api.post("/tracechain/v1/admin/events/untamper", body, {
        // params: queryParams,
      })
    ),
  getEventById: (eventId: string, params?: GetEventByIdParams) =>
    request<ApiResponse<EventItem>>(() =>
      api.get(`/tracechain/v1/admin/events/${eventId}`, { params })
    ),
  getEventSecuredCount: (): Promise<EventSecuredCountResponse> =>
    request<EventSecuredCountResponse>(() =>
      api.get(`/tracechain/v1/admin/events/count`)
    ),
};
