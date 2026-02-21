import { useCallback } from "react";
import { ErrorResponse } from "../api/axios/types";
// import { toast } from "react-toastify";

export const useApiError = () => {
  const handleApiError = useCallback((error: unknown) => {
    const err = error as ErrorResponse;
    console.log(`${err.message}`)
    // toast.error(`${err.message}`);
    return err;
  }, []);

  return { handleApiError };
};

