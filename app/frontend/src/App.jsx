import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/public/Home'
import Cadastro from './components/layout/Cadastro'
import Login from './components/layout/Login'
import RotaAuth from './components/layout/RotasAuth'
import PainelCliente from './pages/client/PainelCliente'
import PainelAdmin from './pages/admin/PainelAdmin'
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
        <Route path='/login' element={<Login />} />
        <Route path='/servicos' element={<Servicos />} />
        <Route path='/agendar' element={<Agendar />} />
        <Route path='/sobre' element={<Sobre />} />
        <Route path='/contato' element={<Contato />} />
        <Route path='/cliente' element={<RotaAuth role='Cliente'><PainelCliente /></RotaAuth>} />
        <Route path='/admin' element={<RotaAuth role='Admin'><PainelAdmin /></RotaAuth>} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
