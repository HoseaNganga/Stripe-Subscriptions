import axios, {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

export const noInterceptorInstance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL as string,
});

noInterceptorInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const fullUrl = `${config.baseURL || ""}${config.url || ""}`;
    console.log("🔍 [Axios] Request URL:", fullUrl);
    console.log("🟦 [Axios] Method:", config.method);
    console.log("📦 [Axios] Payload:", config.data);

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

noInterceptorInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);
