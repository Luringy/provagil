import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Left, Right, Input, Select, Button, Info, Title } from "./styled";
import { UserContext } from "../../contexts/UserContext";

export default function Address() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    rua: "",
    numero: "",
    cep: "",
    estado: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleNext() {
    if (form.rua.trim() && form.numero.trim() && form.cep.trim() && form.estado) {
      console.log("Endereço:", form);
      navigate('/Finish');
    } else {
      alert('Por favor, preencha todos os campos para continuar.');
    }
  }

  const isFormValid = form.rua.trim() && form.numero.trim() && form.cep.trim() && form.estado;

  return (
    <Container>
      {/* Lado esquerdo */}
      <Left>
        <Title>Endereço</Title>

        <Input
          type="text"
          name="rua"
          placeholder="Nome da rua"
          value={form.rua}
          onChange={handleChange}
        />

        <Input
          type="text"
          name="numero"
          placeholder="Número da casa"
          value={form.numero}
          onChange={handleChange}
        />

        <Input
          type="text"
          name="cep"
          placeholder="CEP"
          value={form.cep}
          onChange={handleChange}
        />

        <Select
          name="estado"
          value={form.estado}
          onChange={handleChange}
        >
          <option value="">Selecione o estado</option>
          <option value="PR">Paraná</option>
          <option value="SP">São Paulo</option>
          <option value="RJ">Rio de Janeiro</option>
          <option value="RS">Rio Grande do Sul</option>
        </Select>

        <Button onClick={handleNext} disabled={!isFormValid}>
          Finalizar Cadastro
        </Button>
      </Left>

      {/* Lado direito */}
      <Right>
        <Title>Dados Pessoais</Title>

        {user ? (
          <Info>
            <p><strong>Nome:</strong> {user.nome || user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Telefone:</strong> {user.telefone}</p>
          </Info>
        ) : (
          <p>Nenhum dado pessoal disponível.</p>
        )}
      </Right>
    </Container>
  );
}