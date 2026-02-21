export const request = async <T>(
  callback: (signal: AbortSignal) => Promise<{ data: T }>
): Promise<T> => {
  const controller = new AbortController();
  const response = await callback(controller.signal);
  return response.data;
};
