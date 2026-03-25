import React from 'react';
import { HeaderContainer, Title, UserName } from './styled';
const Header = ({ title, userName }) => {
  return (
    <HeaderContainer>
      <Title>{title}</Title>
      {userName && <UserName>Usuário: {userName}</UserName>}
    </HeaderContainer>
  );
};

export default Header;