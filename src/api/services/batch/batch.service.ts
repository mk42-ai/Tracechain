import { api, request, ApiResponse } from "../../axios";
import {
  BatchDetails,
  BatchListType,
  BatchStats,
  GetBatchListParams,
  GetBatchParams,
} from "./types";

export const BatchService = {
  getBatchByID: (params: GetBatchParams) =>
    request<ApiResponse<BatchDetails>>(() =>
      api.get(`/v1/admin/batch/${params.batchId}`)
    ),
  getBatchList: (params: GetBatchListParams) =>
    request<ApiResponse<BatchListType[]>>(() =>
      api.get("/tracechain/v1/admin/batch/list", { params })
    ),
  getBatchStats: () =>
    request<ApiResponse<BatchStats>>(() =>
      api.get("/tracechain/v1/admin/batch/stats")
    ),
};
