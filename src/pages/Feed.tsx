import { useEffect, useState } from "react";
import { useTheme } from "styled-components";

import { DefaultLayoutStyled } from "../configs/layout/DefaultLayoutStyled";
import { getFeed } from "../services/growtweeter-api/feed/feed.service";

import {
  createTweet,
  deleteTweet,
} from "../services/growtweeter-api/tweet/tweet.service";

import { likeTweet } from "../services/growtweeter-api/likes/likes.service";

import {
  createReply,
  deleteReply,
} from "../services/growtweeter-api/reply/reply.service";

export function Feed() {
  const theme = useTheme();

  const [tweets, setTweets] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [showTweetBox, setShowTweetBox] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [replyTweetId, setReplyTweetId] = useState("");

  const token = localStorage.getItem("authToken");

  let currentUserId = "";

  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));
    currentUserId = payload.id;
  }

  async function loadFeed() {
    const result: any = await getFeed();

    if (result.ok) {
      const lista =
        result.tweets?.tweet ??
        result.tweets?.tweets ??
        result.tweets ??
        result.tweet ??
        result.data ??
        [];

      setTweets(Array.isArray(lista) ? lista : []);
    }
  }

  async function handleTweet() {
    if (!content.trim()) return;

    const result = await createTweet(content);

    if (!result.ok) {
      alert(result.message);
      return;
    }

    setContent("");
    setShowTweetBox(false);
    await loadFeed();
  }

  async function handleDeleteTweet(tweetId: string) {
    const result = await deleteTweet(tweetId);

    if (!result.ok) {
      alert(result.message);
      return;
    }

    await loadFeed();
  }

  async function handleLike(tweetId: string) {
    try {
      const result = await likeTweet(tweetId);

      if (!result.ok) {
        alert(result.message);
        return;
      }

      await loadFeed();
    } catch {
      alert("Não foi possível curtir.");
    }
  }

  async function handleReply(tweetId: string) {
    if (!replyContent.trim()) return;

    const result = await createReply(tweetId, replyContent);

    if (!result.ok) {
      alert(result.message);
      return;
    }

    setReplyContent("");
    setReplyTweetId("");
    await loadFeed();
  }

  async function handleDeleteReply(replyId: string) {
    const result = await deleteReply(replyId);

    if (!result.ok) {
      alert(result.message);
      return;
    }

    await loadFeed();
  }

  useEffect(() => {
    loadFeed();
  }, []);

  useEffect(() => {
    function openBox() {
      setShowTweetBox(true);
    }

    window.addEventListener("openTweetBox", openBox);

    return () => {
      window.removeEventListener("openTweetBox", openBox);
    };
  }, []);

  function getAvatar(username: string) {
    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`;
  }

  return (
    <DefaultLayoutStyled>
      <div
        style={{
          width: "100%",
          maxWidth: 620,
          background: theme.colors.gray8,
          borderLeft: `1px solid ${theme.colors.gray5}`,
          borderRight: `1px solid ${theme.colors.gray5}`,
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            padding: 20,
            borderBottom: `1px solid ${theme.colors.gray5}`,
          }}
        >
          <h1 style={{ fontSize: 34, color: theme.colors.gray1 }}>
            Página Inicial
          </h1>

          {showTweetBox && (
            <>
              <textarea
                placeholder="O que está acontecendo?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                  width: "100%",
                  height: 100,
                  marginTop: 20,
                  borderRadius: 12,
                  border: `1px solid ${theme.colors.gray5}`,
                  padding: 14,
                  resize: "none",
                  fontSize: 16,
                  background: theme.colors.gray7,
                  color: theme.colors.gray1,
                }}
              />

              <button
                onClick={handleTweet}
                style={{
                  marginTop: 10,
                  background: "#1d9bf0",
                  color: "#fff",
                  border: "none",
                  borderRadius: 30,
                  padding: "10px 22px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Publicar
              </button>
            </>
          )}
        </div>

        {tweets.map((tweet: any) => (
          <div
            key={tweet.id}
            style={{
              padding: 20,
              borderBottom: `1px solid ${theme.colors.gray5}`,
            }}
          >
            <div style={{ display: "flex", gap: 15 }}>
              <img
                src={getAvatar(tweet.user?.username)}
                alt="avatar"
                style={{
                  width: 55,
                  height: 55,
                  borderRadius: "50%",
                }}
              />

              <div style={{ width: "100%" }}>
                <strong
                  onClick={() =>
                    (window.location.href = `/profile/${tweet.user?.username}`)
                  }
                  style={{
                    cursor: "pointer",
                    color: theme.colors.gray1,
                  }}
                >
                  {tweet.user?.name}
                </strong>

                <span
                  style={{
                    marginLeft: 6,
                    color: theme.colors.gray3,
                  }}
                >
                  @{tweet.user?.username} · 3h
                </span>

                <p
                  style={{
                    marginTop: 8,
                    fontSize: 18,
                    color: theme.colors.gray1,
                  }}
                >
                  {tweet.content}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    marginTop: 12,
                    alignItems: "center",
                  }}
                >
                  <button
                    onClick={() => handleLike(tweet.id)}
                    style={{
                      border: "none",
                      background: theme.colors.gray7,
                      borderRadius: 20,
                      padding: "6px 12px",
                      cursor: "pointer",
                      color: theme.colors.gray1,
                    }}
                  >
                    💗 {tweet.like?.length ?? 0}
                  </button>

                  <button
                    onClick={() =>
                      setReplyTweetId(
                        replyTweetId === tweet.id ? "" : tweet.id
                      )
                    }
                    style={{
                      border: "none",
                      background: theme.colors.gray7,
                      borderRadius: 20,
                      padding: "6px 12px",
                      cursor: "pointer",
                      color: theme.colors.gray1,
                    }}
                  >
                    💬 {tweet.reply?.length ?? 0}
                  </button>

                  {tweet.userId === currentUserId && (
                    <button
                      onClick={() => handleDeleteTweet(tweet.id)}
                      style={{
                        border: "none",
                        background: "#ffe5e5",
                        color: "red",
                        borderRadius: "50%",
                        width: 36,
                        height: 36,
                        cursor: "pointer",
                      }}
                    >
                      🗑
                    </button>
                  )}
                </div>

                {replyTweetId === tweet.id && (
                  <div style={{ marginTop: 15 }}>
                    <textarea
                      placeholder="Escreva uma resposta..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      style={{
                        width: "100%",
                        minHeight: 80,
                        borderRadius: 12,
                        padding: 10,
                        border: `1px solid ${theme.colors.gray5}`,
                        background: theme.colors.gray7,
                        color: theme.colors.gray1,
                        resize: "none",
                      }}
                    />

                    <button
                      onClick={() => handleReply(tweet.id)}
                      style={{
                        marginTop: 8,
                        background: "#1d9bf0",
                        color: "#fff",
                        border: "none",
                        borderRadius: 20,
                        padding: "8px 18px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      Responder
                    </button>
                  </div>
                )}

                {tweet.reply?.map((reply: any) => (
                  <div
                    key={reply.id}
                    style={{
                      marginTop: 18,
                      marginLeft: 30,
                      paddingLeft: 18,
                      borderLeft: `2px solid ${theme.colors.gray5}`,
                    }}
                  >
                    <div style={{ display: "flex", gap: 12 }}>
                      <img
                        src={getAvatar(reply.reply?.user?.username)}
                        alt="avatar"
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: "50%",
                        }}
                      />

                      <div style={{ width: "100%" }}>
                        <strong
                          onClick={() =>
                            (window.location.href = `/profile/${reply.reply?.user?.username}`)
                          }
                          style={{
                            cursor: "pointer",
                            color: theme.colors.gray1,
                          }}
                        >
                          {reply.reply?.user?.name ?? "Usuário"}
                        </strong>

                        <p
                          style={{
                            color: theme.colors.gray3,
                            margin: "2px 0",
                          }}
                        >
                          @{reply.reply?.user?.username ?? "usuario"}
                        </p>

                        <p
                          style={{
                            marginTop: 6,
                            color: theme.colors.gray1,
                          }}
                        >
                          {reply.reply?.content}
                        </p>

                        <div
                          style={{
                            display: "flex",
                            gap: 10,
                            marginTop: 8,
                            alignItems: "center",
                          }}
                        >
                          <button
                            onClick={() => handleLike(reply.reply?.id)}
                            style={{
                              border: "none",
                              background: theme.colors.gray7,
                              borderRadius: 20,
                              padding: "5px 10px",
                              cursor: "pointer",
                              color: theme.colors.gray1,
                            }}
                          >
                            💗 {reply.reply?.like?.length ?? 0}
                          </button>

                          {reply.reply?.userId === currentUserId && (
                            <button
                              onClick={() => handleDeleteReply(reply.id)}
                              style={{
                                border: "none",
                                background: "#ffe5e5",
                                color: "red",
                                borderRadius: "50%",
                                width: 32,
                                height: 32,
                                cursor: "pointer",
                              }}
                            >
                              🗑
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DefaultLayoutStyled>
  );
}