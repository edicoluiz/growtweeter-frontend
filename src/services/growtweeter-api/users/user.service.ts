import { growtweeterApi, ResponseAPI } from "../api.cliente.http";

export async function getUsers() {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.get("/user", {
    headers: {
      Authorization: `Bearer ${authToken}`,
    },
  });

  return response.data as ResponseAPI<any>;
}