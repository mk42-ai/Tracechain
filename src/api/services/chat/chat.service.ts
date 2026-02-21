import { api, request } from "../../axios";
import { ApiResponse } from "../../axios/types";
import { SubmitChatQueryPayload, CreateChatSessionData, SubmitChatQueryResponseData } from "./types";

export const ChatService = {
  createChatSession: () =>
    request<ApiResponse<CreateChatSessionData>>(() =>
      api.post("/tracechain/v1/admin/chat/create/session", {})
    ),

  SubmitChatQuery: (payload: SubmitChatQueryPayload) =>
    request<ApiResponse<SubmitChatQueryResponseData>>(() =>
      api.post("/tracechain/v1/admin/chat/submit/query", payload)
    ),
};
