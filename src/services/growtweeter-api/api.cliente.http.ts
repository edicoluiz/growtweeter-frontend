import axios from "axios";

export const growtweeterApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export interface ResponseAPI<T> {
  ok: boolean;
  message: string;
  authToken?: string;
  data?: T;
  users?: T;
  tweets?: T;
  following?: T;
  followers?: T;
  pagination?: {
    limit: number;
    page: number;
    count: number;
    totalPages: number;
  };
}