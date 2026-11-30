import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo.jsx";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import { autenticarUsuario } from "../../services/authService.js";
import "./Login.css";

function Login({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const mensagemCadastro = location.state?.mensagem || "";

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [lembrar, setLembrar] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (usuario.trim() === "" || senha.trim() === "") {
      setErro("Informe usuário e senha.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter no mínimo 6 caracteres.");
      return;
    }

    try {
      setErro("");
      setCarregando(true);

      const dados = await autenticarUsuario(usuario, senha);

      if (!lembrar && dados.token) {
        sessionStorage.setItem("token", dados.token);
        localStorage.removeItem("token");
      }

      if (onLogin) {
        onLogin(dados);
      }

      navigate("/home");
    } catch (err) {
      setErro(err.message || "Não foi possível realizar o login.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login">
      <section className="login-form-area">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Faça seu login</h2>

          {mensagemCadastro && (
            <p className="sucesso" role="status">
              {mensagemCadastro}
            </p>
          )}

          <label htmlFor="usuario">Usuário:</label>
          <input
            id="usuario"
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            autoComplete="username"
            disabled={carregando}
          />

          <label htmlFor="senha">Senha:</label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="current-password"
            minLength={6}
            disabled={carregando}
          />

          <div className="login-opcoes">
            <label className="lembrar">
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
                disabled={carregando}
              />
              Lembrar de mim
            </label>
            <a href="#">Esqueci minha senha</a>
          </div>

          {erro && <p className="erro" role="alert">{erro}</p>}

          <button type="submit" className="btn-entrar" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar"}
          </button>

          <button
            type="button"
            className="btn-criar-conta"
            onClick={() => navigate("/cadastro")}
            disabled={carregando}
          >
            Criar conta
          </button>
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