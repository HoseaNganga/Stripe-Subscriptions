import axios from "axios";
import toast from "react-hot-toast";

export const apiInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BASE_URL}`,
  withCredentials: true,
});

apiInstance.interceptors.request.use(
  (config) => {
    if (config.url) {
      const tokenKey = localStorage.getItem("candidatestripekey");

      const tokenData = tokenKey
        ? JSON.parse(localStorage.getItem(tokenKey) || "null")
        : null;

      const access_token = tokenData?.access_token || null;
      if (access_token) {
        config.headers["Authorization"] = `Bearer ${access_token}`;
      } else {
        delete config.headers["Authorization"];
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const tokenKey = localStorage.getItem("candidatestripekey");

      if (!tokenKey) {
        toast.error("UNAUTHORIZED ACCESS!..PLEASE LOG IN");

        setTimeout(() => {
          window.location.href = `${window.location.origin}`;
        }, 2000);

        return Promise.reject(error);
      }

      try {
        const refreshResponse = await apiInstance.post(`/auth/refresh`);

        if (refreshResponse?.data?.access) {
          const newAccessToken = refreshResponse?.data?.access;
          const expires_at = refreshResponse?.data?.expires_at;

          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

          const tokenKey = localStorage.getItem("candidatestripekey");
          if (tokenKey) {
            localStorage.setItem(
              tokenKey,
              JSON.stringify({
                access_token: newAccessToken,
                expires_at: expires_at,
              })
            );
          }

          return apiInstance(originalRequest);
        }
      } catch (refreshError) {
        const isCandidate = localStorage.getItem("candidatestripekey");

        toast.error("Session Expired...Please log in again.");

        localStorage.removeItem("candidatestripekey");

        setTimeout(() => {
          if (isCandidate) {
            window.location.href = "/auth/candidates/login";
          }
        }, 2000);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
