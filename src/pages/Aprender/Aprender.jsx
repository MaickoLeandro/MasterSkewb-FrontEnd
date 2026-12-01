import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MiniCubo from "../../components/MiniCubo.jsx";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import ModalAlgoritmo from "../../components/ModalAlgoritmo.jsx";
import { buscarMetodos } from "../../services/methodService.js";
import {
  buscarCasosPorMetodo,
  excluirCaso,
} from "../../services/caseService.js";
import { cadastrarAlgoritmo } from "../../services/algorithmService.js";
import { obterHandleUsuario, eAdmin } from "../../services/authService.js";
import "./Aprender.css";

const POR_PAGINA = 16;

function extrairLista(dados) {
  if (Array.isArray(dados)) return dados;
  if (Array.isArray(dados?.content)) return dados.content;
  return [];
}

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function Aprender() {
  const navigate = useNavigate();
  const admin = eAdmin();
  const [metodos, setMetodos] = useState([]);
  const [metodoId, setMetodoId] = useState(null);
  const [categoria, setCategoria] = useState("Todas");
  const [busca, setBusca] = useState("");
  const [pagina, setPagina] = useState(1);
  const [lista, setLista] = useState([]);
  const [selecionadoId, setSelecionadoId] = useState(null);
  const [excluindoId, setExcluindoId] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarMetodos() {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await buscarMetodos(controller.signal);
        const listaBruta = extrairLista(dados);

        const metodosFormatados = listaBruta.map((m) => ({
          id: m.id,
          nome: m.nome || m.name?.name || m.name || "Método",
        }));

        setMetodos(metodosFormatados);

        if (metodosFormatados.length > 0) {
          setMetodoId(metodosFormatados[0].id);
        } else {
          setCarregando(false);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setErro(err.message);
          setCarregando(false);
        }
      }
    }

    carregarMetodos();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!metodoId) return;

    const controller = new AbortController();

    async function carregarCasos() {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await buscarCasosPorMetodo(metodoId, controller.signal);
        const listaBruta = extrairLista(dados);

        const casosFormatados = listaBruta.map((c) => {
          const algsBrutos = extrairLista(
            c.algoritmos || c.algorithms || c.variantes
          );
          return {
            ...c,
            id: c.id,
            stateId: String(c.stateId?.stateId || c.stateId || c.id),
            nome: c.nome || c.name?.name || c.name || "Caso",
            categoria: c.categoria || c.category || "Geral",
            variantes: algsBrutos.map((alg) => ({
              id: alg.id,
              sequencia: alg.sequencia || alg.moves?.moves || alg.moves || "",
              autor: alg.autor || alg.author || "@comunidade",
            })),
          };
        });

        setLista(casosFormatados);
        setCategoria("Todas");
        setBusca("");
        setPagina(1);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErro(err.message);
        }
      } finally {
        setCarregando(false);
      }
    }

    carregarCasos();
    return () => controller.abort();
  }, [metodoId]);

  const categoriasDisponiveis = [
    "Todas",
    ...new Set(lista.map((c) => c.categoria).filter(Boolean)),
  ];

  const termoBusca = normalizarTexto(busca.trim());

  const listaFiltrada = lista.filter((c) => {
    const bateCategoria = categoria === "Todas" || c.categoria === categoria;
    const bateNome =
      !termoBusca || normalizarTexto(c.nome).includes(termoBusca);
    return bateCategoria && bateNome;
  });

  const totalPaginas = Math.max(1, Math.ceil(listaFiltrada.length / POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const inicio = (paginaAtual - 1) * POR_PAGINA;
  const visiveis = listaFiltrada.slice(inicio, inicio + POR_PAGINA);
  const selecionado = lista.find((a) => a.id === selecionadoId);

  async function salvarAlgoritmo(sequencia) {
    const criado = await cadastrarAlgoritmo(metodoId, selecionadoId, sequencia);

    const novaVariante = {
      id: criado?.id || Date.now(),
      sequencia: criado?.moves?.moves || criado?.moves || sequencia,
      autor: criado?.autor || criado?.author || obterHandleUsuario(),
    };

    setLista((listaAtual) =>
      listaAtual.map((a) =>
        a.id === selecionadoId
          ? { ...a, variantes: [...a.variantes, novaVariante] }
          : a
      )
    );

    return novaVariante;
  }

  function removerAlgoritmo(algoritmoId) {
    setLista((listaAtual) =>
      listaAtual.map((a) =>
        a.id === selecionadoId
          ? {
              ...a,
              variantes: a.variantes.filter((v) => v.id !== algoritmoId),
            }
          : a
      )
    );
  }

  async function handleExcluirCaso(e, caso) {
    e.stopPropagation();
    if (excluindoId !== null) return;

    const confirmar = window.confirm(
      `Tem certeza que deseja excluir o caso "${caso.nome}"?`
    );
    if (!confirmar) return;

    try {
      setExcluindoId(caso.id);
      setErro(null);
      await excluirCaso(metodoId, caso.id);

      setLista((listaAtual) => listaAtual.filter((c) => c.id !== caso.id));
      if (selecionadoId === caso.id) {
        setSelecionadoId(null);
      }
    } catch (err) {
      setErro(err.message || "Não foi possível excluir o caso.");
    } finally {
      setExcluindoId(null);
    }
  }

  return (
    <div className="aprender">
      <aside className="aprender-lateral">
        <div className="aprender-marca">
          <CuboSkewb />
          <span>MasterSkewb</span>
        </div>
        <h2>Métodos</h2>
        <ul>
          {metodos.map((m) => (
            <li key={m.id}>
              <button
                className={m.id === metodoId ? "ativo" : ""}
                onClick={() => setMetodoId(m.id)}
              >
                {m.nome}
              </button>
            </li>
          ))}
        </ul>
        <button className="voltar" onClick={() => navigate("/home")}>
          Voltar
        </button>
      </aside>

      <main className="aprender-conteudo">
        <header className="aprender-categoria">
          <div className="aprender-filtro-grupo">
            <label htmlFor="categoria">Categoria:</label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => {
                setCategoria(e.target.value);
                setPagina(1);
              }}
            >
              {categoriasDisponiveis.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="aprender-busca">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Pesquisar caso pelo nome..."
              aria-label="Pesquisar caso pelo nome"
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value);
                setPagina(1);
              }}
            />
            {busca && (
              <button
                type="button"
                className="aprender-busca-limpar"
                title="Limpar pesquisa"
                aria-label="Limpar pesquisa"
                onClick={() => {
                  setBusca("");
                  setPagina(1);
                }}
              >
                &times;
              </button>
            )}
          </div>
        </header>

        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}

        {carregando ? (
          <p>Carregando casos...</p>
        ) : visiveis.length === 0 ? (
          <p>
            {lista.length === 0
              ? "Nenhum caso encontrado para este método."
              : "Nenhum caso encontrado com os filtros aplicados."}
          </p>
        ) : (
          <section className="aprender-grade">
            {visiveis.map((alg) => (
              <article
                key={alg.id}
                className="card-alg"
                role="button"
                tabIndex={0}
                onClick={() => setSelecionadoId(alg.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setSelecionadoId(alg.id);
                }}
              >
                {admin && (
                  <button
                    type="button"
                    className="card-excluir"
                    title={`Excluir caso ${alg.nome}`}
                    aria-label={`Excluir caso ${alg.nome}`}
                    disabled={excluindoId === alg.id}
                    onClick={(e) => handleExcluirCaso(e, alg)}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                  </button>
                )}

                <h3>{alg.nome}</h3>
                <span
                  className="card-contagem"
                  title={`${alg.variantes.length} algoritmos`}
                >
                  {alg.variantes.length}
                </span>
                <MiniCubo id={alg.stateId} />
              </article>
            ))}
          </section>
        )}

        <div className="aprender-acoes">
          {admin && (
            <button
              type="button"
              className="btn-adicionar-caso"
              onClick={() => navigate("/registrar-caso", { state: { metodoId } })}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Adicionar Caso</span>
            </button>
          )}
        </div>

        <nav className="aprender-paginacao">
          <button
            disabled={paginaAtual === 1}
            onClick={() => setPagina(paginaAtual - 1)}
          >
            &lt; Anterior
          </button>
          <span>
            Página {paginaAtual} de {totalPaginas}
          </span>
          <button
            disabled={paginaAtual === totalPaginas}
            onClick={() => setPagina(paginaAtual + 1)}
          >
            Proximo &gt;
          </button>
        </nav>
      </main>

      {selecionado && (
        <ModalAlgoritmo
          metodoId={metodoId}
          algoritmo={selecionado}
          onFechar={() => setSelecionadoId(null)}
          onSalvar={salvarAlgoritmo}
          onExcluir={removerAlgoritmo}
        />
      )}
    </div>
  );
}

export default Aprender;