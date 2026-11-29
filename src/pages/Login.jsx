
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import CuboSkewb from "../components/CuboSkewb.jsx";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (usuario.trim() === "" || senha.trim() === "") {
      setErro("Informe usuário e senha.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter no mínimo 6 caracteres.");
      return;
    }

    setErro("");
    onLogin();
    navigate("/home");
  }

  return (
    <main className="login">
      <section className="login-form-area">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Faça seu login</h2>
          {location.state?.mensagem && (
            <p className="login-sucesso" role="status">{location.state.mensagem}</p>
          )}

          <label htmlFor="usuario">Usuário:</label>
          <input
            id="usuario"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            autoComplete="username"
          />

          <label htmlFor="senha">Senha:</label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="current-password"
            minLength={6}
          />

          <div className="login-opcoes">
            <label className="lembrar">
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
              />
              Lembrar de mim
            </label>
            <a href="#">Esqueci minha senha</a>
          </div>

          {erro && <p className="erro" role="alert">{erro}</p>}

          <button type="submit" className="btn-entrar">
            Entrar
          </button>
          <p className="login-cadastro">
            Ainda não tem uma conta?{" "}
            <button type="button" onClick={() => navigate("/cadastro")}>
              Criar conta
            </button>
          </p>
        </form>
      </section>

      <aside className="login-destaque">
        <Logo className="logo-pequeno" />
        <CuboSkewb />
        <p>Treine hoje. Quebre seus recordes amanhã.</p>
      </aside>
    </main>
  );
}

export default Login;