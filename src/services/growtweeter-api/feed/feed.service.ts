import { growtweeterApi, ResponseAPI } from "../api.cliente.http";

export async function getFeed() {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.get("/tweet?limit=10&page=1", {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  return response.data as ResponseAPI<any>;
}