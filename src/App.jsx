import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import DettagliCitta from './pages/DettagliCitta'
import Home from './pages/Home'
import { Routes, Route } from 'react-router'
import NotFound from './pages/NotFound'
import { Container } from 'react-bootstrap'

function App() {

  return (
    <div className='d-flex flex-column min-vh-100'>
      <Header />
      <Container fluid as="main" className='flex-grow-1'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/meteo/:nomeCitta' element={<DettagliCitta />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Container>
      <Footer />
    </div>
  )
}

export default App
