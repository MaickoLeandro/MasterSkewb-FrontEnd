import { useState, useEffect } from "react";
import MiniCubo from "./MiniCubo.jsx";
import {
  buscarAlgoritmosPorCaso,
  excluirAlgoritmo,
} from "../services/algorithmService.js";
import { obterHandleUsuario, eAdmin } from "../services/authService.js";
import "./ModalAlgoritmo.css";

const MOVIMENTOS = [
  "B",
  "B'",
  "F",
  "F'",
  "L",
  "L'",
  "R",
  "R'",
  "R2",
  "R2'",
  "b",
  "b'",
  "f",
  "f'",
  "l",
  "l'",
  "r",
  "r'",
  "r2",
  "r2'",
  "x",
  "x'",
  "x2",
  "y",
  "y'",
  "y2",
  "z",
  "z'",
  "z2",
];

function extrairLista(dados) {
  if (Array.isArray(dados)) return dados;
  if (Array.isArray(dados?.content)) return dados.content;
  return [];
}

function ModalAlgoritmo({ metodoId, algoritmo, onFechar, onSalvar, onExcluir }) {
  const admin = eAdmin();
  const [variantes, setVariantes] = useState(algoritmo.variantes || []);
  const [novo, setNovo] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [excluindoId, setExcluindoId] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    function aoTecla(e) {
      if (e.key === "Escape") onFechar();
    }
    window.addEventListener("keydown", aoTecla);
    return () => window.removeEventListener("keydown", aoTecla);
  }, [onFechar]);

  useEffect(() => {
    if (!metodoId || !algoritmo?.id) return;

    const controller = new AbortController();

    async function carregarAlgoritmos() {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await buscarAlgoritmosPorCaso(
          metodoId,
          algoritmo.id,
          controller.signal
        );
        const listaBruta = extrairLista(dados);

        const formatados = listaBruta.map((alg) => ({
          id: alg.id,
          sequencia: alg.sequencia || alg.moves?.moves || alg.moves || "",
          autor: alg.autor || alg.author || alg.userName || "@comunidade",
        }));

        setVariantes(formatados);
      } catch (err) {
        if (err.name !== "AbortError") {
          setErro(err.message || "Erro ao carregar algoritmos.");
        }
      } finally {
        setCarregando(false);
      }
    }

    carregarAlgoritmos();
    return () => controller.abort();
  }, [metodoId, algoritmo?.id]);

  async function salvar() {
    if (novo.length === 0 || salvando) return;

    const sequencia = novo.join(" ");
    try {
      setSalvando(true);
      setErro(null);

      const criada = await onSalvar(sequencia);

      setVariantes((atual) => [
        ...atual,
        criada || { id: Date.now(), sequencia, autor: obterHandleUsuario() },
      ]);
      setNovo([]);
    } catch (err) {
      setErro(err.message || "Erro ao salvar algoritmo.");
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(variante) {
    if (!variante?.id || excluindoId) return;

    const confirmar = window.confirm(
      `Deseja excluir o algoritmo "${variante.sequencia}"?`
    );
    if (!confirmar) return;

    try {
      setExcluindoId(variante.id);
      setErro(null);

      await excluirAlgoritmo(metodoId, algoritmo.id, variante.id);

      setVariantes((atual) => atual.filter((item) => item.id !== variante.id));
      if (onExcluir) {
        onExcluir(variante.id);
      }
    } catch (err) {
      setErro(err.message || "Erro ao excluir algoritmo.");
    } finally {
      setExcluindoId(null);
    }
  }

  const stateId = String(
    algoritmo.stateId?.stateId || algoritmo.stateId || algoritmo.id || ""
  );

  const descricaoCaso =
    algoritmo.caso ||
    algoritmo.stateId?.stateId ||
    algoritmo.stateId ||
    algoritmo.nome;

  return (
    <div className="modal-fundo" onClick={onFechar}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Algoritmos do caso ${algoritmo.nome}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-imagem">
          <MiniCubo id={stateId} />
        </div>

        <p className="modal-caso">{descricaoCaso}</p>

        <h3 className="modal-titulo">Algoritmos</h3>

        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}

        {carregando ? (
          <p>Carregando algoritmos...</p>
        ) : variantes.length === 0 ? (
          <p>Nenhum algoritmo cadastrado para este caso.</p>
        ) : (
          <ul className="modal-lista">
            {variantes.map((v, i) => (
              <li key={v.id || i}>
                <span className="modal-seq">{v.sequencia}</span>
                <span className="modal-autor">{v.autor}</span>
                {admin && v.id && (
                  <button
                    type="button"
                    className="modal-excluir"
                    title="Excluir algoritmo"
                    aria-label={`Excluir algoritmo ${v.sequencia}`}
                    disabled={excluindoId === v.id}
                    onClick={() => excluir(v)}
                  >
                    <svg
                      width="13"
                      height="13"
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
              </li>
            ))}
          </ul>
        )}

        <input
          className="modal-novo"
          readOnly
          placeholder="Novo Algoritmo"
          aria-label="Novo algoritmo (Backspace apaga o último movimento)"
          value={novo.join(" ")}
          onKeyDown={(e) => {
            if (e.key === "Backspace") setNovo(novo.slice(0, -1));
          }}
        />

        <div className="modal-movimentos">
          {MOVIMENTOS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setNovo([...novo, m])}
            >
              {m}
            </button>
          ))}
        </div>

        <button
          className="modal-salvar"
          type="button"
          disabled={salvando || novo.length === 0}
          onClick={salvar}
        >
          {salvando ? "Salvando..." : "Salvar"}
        </button>
      </section>
    </div>
  );
}

export default ModalAlgoritmo;