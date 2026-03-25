import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Title, Info, Button } from './styled';
import { UserContext } from '../../contexts/UserContext';

const Finish = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  function handleRestart() {
    navigate('/');
  }

  return (
    <Container>
      <Title>Cadastro Concluído!</Title>

      <Info>
        <h3>Seus Dados</h3>
        <p><strong>Nome:</strong> {user?.nome || user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Telefone:</strong> {user?.telefone}</p>
        <p><strong>Rua:</strong> {user?.rua}</p>
        <p><strong>Número:</strong> {user?.numero}</p>
        <p><strong>CEP:</strong> {user?.cep}</p>
        <p><strong>Estado:</strong> {user?.estado}</p>
      </Info>

      <Button onClick={handleRestart}>
        Fazer Novo Cadastro
      </Button>
    </Container>
  );
};

export default Finish;