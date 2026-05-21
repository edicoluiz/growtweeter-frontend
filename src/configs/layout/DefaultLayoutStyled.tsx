import { Fragment } from "react/jsx-runtime";

import { ContainerSideBarStyled } from "../../components/ContainerSidebarStyled";
import { ContainerMainStyled } from "../../components/ContainerMainStyled";
import { SideBarMenu } from "../../components/Functional/SideBarMenu";
import { CardCurrentAffairsStyled } from "../../components/Functional/CardCurrentAffairsStyled";

interface DefaultLayoutStyledProps {
  children?: React.ReactNode;
}

export function DefaultLayoutStyled(props: DefaultLayoutStyledProps) {
  return (
    <Fragment>
      <ContainerMainStyled>
        <ContainerSideBarStyled width="13%">
          <SideBarMenu />
        </ContainerSideBarStyled>

        <ContainerSideBarStyled width="35%">
          {props.children}
        </ContainerSideBarStyled>

        <ContainerSideBarStyled width="20%">
          <CardCurrentAffairsStyled />
        </ContainerSideBarStyled>
      </ContainerMainStyled>
    </Fragment>
  );
}