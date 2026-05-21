import styled from "styled-components";

export const ListMenuStyled = styled.div`
  ul {
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: 12px;

    margin-bottom: 22px;

    font-size: 18px;
    font-weight: 500;
  }

  li img {
    width: 22px;
    height: 22px;
  }

  li a {
    font-size: 18px;
  }

  button {
    width: 100%;

    margin-top: 20px;
    padding: 14px;

    border: none;
    border-radius: 30px;

    background: #1d9bf0;
    color: white;

    font-size: 17px;
    font-weight: bold;

    cursor: pointer;

    transition: 0.2s;
  }

  button:hover {
    opacity: 0.9;
  }
`;