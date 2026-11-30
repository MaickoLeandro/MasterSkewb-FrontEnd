import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MiniCubo from "../../components/MiniCubo.jsx";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import ModalAlgoritmo from "../../components/ModalAlgoritmo.jsx";
import { buscarMetodos } from "../../services/methodService.js";
import { buscarCasosPorMetodo } from "../../services/caseService.js";
import { cadastrarAlgoritmo } from "../../services/algorithmService.js";
import { obterHandleUsuario, eAdmin } from "../../services/authService.js";
import "./Aprender.css";

const POR_PAGINA = 16;

function extrairLista(dados) {
  if (Array.isArray(dados)) return dados;
  if (Array.isArray(dados?.content)) return dados.content;
  return [];
}

function Aprender() {
  const navigate = useNavigate();
  const admin = eAdmin();
  const [metodos, setMetodos] = useState([]);
  const [metodoId, setMetodoId] = useState(null);
  const [categoria, setCategoria] = useState("Todas");
  const [pagina, setPagina] = useState(1);
  const [lista, setLista] = useState([]);
  const [selecionadoId, setSelecionadoId] = useState(null);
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

  const listaFiltrada =
    categoria === "Todas"
      ? lista
      : lista.filter((c) => c.categoria === categoria);

  const totalPaginas = Math.max(1, Math.ceil(listaFiltrada.length / POR_PAGINA));
  const inicio = (pagina - 1) * POR_PAGINA;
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
        </header>

        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}

        {carregando ? (
          <p>Carregando casos...</p>
        ) : visiveis.length === 0 ? (
          <p>Nenhum caso encontrado para este método.</p>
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
          <button disabled={pagina === 1} onClick={() => setPagina(pagina - 1)}>
            &lt; Anterior
          </button>
          <span>
            Página {pagina} de {totalPaginas}
          </span>
          <button
            disabled={pagina === totalPaginas}
            onClick={() => setPagina(pagina + 1)}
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
        />
      )}
    </div>
  );
}

export default Aprender;