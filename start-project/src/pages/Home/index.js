import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Title, Input, Button } from './styled.jsx'
import { UserContext } from '../../contexts/UserContext';

function Home() {
  const { user, setUser } = useContext(UserContext)
  const navigate = useNavigate()
  const [name, setName] = useState(user?.name || '')

  function onChangeName(event) {
    setName(event.target.value)
  }

  function handleNext() {
    if (name.trim()) {
      setUser({ ...user, name })
      navigate('/Personal')
    } else {
      alert('Por favor, digite seu nome para continuar.')
    }
  }

    return (
        <Container>
            <Title>Bem Vindo ao Cadastro</Title>
            <Input
              type="text"
              placeholder="Digite seu nome"
              value={name}
              onChange={onChangeName}
            />
            <Button onClick={handleNext} disabled={!name.trim()}>
              Iniciar Cadastro
            </Button>
        </Container>
    )
}

export default Home