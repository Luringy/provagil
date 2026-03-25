import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  height: 100vh;
  font-family: "Arial, sans-serif";
`;

export const Left = styled.div`
  width: 50%;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;

export const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 10px;
  color: #333;
`;

export const Input = styled.input`
  padding: 10px;
  width: 250px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

export const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background-color: #28a745;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: #1e7e34;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

export const Right = styled.div`
  width: 50%;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;

export const Info = styled.div`
  background-color: #f0f0f0;
  padding: 20px;
  border-radius: 10px;
  width: 300px;
`;