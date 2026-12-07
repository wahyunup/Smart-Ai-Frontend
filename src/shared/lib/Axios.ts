import axios from "axios";
import { getCookie, removeCookie } from "../utils/Cookies";

const api = axios.create({
  baseURL: import.meta.env.VITE_LOCALHOST || import.meta.env.VITE_API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getCookie("accesstoken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (Response) => {
    return Response;
  },

  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response) {
      const { response } = error;
      const responseData: unknown = response.data;
      const hasMessage =
        typeof responseData === "object" &&
        responseData !== null &&
        "message" in responseData &&
        typeof responseData.message === "string" &&
        responseData.message.trim().length > 0;

      if (!hasMessage) {
        const data =
          typeof responseData === "object" &&
          responseData !== null &&
          !Array.isArray(responseData)
            ? responseData
            : {};

        response.data = {
          ...data,
          message:
            response.status === 404
              ? "endpoint tidak ditemukan"
              : "Terjadi kesalahan pada server",
        };
      }

      const url = error.config?.url || "";
      const isLoginEndpoint = url.includes("/auth/user/token");

      if (!isLoginEndpoint && response.status === 401) {
        console.error("accessToken Expired");
        redirectToLogin();
      }
    }

    return Promise.reject(error);
  }
);

const redirectToLogin = () => {
  removeCookie("accesstoken");
  window.location.href = "/";
};

export default api;
