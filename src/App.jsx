import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Praticar from "./pages/Praticar.jsx";
import Aprender from "./pages/Aprender.jsx";
import RegistrarCaso from "./pages/RegistrarCaso.jsx";
import Cadastro from "./pages/Cadastro.jsx";

function App() {
  const [logado, setLogado] = useState(false);

  const protegida = (pagina) => (logado ? pagina : <Navigate to="/" replace />);

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={() => setLogado(true)} />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/home" element={protegida(<Home />)} />
      <Route path="/praticar" element={protegida(<Praticar />)} />
      <Route path="/aprender" element={protegida(<Aprender />)} />
      <Route path="/registrar" element={protegida(<RegistrarCaso />)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
