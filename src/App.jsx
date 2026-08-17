import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Sobre from "./pages/Sobre"
import Portfolio from "./pages/Portfolio"
import Projeto from "./pages/Projeto"

function App() {
  return (
    <BrowserRouter basename="/atividade-react">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:id" element={<Projeto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App