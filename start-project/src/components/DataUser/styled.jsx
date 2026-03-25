import styled from 'styled-components';

export const DataContainer = styled.div`
  max-width: 800px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

export const SectionTitle = styled.h2`
  color: #333;
  border-bottom: 2px solid #007bff;
  padding-bottom: 5px;
  margin-top: 30px;
  font-size: 1.5rem;
`;

export const DataList = styled.div`
  margin: 15px 0;
  padding-left: 20px;
`;

export const DataItem = styled.p`
  margin: 8px 0;
  font-size: 16px;
  line-height: 1.5;
  
  strong {
    color: #333;
  }
`;