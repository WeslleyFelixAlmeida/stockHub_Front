import { ApiError } from "@/exceptions/apiError";
import { NEXT_API_URL } from "@/utils/apiURL";
const useApi = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const config: RequestInit = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  const response = await fetch(`${NEXT_API_URL}${endpoint}`, config);

  if (!response.ok) {
    throw new ApiError(`Erro HTTP: ${response.status}`, response.status);
  }

  return response.json();
};

export default useApi;
