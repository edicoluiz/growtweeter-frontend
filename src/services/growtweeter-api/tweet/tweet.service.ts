import { growtweeterApi, ResponseAPI } from "../api.cliente.http";

export async function createTweet(content: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.post(
    "/tweet",
    { content },
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}

export async function deleteTweet(tweetId: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.delete(
    `/tweet/${tweetId}`,
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}