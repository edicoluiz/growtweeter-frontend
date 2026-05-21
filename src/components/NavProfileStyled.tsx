import styled from "styled-components";

export const NavProfileStyled = styled.div`
  display: flex;
  align-items: center;

  gap: 12px;

  margin-top: 30px;
  padding: 12px 8px;

  border-radius: 12px;

  transition: 0.2s;

  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  img {
    width: 48px;
    height: 48px;

    border-radius: 50%;
    object-fit: cover;
  }

  h1 {
    font-size: 16px;
    font-weight: bold;

    margin: 0;
  }

  p {
    font-size: 14px;
    color: #444;

    margin: 0;
  }
`;