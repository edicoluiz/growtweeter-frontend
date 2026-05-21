import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
    *,
    html,
    body {
        margin: 0;
        padding: 0;
        box-sizing: border-box;

        font-family: ${(props) => props.theme.fonts.default};
        color: ${(props) => props.theme.colors.gray1};
    }

    html,
    body,
    #root {
        width: 100%;
        min-height: 100vh;
    }

    body {
        overflow-y: auto;

        background: ${(props) => props.theme.colors.secondary};

        transition: all 0.3s ease;
    }

    #root {
        background: ${(props) => props.theme.colors.secondary};

        transition: all 0.3s ease;
    }

    a,
    a:hover,
    a:focus,
    a:active {
        text-decoration: none;
        color: inherit;
    }

    a:hover {
        cursor: pointer;
        color: ${(props) => props.theme.colors.primary};
    }

    button {
        transition: all 0.3s ease;
    }

    div,
    section,
    article,
    aside,
    main,
    nav {
        transition: all 0.3s ease;
    }
`;