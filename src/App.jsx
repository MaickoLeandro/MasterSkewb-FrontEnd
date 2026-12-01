import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login.jsx";
import Cadastro from "./pages/cadastro/Cadastro.jsx";
import Home from "./pages/Home/Home.jsx";
import Aprender from "./pages/Aprender/Aprender.jsx";
import Praticar from "./pages/Praticar/Praticar.jsx";
import Tutorial from "./pages/tutorial/Tutorial.jsx";
import RegistrarCaso from "./pages/RegistrarCaso/RegistrarCaso.jsx";
import { eAdmin } from "./services/authService.js";
import Sobre from "./pages/Sobre/Sobre.jsx";

function estaAutenticado() {
  return Boolean(
    localStorage.getItem("token") || sessionStorage.getItem("token")
  );
}

function RotaPrivada({ children }) {
  if (!estaAutenticado()) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function RotaAdmin({ children }) {
  if (!estaAutenticado()) {
    return <Navigate to="/" replace />;
  }
  if (!eAdmin()) {
    return <Navigate to="/aprender" replace />;
  }
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route
        path="/home"
        element={
          <RotaPrivada>
            <Home />
          </RotaPrivada>
        }
      />
      <Route
        path="/aprender"
        element={
          <RotaPrivada>
            <Aprender />
          </RotaPrivada>
        }
      />
      <Route
        path="/praticar"
        element={
          <RotaPrivada>
            <Praticar />
          </RotaPrivada>
        }
      />
      <Route
        path="/tutorial"
        element={
          <RotaPrivada>
            <Tutorial />
          </RotaPrivada>
        }
      />
      <Route
        path="/registrar-caso"
        element={
          <RotaAdmin>
            <RegistrarCaso />
          </RotaAdmin>
        }
      />
      <Route
        path="*"
        element={<Navigate to={estaAutenticado() ? "/home" : "/"} replace />}
      />

      <Route path="/sobre" element={<Sobre />} />
    </Routes>
  );
}

export default App;