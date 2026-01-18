import { Provider } from 'react-redux'
import { store } from './store'
import { GlobalStyle, Container, Header, ContentWrapper } from './styles'
import Formulario from './containers/Formulario'
import ListaDeContatos from './containers/ListaDeContatos'

function App() {
  return (
    <Provider store={store}>
      <GlobalStyle />
      <Container>
        <Header>
          <h1>📇 Minha Agenda de Contatos</h1>
          <p>Organize seus contatos de forma simples e rápida</p>
        </Header>
        <ContentWrapper>
          <Formulario />
          <ListaDeContatos />
        </ContentWrapper>
      </Container>
    </Provider>
  )
}

export default App