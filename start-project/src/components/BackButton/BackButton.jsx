import React from 'react';
import { Button } from './styled';
const BackButton = () => {
  const handleBack = () => {
    window.history.back();
  };
  
  return (
    <Button onClick={handleBack}>
      Voltar
    </Button>
  );
};

export default BackButton;