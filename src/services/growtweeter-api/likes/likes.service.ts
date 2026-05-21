import { growtweeterApi, ResponseAPI } from "../api.cliente.http";

export async function likeTweet(tweetId: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.post(
    `/like/${tweetId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}