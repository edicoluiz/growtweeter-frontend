import { Fragment } from "react/jsx-runtime";
import growTweet from "../../assets/light_color/logo_growtweet.svg";
import iconePaginaInicial from "../../assets/light_color/icone_pagina_inicial.svg";
import { ListMenuStyled } from "../ListMenuStyled";
import iconeExplorar from "../../assets/light_color/icone_explorar.svg";
import iconePerfil from "../../assets/light_color/icone_perfil.svg";
import { NavStyled } from "../NavStyled";
import { NavProfileStyled } from "../NavProfileStyled";
//import imageProfile from "../../assets/default_profile.png";

export function SideBarMenu() {
  const token = localStorage.getItem("authToken");

  let name = "Usuário";
  let username = "usuario";

  if (token) {
    const payload = JSON.parse(atob(token.split(".")[1]));

    name = payload.name;
    username = payload.username;
  }

  return (
    <Fragment>
      <div>
        <img
          src={growTweet}
          alt="Logo Growtweet"
          style={{
            width: 120,
            marginBottom: 25,
          }}
        />
      </div>

      <NavStyled>
        <ListMenuStyled>
          <ul>
            <li>
              <img
                src={iconePaginaInicial}
                alt="Logo Home"
              />

              <a href="/feed">
                Página Inicial
              </a>
            </li>

            <li>
              <img
                src={iconeExplorar}
                alt="Exploration icon - Hastag"
              />

              <a href="/explore">
                Explore
              </a>
            </li>

            <li>
              <img
                src={iconePerfil}
                alt="Icon Profile"
              />

              <a href="/profile">
                Perfil
              </a>
            </li>
          </ul>

          <button
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent(
                  "openTweetBox"
                )
              );
            }}
          >
            Tweetar
          </button>
        </ListMenuStyled>

        <NavProfileStyled
          style={{
            marginTop: 400,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <img
  src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`}
  alt="Image Profile"
  style={{
    width: 55,
    height: 55,
    borderRadius: "50%",
  }}
/>

          <div>
            <h1
              style={{
                fontSize: 20,
                margin: 0,
              }}
            >
              {name}
            </h1>

            <p
              style={{
                fontSize: 16,
                color: "#444",
                margin: 0,
              }}
            >
              @{username}
            </p>
          </div>
        </NavProfileStyled>

        <div
          style={{
            marginTop: 18,
          }}
        >
          <a
  href="/"
  onClick={() => {
    localStorage.removeItem("authToken");
  }}
  style={{
    fontSize: 16,
    color: "#444",
  }}
>
  Sair
</a>
        </div>
      </NavStyled>
    </Fragment>
  );
}