import styled from "styled-components";

export const CardAffairStyled = styled.div`
  width: 100%;
  min-width: 320px;

  background: ${({ theme }) => theme.colors.gray8};

  border-radius: 18px;

  padding: 24px;

  margin-top: 20px;

  border: 1px solid ${({ theme }) => theme.colors.gray5};

  transition: all 0.3s ease;

  .titleAffair {
    font-size: 28px;
    margin-bottom: 22px;
    font-weight: bold;

    color: ${({ theme }) => theme.colors.gray1};
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    margin-bottom: 24px;
  }

  li p {
    font-size: 15px;

    color: ${({ theme }) => theme.colors.gray3};

    margin-bottom: 5px;
  }

  li h1 {
    font-size: 22px;
    font-weight: bold;
    line-height: 28px;

    color: ${({ theme }) => theme.colors.gray1};
  }

  div {
    margin-top: 10px;
  }

  a {
    color: ${({ theme }) => theme.colors.primary};

    font-size: 17px;
    font-weight: bold;
  }
`;