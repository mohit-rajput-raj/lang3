import axios from "axios";

export const pythonApi = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_PYTHON_API_URL}/api/v1`,
});

export const axiosApi = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
});

axiosApi.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});
