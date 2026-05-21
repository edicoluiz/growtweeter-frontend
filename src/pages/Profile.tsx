import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { DefaultLayoutStyled } from "../configs/layout/DefaultLayoutStyled";
import { getUsers } from "../services/growtweeter-api/users/user.service";
import { getFeed } from "../services/growtweeter-api/feed/feed.service";

import {
  followUser,
  unfollowUser,
  getFollowing,
} from "../services/growtweeter-api/followers/followers.service";

export function Profile() {
  const [tweets, setTweets] = useState<any[]>([]);
  const [profileUser, setProfileUser] = useState<any>(null);
  const [isFollowing, setIsFollowing] = useState(false);

  const navigate = useNavigate();
  const params = useParams();

  const token = localStorage.getItem("authToken");

  let loggedName = "Usuário";
  let loggedUsername = "usuario";

  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));
    loggedName = payload.name;
    loggedUsername = payload.username;
  }

  const usernameFromUrl = params.username;
  const usernameToShow = usernameFromUrl ?? loggedUsername;

  async function loadProfile() {
    const usersResult: any = await getUsers();

    const users =
      usersResult.users ??
      usersResult.data ??
      usersResult.user ??
      [];

    const userFound = Array.isArray(users)
      ? users.find((user: any) => user.username === usernameToShow)
      : null;

    if (!userFound) {
      setTweets([]);
      return;
    }

    setProfileUser(userFound);

    const feedResult: any = await getFeed();

    const feedTweets =
      feedResult.tweets?.tweet ??
      feedResult.tweets?.tweets ??
      feedResult.tweets ??
      feedResult.tweet ??
      feedResult.data ??
      [];

    const userTweets = Array.isArray(feedTweets)
      ? feedTweets.filter((tweet: any) => tweet.userId === userFound.id)
      : [];

    setTweets(userTweets);

    const followingResult: any = await getFollowing();

    const followingList =
      followingResult.following ??
      followingResult.data ??
      [];

    const alreadyFollowing = Array.isArray(followingList)
      ? followingList.some((item: any) => item.user?.id === userFound.id)
      : false;

    setIsFollowing(alreadyFollowing);
  }

  useEffect(() => {
    loadProfile();
  }, [usernameFromUrl]);

  const name = profileUser?.name ?? loggedName;
  const username = profileUser?.username ?? usernameToShow;
  const avatarUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`;
  const isMyProfile = username === loggedUsername;

  async function handleFollow() {
    if (!profileUser?.id) return;

    try {
      if (isFollowing) {
        const result = await unfollowUser(profileUser.id);

        if (!result.ok) {
          alert(result.message);
          return;
        }

        setIsFollowing(false);
      } else {
        const result = await followUser(profileUser.id);

        if (!result.ok) {
          alert(result.message);
          return;
        }

        setIsFollowing(true);
      }

      await loadProfile();
    } catch {
      alert("Erro ao seguir usuário");
    }
  }

  return (
    <DefaultLayoutStyled>
      <div
        style={{
          width: "100%",
          maxWidth: 620,
          margin: "0 auto",
          background: "#fff",
          minHeight: "100vh",
          borderLeft: "1px solid #ddd",
          borderRight: "1px solid #ddd",
        }}
      >
        <div
          style={{
            padding: "14px 18px",
            borderBottom: "1px solid #ddd",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{
              border: "none",
              background: "transparent",
              fontSize: 24,
              cursor: "pointer",
            }}
          >
            ←
          </button>

          <div>
            <h2 style={{ margin: 0 }}>Perfil de @{username}</h2>
            <p style={{ margin: 0, color: "#555" }}>
              {tweets.length} tweets
            </p>
          </div>
        </div>

        <div style={{ height: 180, background: "#1d9bf0" }} />

        <div style={{ padding: "0 18px 18px" }}>
          <img
            src={avatarUrl}
            alt="Avatar"
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              border: "5px solid white",
              marginTop: -60,
              objectFit: "cover",
              background: "#fff",
            }}
          />

          <h2 style={{ margin: "10px 0 0" }}>{name}</h2>
          <p style={{ margin: "2px 0 10px", color: "#555" }}>
            @{username}
          </p>

          {!isMyProfile && (
            <button
              onClick={handleFollow}
              style={{
                background: isFollowing ? "#aaa" : "#1d9bf0",
                color: "#fff",
                border: "none",
                borderRadius: 20,
                padding: "8px 28px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {isFollowing ? "Unfollow" : "Follow"}
            </button>
          )}
        </div>

        <div style={{ borderTop: "1px solid #ddd" }}>
          {tweets.map((tweet: any) => (
            <div
              key={tweet.id}
              style={{
                display: "flex",
                gap: 12,
                padding: "16px 18px",
                borderBottom: "1px solid #ddd",
              }}
            >
              <img
                src={avatarUrl}
                alt="Avatar"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                }}
              />

              <div>
                <strong>{name}</strong>

                <span style={{ color: "#555", marginLeft: 6 }}>
                  @{username} · 3h
                </span>

                <p style={{ margin: "8px 0" }}>{tweet.content}</p>

                <span style={{ color: "#555" }}>
                  💬 {tweet.reply?.length ?? 0} &nbsp; ❤️{" "}
                  {tweet.like?.length ?? 0}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DefaultLayoutStyled>
  );
}