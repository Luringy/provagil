import React, { useState } from 'react';
import { FormContainer, FormGroup, Label, Input } from './styled';

const FormAddress = ({ userData, onUserDataChange }) => {
  const [addressData, setAddressData] = useState({
    street: userData?.street || '',
    number: userData?.number || '',
    state: userData?.state || '',
    cep: userData?.cep || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddressData(prev => ({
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
      <h2>Dados Residenciais</h2>
      <FormGroup>
        <Label htmlFor="street">Logradouro:</Label>
        <Input
          type="text"
          id="street"
          name="street"
          value={addressData.street}
          onChange={handleChange}
          placeholder="Nome da rua"
        />
      </FormGroup>
      
      <FormGroup>
        <Label htmlFor="number">Número:</Label>
        <Input
          type="text"
          id="number"
          name="number"
          value={addressData.number}
          onChange={handleChange}
          placeholder="Número do endereço"
        />
      </FormGroup>
      
      <FormGroup>
        <Label htmlFor="state">Estado:</Label>
        <Input
          type="text"
          id="state"
          name="state"
          value={addressData.state}
          onChange={handleChange}
          placeholder="Sigla do estado (ex: SP)"
        />
      </FormGroup>
      
      <FormGroup>
        <Label htmlFor="cep">CEP:</Label>
        <Input
          type="text"
          id="cep"
          name="cep"
          value={addressData.cep}
          onChange={handleChange}
          placeholder="00000-000"
        />
      </FormGroup>
    </FormContainer>
  );
};

export default FormAddress;