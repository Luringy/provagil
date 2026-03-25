import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Left, Right, Input, Button, Info, Title } from './styled';
import { UserContext } from '../../contexts/UserContext';

const Personal = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: user?.name || '',
    email: '',
    telefone: '',
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleNext() {
    if (form.nome.trim() && form.email.trim() && form.telefone.trim()) {
      setUser({ ...user, ...form });
      navigate('/Address');
    } else {
      alert('Por favor, preencha todos os campos para continuar.');
    }
  }

  const isFormValid = form.nome.trim() && form.email.trim() && form.telefone.trim();

  return (
    <Container>
      <Left>
        <Title>Dados Pessoais</Title>

        <Input
          type="text"
          name="nome"
          placeholder="Nome completo"
          value={form.nome}
          onChange={handleChange}
        />

        <Input
          type="email"
          name="email"
          placeholder="E-mail"
          value={form.email}
          onChange={handleChange}
        />

        <Input
          type="tel"
          name="telefone"
          placeholder="Telefone"
          value={form.telefone}
          onChange={handleChange}
        />

        <Button onClick={handleNext} disabled={!isFormValid}>
          Próximo
        </Button>
        
      </Left>

      <Right>
        <Info>
          <h3>Informações</h3>
          <p>Preencha seus dados pessoais para continuar o cadastro.</p>
          <p>Todos os campos são obrigatórios.</p>
        </Info>
      </Right>
    </Container>
  );
};

export default Personal;
