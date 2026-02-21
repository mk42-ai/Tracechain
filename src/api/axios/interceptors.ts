import store from "../../store";
import { AxiosError, AxiosInstance } from "axios";
import { logout } from "../../store/slices/appSlice";
import { ApiErrorData, ErrorResponse } from "./types";

export const setupInterceptors = (axiosInstance: AxiosInstance) => {
  // REQUEST
  axiosInstance.interceptors.request.use((config) => {
    config.headers["X-Request-ID"] = crypto.randomUUID();
    return config;
  });

  // RESPONSE
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorData>) => {
      const status = error.response?.status;

      if (status === 401) {
        store.dispatch(logout());
        window.location.replace("/login");
      }

      if (status === 403) {
        window.location.replace("/unauthorized");
      }

      const normalized: ErrorResponse = {
        status: status ?? 500,
        message:
          error.response?.data?.message ?? "An unexpected error occurred",
        details: import.meta.env.DEV ? error.response?.data ?? null : null,
      };

      return Promise.reject(normalized);
    }
  );
};
