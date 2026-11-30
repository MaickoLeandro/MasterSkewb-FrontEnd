import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/Logo.jsx";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import { fazerCadastro } from "../../services/authService.js";
import "./Cadastro.css";

function Cadastro() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    if (senha !== confirmacao) {
      setErro("As senhas não coincidem.");
      return;
    }

    setCarregando(true);
    try {
      await fazerCadastro(nome.trim(), email.trim(), senha);
      navigate("/", {
        state: { mensagem: "Conta criada! Entre com seu e-mail e senha." },
      });
    } catch (error) {
      setErro(error.message || "Não foi possível criar sua conta.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="cadastro">
      <section className="cadastro-form-area">
        <form className="cadastro-form" onSubmit={handleSubmit}>
          <p className="cadastro-eyebrow">Junte-se à comunidade</p>
          <h1>Crie sua conta</h1>
          <p className="cadastro-intro">
            Salve seus casos e acompanhe sua evolução no Skewb.
          </p>

          <label htmlFor="cadastro-nome">Nome</label>
          <input
            id="cadastro-nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            autoComplete="name"
            placeholder="Seu nome"
            maxLength={100}
            required
          />

          <label htmlFor="cadastro-email">E-mail</label>
          <input
            id="cadastro-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="voce@exemplo.com"
            required
          />

          <label htmlFor="cadastro-senha">Senha</label>
          <input
            id="cadastro-senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            placeholder="Pelo menos 6 caracteres"
            required
          />

          <label htmlFor="cadastro-confirmacao">Confirmar senha</label>
          <input
            id="cadastro-confirmacao"
            type="password"
            value={confirmacao}
            onChange={(e) => setConfirmacao(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            placeholder="Digite a senha novamente"
            required
          />

          {erro && <p className="cadastro-erro" role="alert">{erro}</p>}

          <button className="cadastro-submit" type="submit" disabled={carregando}>
            {carregando ? "Criando conta..." : "Criar conta"}
          </button>

          <p className="cadastro-login">
            Já tem uma conta? <Link to="/">Entrar</Link>
          </p>
        </form>
      </section>

      <aside className="cadastro-destaque">
        <Logo className="logo-pequeno" />
        <CuboSkewb />
        <p>Seu próximo recorde começa com um movimento.</p>
      </aside>
    </main>
  );
}

export default Cadastro;
