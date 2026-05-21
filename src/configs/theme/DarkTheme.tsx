import { DefaultTheme, ThemeProvider } from "styled-components";

import iconLikeDefault from "../../assets/light_color/icone_curtir.svg";
import iconLikeSelected from "../../assets/light_color/icone_curtir_selecionado.svg";

import iconExploreDefault from "../../assets/light_color/icone_explorar.svg";
import iconExploreSelected from "../../assets/light_color/icone_explorar_selecionado.svg";

import iconInitialPageDefault from "../../assets/light_color/icone_pagina_inicial.svg";
import iconInitialPageSelected from "../../assets/light_color/icone_pagina_inicial_selecionado.svg";

import iconProfileDefault from "../../assets/light_color/icone_perfil.svg";
import iconProfileSelected from "../../assets/light_color/icone_perfil_selecionado.svg";

import iconReply from "../../assets/light_color/icone_responder.svg";
import arrowIcon from "../../assets/light_color/icone_seta.svg";
import iconMain from "../../assets/light_color/logo_growtweet.svg";
import closeIcon from "../../assets/light_color/X.svg";

const darkTheme: DefaultTheme = {
  colors: {
    primary: "#1D9BF0",
    secondary: "#15202B",
    btnPrimary: "#1D9BF0",

    text: "#FFFFFF",

    gray1: "#FFFFFF",
    gray2: "#E7E9EA",
    gray3: "#AAB8C2",
    gray4: "#8899A6",
    gray5: "#38444D",
    gray6: "#253341",
    gray7: "#192734",
    gray8: "#0F1720",
  },

  fonts: {
    default: "Karla, Roboto, sans-serif",
  },

  fontSizes: {
    small: "1rem",
    medium: "2rem",
    large: "3rem",
  },

  icons: {
    arrowIcon,
    closeIcon,
    main: iconMain,
    iconReply,

    iconExplore: {
      default: iconExploreDefault,
      selected: iconExploreSelected,
    },

    iconInitialPage: {
      default: iconInitialPageDefault,
      selected: iconInitialPageSelected,
    },

    iconLike: {
      default: iconLikeDefault,
      selected: iconLikeSelected,
    },

    iconProfile: {
      default: iconProfileDefault,
      selected: iconProfileSelected,
    },
  },
};

interface DarkThemeProps {
  children: React.ReactNode;
}

export function DarkTheme(props: DarkThemeProps) {
  return (
    <ThemeProvider theme={darkTheme}>
      {props.children}
    </ThemeProvider>
  );
}