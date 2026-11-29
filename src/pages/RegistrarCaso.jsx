import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CuboSkewb from "../components/CuboSkewb.jsx";
import MiniCubo from "../components/MiniCubo.jsx";
import { isValidStateId } from "../components/utils/stateRank.jsx";
import "./RegistrarCaso.css";

const STORAGE_KEY = "masterskewb-casos";
const METODOS = ["NS", "EG2"];
const CATEGORIAS = ["Pi", "Peanut", "LC"];

function carregarCasos() {
  try {
    const salvos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const validos =
      Array.isArray(salvos) &&
      salvos.every(
        (caso) =>
          caso &&
          isValidStateId(caso.id) &&
          typeof caso.nome === "string" &&
          caso.nome.trim() &&
          METODOS.includes(caso.metodo) &&
          CATEGORIAS.includes(caso.categoria),
      );

    if (!validos) throw new Error("Formato de casos inválido.");
    return { casos: salvos, erro: "" };
  } catch {
    return {
      casos: [],
      erro: "Não foi possível carregar os casos salvos neste navegador.",
    };
  }
}

function RegistrarCaso() {
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [metodo, setMetodo] = useState("NS");
  const [categoria, setCategoria] = useState("Pi");
  const [armazenamento, setArmazenamento] = useState(carregarCasos);
  const [mensagem, setMensagem] = useState("");
  const { casos, erro: erroArmazenamento } = armazenamento;
  const idValido = isValidStateId(id.trim());

  function registrar(e) {
    e.preventDefault();
    if (!idValido || !nome.trim()) return;

    const novoCaso = {
      id: id.trim(),
      nome: nome.trim(),
      metodo,
      categoria,
    };
    const atualizados = [novoCaso, ...casos];

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(atualizados));
      setArmazenamento({ casos: atualizados, erro: "" });
      setMensagem("Caso registrado com sucesso.");
      setId("");
      setNome("");
    } catch {
      setMensagem("Não foi possível salvar o caso neste navegador.");
    }
  }

  return (
    <div className="registrar-caso">
      <aside className="registrar-lateral">
        <div className="registrar-marca">
          <CuboSkewb />
          <span>MasterSkewb</span>
        </div>
        <button className="registrar-voltar" onClick={() => navigate("/home")}>
          Voltar
        </button>
      </aside>

      <main className="registrar-conteudo">
        <header className="registrar-cabecalho">
          <p>MasterSkewb / Casos</p>
          <h1>Registrar caso</h1>
          <span>Registre e mantenha seus casos salvos neste navegador.</span>
        </header>

        <form className="registrar-formulario" onSubmit={registrar}>
          <section className="registrar-campos">
            <label className="registrar-campo" htmlFor="caso-id">
              ID do caso
              <input
                id="caso-id"
                type="text"
                inputMode="numeric"
                pattern="[0-9]+"
                autoComplete="off"
                placeholder="Ex.: 12345"
                value={id}
                onChange={(e) => {
                  setId(e.target.value);
                  setMensagem("");
                }}
                required
              />
              {id && !idValido && (
                <span className="registrar-ajuda erro-id">
                  Informe um ID numérico válido para o estado do Skewb.
                </span>
              )}
            </label>

            <label className="registrar-campo" htmlFor="caso-nome">
              Nome do caso
              <input
                id="caso-nome"
                type="text"
                placeholder="Ex.: Pi + U"
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  setMensagem("");
                }}
                maxLength={60}
                required
              />
            </label>

            <fieldset className="registrar-opcoes">
              <legend>Método</legend>
              <div className="registrar-selecoes">
                {METODOS.map((opcao) => (
                  <label
                    className={`registrar-opcao ${metodo === opcao ? "selecionada" : ""}`}
                    key={opcao}
                  >
                    <input
                      type="radio"
                      name="metodo"
                      value={opcao}
                      checked={metodo === opcao}
                      onChange={() => setMetodo(opcao)}
                    />
                    <span>{opcao}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="registrar-opcoes">
              <legend>Categoria</legend>
              <div className="registrar-selecoes">
                {CATEGORIAS.map((opcao) => (
                  <label
                    className={`registrar-opcao ${categoria === opcao ? "selecionada" : ""}`}
                    key={opcao}
                  >
                    <input
                      type="radio"
                      name="categoria"
                      value={opcao}
                      checked={categoria === opcao}
                      onChange={() => setCategoria(opcao)}
                    />
                    <span>{opcao}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              className="registrar-salvar"
              type="submit"
              disabled={!idValido}
            >
              Registrar caso
            </button>
            {mensagem && (
              <p className="registrar-mensagem" role="status">
                {mensagem}
              </p>
            )}
          </section>

          <aside className="registrar-previa">
            <div className="registrar-previa-topo">
              <h2>Prévia do caso</h2>
              <span>{idValido ? `ID ${id}` : "Aguardando ID"}</span>
            </div>
            <div className="registrar-cubo">
              {idValido ? (
                <MiniCubo id={id.trim()} />
              ) : (
                <div className="registrar-placeholder" aria-hidden="true">
                  <CuboSkewb />
                </div>
              )}
            </div>
            <p>{nome.trim() || "O nome do caso aparecerá aqui"}</p>
            <div className="registrar-tags">
              <span>{metodo}</span>
              <span>{categoria}</span>
            </div>
          </aside>
        </form>

        <section className="registrar-lista">
          <div className="registrar-lista-titulo">
            <h2>Casos registrados</h2>
            <span>{casos.length}</span>
          </div>
          {erroArmazenamento ? (
            <p className="registrar-vazio" role="alert">
              {erroArmazenamento}
            </p>
          ) : casos.length === 0 ? (
            <p className="registrar-vazio">
              Seus casos registrados aparecerão aqui.
            </p>
          ) : (
            <ul>
              {casos.map((caso, indice) => (
                <li key={`${caso.id}-${indice}`}>
                  <MiniCubo id={caso.id} />
                  <div>
                    <strong>{caso.nome}</strong>
                    <span>ID {caso.id}</span>
                  </div>
                  <span className="registrar-tag">
                    {caso.metodo} · {caso.categoria}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default RegistrarCaso;
