import { Fragment, useEffect, useState } from "react";
import { CardAffairStyled } from "../CardAffairStyled";

import { getUsers } from "../../services/growtweeter-api/users/user.service";

export function CardCurrentAffairsStyled() {
  const [users, setUsers] = useState<any[]>([]);

  const token = localStorage.getItem("authToken");

  let loggedUserId = "";

  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));
    loggedUserId = payload.id;
  }

  async function loadUsers() {
    const result: any = await getUsers();

    if (result.ok) {
      const lista =
        result.users ??
        result.user ??
        result.data ??
        [];

      const filteredUsers = Array.isArray(lista)
        ? lista.filter(
            (user: any) => user.id !== loggedUserId
          )
        : [];

      setUsers(filteredUsers);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function getAvatar(username: string) {
    return `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`;
  }

  return (
    <Fragment>
      <CardAffairStyled>
        <h1 className="titleAffair">
          O que está acontecendo?
        </h1>

        <ul>
          <li>
            <p>Esportes - Há 45 min</p>
            <h1>Assunto sobre esportes</h1>
          </li>

          <li>
            <p>Assunto do Momento em Brasil</p>
            <h1>Assunto do Momento</h1>
          </li>

          <li>
            <p>Música - Assunto do Momento</p>
            <h1>Assunto sobre Música</h1>
          </li>

          <li>
            <p>Cinema - Assunto do Momento</p>
            <h1>
              Assunto sobre Filmes e Cinema
            </h1>
          </li>
        </ul>

        <div
          style={{
            marginTop: 25,
            borderTop: "1px solid #ddd",
            paddingTop: 20,
          }}
        >
          <h1
            style={{
              fontSize: 24,
              marginBottom: 18,
            }}
          >
            Pessoas pesquisadas
          </h1>

          {users.map((user: any) => (
            <div
              key={user.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 18,
              }}
            >
              <div
                onClick={() =>
                  (window.location.href = `/profile/${user.username}`)
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  cursor: "pointer",
                }}
              >
                <img
                  src={getAvatar(user.username)}
                  alt="avatar"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                  }}
                />

                <div>
                  <strong
                    style={{
                      fontSize: 16,
                    }}
                  >
                    {user.name}
                  </strong>

                  <p
                    style={{
                      margin: 0,
                      color: "#666",
                      fontSize: 14,
                    }}
                  >
                    @{user.username}
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  (window.location.href = `/profile/${user.username}`)
                }
                style={{
                  background: "#1d9bf0",
                  color: "#fff",
                  border: "none",
                  borderRadius: 20,
                  padding: "8px 14px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: 13,
                }}
              >
                Ver perfil
              </button>
            </div>
          ))}
        </div>

        <div>
          <a href="#">Mostrar Mais</a>
        </div>
      </CardAffairStyled>
    </Fragment>
  );
}