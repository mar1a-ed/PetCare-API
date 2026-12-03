import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/public/Home'
import { Cadastro } from './components/layout/Cadastro'
import Servicos from './pages/public/Servicos'
import Agendar from './pages/public/Agendar'
import Sobre from './pages/public/Sobre'
import Contato from './pages/public/Contato'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cadastro' element={<Cadastro />} />
        <Route path='/servicos' element={<Servicos />} />
        <Route path='/agendar' element={<Agendar />} />
        <Route path='/sobre' element={<Sobre />} />
        <Route path='/contato' element={<Contato />} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
