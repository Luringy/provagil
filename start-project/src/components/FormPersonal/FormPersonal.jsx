import React, { useState } from 'react';
import { FormContainer, FormGroup, Label, Input } from './styled';

const FormPersonal = ({ userData, onUserDataChange }) => {
  const [personalData, setPersonalData] = useState({
    cpf: userData?.cpf || '',
    birthDate: userData?.birthDate || '',
    phone: userData?.phone || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPersonalData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Pass the updated data to parent component
    if (onUserDataChange) {
      onUserDataChange({ ...userData, [name]: value });
    }
  };

  return (
    <FormContainer>
      <h2>Dados Pessoais</h2>
      <FormGroup>
        <Label htmlFor="cpf">CPF:</Label>
        <Input
          type="text"
          id="cpf"
          name="cpf"
          value={personalData.cpf}
          onChange={handleChange}
          placeholder="000.000.000-00"
        />
      </FormGroup>
      
      <FormGroup>
        <Label htmlFor="birthDate">Data de Nascimento:</Label>
        <Input
          type="date"
          id="birthDate"
          name="birthDate"
          value={personalData.birthDate}
          onChange={handleChange}
        />
      </FormGroup>
      
      <FormGroup>
        <Label htmlFor="phone">Telefone:</Label>
        <Input
          type="tel"
          id="phone"
          name="phone"
          value={personalData.phone}
          onChange={handleChange}
          placeholder="(00) 00000-0000"
        />
      </FormGroup>
    </FormContainer>
  );
};

export default FormPersonal;