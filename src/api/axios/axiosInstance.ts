import axios, { AxiosInstance } from "axios";
import { API_CONFIG } from "../config";
import { setupInterceptors } from "./interceptors";

let axiosInstance: AxiosInstance | null = null;

export const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    // timeout: API_CONFIG.TIMEOUT,
    // withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });

  setupInterceptors(instance);
  return instance;
};

export const api: AxiosInstance = (() => {
  if (!axiosInstance) {
    axiosInstance = createAxiosInstance();
  }
  return axiosInstance;
})();
