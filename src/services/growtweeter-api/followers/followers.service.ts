import { growtweeterApi, ResponseAPI } from "../api.cliente.http";

export async function getFollowing() {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.get(
    "/follower/following",
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}

export async function followUser(userId: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.post(
    `/follower/follow/${userId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}

export async function unfollowUser(userId: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.delete(
    `/follower/unfollow/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}