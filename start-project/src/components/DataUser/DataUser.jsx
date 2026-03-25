import React from 'react';
import { DataContainer, SectionTitle, DataList, DataItem } from './styled';

const DataUser = ({ userData }) => {
  if (!userData) {
    return (
      <DataContainer>
        <p>Nenhum dado cadastrado ainda.</p>
      </DataContainer>
    );
  }

  return (
    <DataContainer>
      <h1>Informações do Usuário</h1>
      
      <SectionTitle>Dados Pessoais</SectionTitle>
      <DataList>
        {userData.cpf && <DataItem><strong>CPF:</strong> {userData.cpf}</DataItem>}
        {userData.birthDate && <DataItem><strong>Data de Nascimento:</strong> {new Date(userData.birthDate).toLocaleDateString('pt-BR')}</DataItem>}
        {userData.phone && <DataItem><strong>Telefone:</strong> {userData.phone}</DataItem>}
      </DataList>
      
      <SectionTitle>Dados Residenciais</SectionTitle>
      <DataList>
        {userData.street && <DataItem><strong>Logradouro:</strong> {userData.street}</DataItem>}
        {userData.number && <DataItem><strong>Número:</strong> {userData.number}</DataItem>}
        {userData.state && <DataItem><strong>Estado:</strong> {userData.state}</DataItem>}
        {userData.cep && <DataItem><strong>CEP:</strong> {userData.cep}</DataItem>}
      </DataList>
    </DataContainer>
  );
};

export default DataUser;