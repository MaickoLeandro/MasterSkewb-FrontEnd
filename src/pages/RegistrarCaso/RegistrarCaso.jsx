import { useState, useEffect } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import MiniCubo from "../../components/MiniCubo.jsx";
import { isValidStateId } from "../../components/utils/stateRank.jsx";
import { buscarMetodos } from "../../services/methodService.js";
import { buscarCasosPorMetodo, cadastrarCaso } from "../../services/caseService.js";
import { eAdmin } from "../../services/authService.js";
import "./RegistrarCaso.css";

const CATEGORIAS = ["Pi", "Peanut", "LC"];

function extrairLista(dados) {
  if (Array.isArray(dados)) return dados;
  if (Array.isArray(dados?.content)) return dados.content;
  return [];
}

function RegistrarCaso() {
  const navigate = useNavigate();
  const location = useLocation();
  const admin = eAdmin();

  const [metodos, setMetodos] = useState([]);
  const [metodoId, setMetodoId] = useState(location.state?.metodoId || null);
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("Pi");
  const [casos, setCasos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!admin) return;

    const controller = new AbortController();

    async function carregarMetodos() {
      try {
        setCarregando(true);
        setErro("");
        const dados = await buscarMetodos(controller.signal);
        const listaBruta = extrairLista(dados);

        const metodosFormatados = listaBruta.map((m) => ({
          id: m.id,
          nome: m.nome || m.name?.name || m.name || "Método",
        }));

        setMetodos(metodosFormatados);

        if (metodosFormatados.length > 0) {
          setMetodoId((atual) =>
            metodosFormatados.some((m) => m.id === atual)
              ? atual
              : metodosFormatados[0].id
          );
        } else {
          setCarregando(false);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setErro(err.message || "Erro ao carregar métodos.");
          setCarregando(false);
        }
      }
    }

    carregarMetodos();
    return () => controller.abort();
  }, [admin]);

  useEffect(() => {
    if (!admin || !metodoId) return;

    const controller = new AbortController();

    async function carregarCasos() {
      try {
        setCarregando(true);
        setErro("");
        const dados = await buscarCasosPorMetodo(metodoId, controller.signal);
        const listaBruta = extrairLista(dados);

        const casosFormatados = listaBruta.map((c) => ({
          id: c.id,
          stateId: String(c.stateId?.stateId || c.stateId || c.id),
          nome: c.nome || c.name?.name || c.name || "Caso",
          categoria: c.categoria || c.category || "Geral",
        }));

        setCasos(casosFormatados);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErro(err.message || "Erro ao carregar casos.");
        }
      } finally {
        setCarregando(false);
      }
    }

    carregarCasos();
    return () => controller.abort();
  }, [admin, metodoId]);

  if (!admin) {
    return <Navigate to="/aprender" replace />;
  }

  const idValido = isValidStateId(id.trim());
  const metodoSelecionado = metodos.find((m) => m.id === metodoId);

  async function registrar(e) {
    e.preventDefault();
    if (!idValido || !nome.trim() || !metodoId || salvando) return;

    const stateIdLimpo = id.trim();
    const nomeLimpo = nome.trim();

    try {
      setSalvando(true);
      setErro("");
      setMensagem("");

      const criado = await cadastrarCaso(metodoId, {
        stateId: stateIdLimpo,
        name: nomeLimpo,
        category: categoria,
      });

      const novoCaso = {
        id: criado?.id || Date.now(),
        stateId: String(criado?.stateId?.stateId || criado?.stateId || stateIdLimpo),
        nome: criado?.nome || criado?.name?.name || criado?.name || nomeLimpo,
        categoria: criado?.categoria || criado?.category || categoria,
      };

      setCasos((atual) => [novoCaso, ...atual]);
      setMensagem("Caso registrado com sucesso.");
      setId("");
      setNome("");
    } catch (err) {
      setErro(err.message || "Não foi possível registrar o caso.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="registrar-caso">
      <aside className="registrar-lateral">
        <div className="registrar-marca">
          <CuboSkewb />
          <span>MasterSkewb</span>
        </div>
        <button className="registrar-voltar" onClick={() => navigate("/aprender")}>
          Voltar
        </button>
      </aside>

      <main className="registrar-conteudo">
        <header className="registrar-cabecalho">
          <p>MasterSkewb / Casos</p>
          <h1>Registrar caso</h1>
          <span>Cadastre novos casos no banco de dados do MasterSkewb.</span>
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
                  setErro("");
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
                  setErro("");
                }}
                maxLength={60}
                required
              />
            </label>

            <fieldset className="registrar-opcoes">
              <legend>Método</legend>
              <div className="registrar-selecoes">
                {metodos.map((opcao) => (
                  <label
                    className={`registrar-opcao ${metodoId === opcao.id ? "selecionada" : ""}`}
                    key={opcao.id}
                  >
                    <input
                      type="radio"
                      name="metodo"
                      value={opcao.id}
                      checked={metodoId === opcao.id}
                      onChange={() => {
                        setMetodoId(opcao.id);
                        setMensagem("");
                        setErro("");
                      }}
                    />
                    <span>{opcao.nome}</span>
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
                      onChange={() => {
                        setCategoria(opcao);
                        setMensagem("");
                        setErro("");
                      }}
                    />
                    <span>{opcao}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              className="registrar-salvar"
              type="submit"
              disabled={!idValido || !metodoId || salvando}
            >
              {salvando ? "Registrando..." : "Registrar caso"}
            </button>

            {erro && (
              <p className="registrar-mensagem erro" role="alert">
                {erro}
              </p>
            )}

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
              <span>{metodoSelecionado?.nome || "Método"}</span>
              <span>{categoria}</span>
            </div>
          </aside>
        </form>

        <section className="registrar-lista">
          <div className="registrar-lista-titulo">
            <h2>Casos registrados</h2>
            <span>{casos.length}</span>
          </div>
          {carregando ? (
            <p className="registrar-vazio">Carregando casos...</p>
          ) : casos.length === 0 ? (
            <p className="registrar-vazio">
              Nenhum caso cadastrado neste método.
            </p>
          ) : (
            <ul>
              {casos.map((caso, indice) => (
                <li key={`${caso.id}-${indice}`}>
                  <MiniCubo id={caso.stateId} />
                  <div>
                    <strong>{caso.nome}</strong>
                    <span>ID {caso.stateId}</span>
                  </div>
                  <span className="registrar-tag">
                    {metodoSelecionado?.nome || ""} · {caso.categoria}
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