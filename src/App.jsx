import { useState } from 'react'
import './App.css'
import Topo from './Componentes/Topo'
import Le from './Componentes/Le'
import Conteudo from './Componentes/Conteudo'
import Branco from './Componentes/Branco'
import Camera from './Componentes/Camera'
import Footer from './Componentes/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main className='Principal'>
        <Topo />
        <Le />
        <Conteudo />
        <Branco />
        <Camera />
        <Footer />
      </main>
    </>
  )
}

export default App
