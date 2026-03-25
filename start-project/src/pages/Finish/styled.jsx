import styled from "styled-components";

export const Container = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  font-family: Arial, sans-serif;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 30px;
  color: #28a745;
`;

export const Info = styled.div`
  background-color: #ffffff;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 400px;
  margin-bottom: 30px;

  h3 {
    margin-top: 0;
    color: #333;
    text-align: center;
  }

  p {
    margin: 10px 0;
    color: #555;
  }
`;

export const Button = styled.button`
  padding: 12px 24px;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;