import { growtweeterApi, ResponseAPI } from "../api.cliente.http";

export async function createReply(tweetId: string, content: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.post(
    `/reply/${tweetId}`,
    { content },
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}

export async function deleteReply(replyId: string) {
  const authToken = localStorage.getItem("authToken");

  const response = await growtweeterApi.delete(
    `/reply/${replyId}`,
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
  );

  return response.data as ResponseAPI<any>;
}