import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { randomScrambleForEvent } from "cubing/scramble";
import "cubing/twisty";
import "./Praticar.css";

const dicas = {
  parado: "Pressione e segure a barra de ESPAÇO para preparar",
  preparando: "Continue segurando...",
  pronto: "Solte para começar",
  rodando: "Aperte qualquer tecla para parar",
};

function Praticar() {
  const navigate = useNavigate();
  const [embaralhamento, setEmbaralhamento] = useState("Gerando...");
  const [tempo, setTempo] = useState(0);
  const [estado, setEstado] = useState("parado");
  const [historico, setHistorico] = useState([]);

  const estadoRef = useRef("parado");
  const inicioRef = useRef(0);
  const holdRef = useRef(null);
  const intervaloRef = useRef(null);

  // Gera um scramble oficial WCA de Skewb
  async function novoEmbaralhamento() {
    const scramble = await randomScrambleForEvent("skewb");
    setEmbaralhamento(scramble.toString());
  }

  function mudarEstado(novo) {
    estadoRef.current = novo;
    setEstado(novo);
  }

  useEffect(() => {
    novoEmbaralhamento();
  }, []);

  useEffect(() => {
    function parar() {
      clearInterval(intervaloRef.current);
      const final = (performance.now() - inicioRef.current) / 1000;
      setTempo(final);
      setHistorico((h) => [final, ...h]);
      novoEmbaralhamento(); // Atualiza texto e desenho 2D
      mudarEstado("parado");
    }

    function iniciar() {
      inicioRef.current = performance.now();
      intervaloRef.current = setInterval(() => {
        setTempo((performance.now() - inicioRef.current) / 1000);
      }, 10);
      mudarEstado("rodando");
    }

    function aoPressionar(e) {
      if (e.repeat) return;
      if (estadoRef.current === "rodando") {
        parar();
        return;
      }
      if (e.code === "Space" && estadoRef.current === "parado") {
        e.preventDefault();
        mudarEstado("preparando");
        holdRef.current = setTimeout(() => mudarEstado("pronto"), 300);
      }
    }

    function aoSoltar(e) {
      if (e.code !== "Space") return;
      if (estadoRef.current === "pronto") {
        iniciar();
      } else if (estadoRef.current === "preparando") {
        clearTimeout(holdRef.current);
        mudarEstado("parado");
      }
    }

    window.addEventListener("keydown", aoPressionar);
    window.addEventListener("keyup", aoSoltar);
    return () => {
      window.removeEventListener("keydown", aoPressionar);
      window.removeEventListener("keyup", aoSoltar);
      clearInterval(intervaloRef.current);
      clearTimeout(holdRef.current);
    };
  }, []);

  const melhor = historico.length ? Math.min(...historico) : null;

  return (
    <div className="praticar">
      <header className="praticar-topo">
        <button className="btn-sair" onClick={() => navigate("/home")}>
          sair
        </button>
        <p
          className="praticar-embaralhamento"
          aria-label={`Embaralhamento: ${embaralhamento}`}
        >
          {embaralhamento.split(" ").map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </p>
      </header>

      <main className="praticar-centro">
        <p className={`cronometro ${estado}`}>{tempo.toFixed(2)}</p>
        <p className="dica">{dicas[estado]}</p>
      </main>

      <aside className="praticar-historico">
        <h2>Últimos tempos</h2>
        {historico.length === 0 ? (
          <p className="vazio">Faça seu primeiro solve.</p>
        ) : (
          <>
            <p className="melhor">Melhor: {melhor.toFixed(2)}</p>
            <ol>
              {historico.slice(0, 5).map((t, i) => (
                <li key={historico.length - i}>
                  <span>#{historico.length - i}</span>
                  <span>{t.toFixed(2)}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </aside>

      <div className="praticar-imagens">
        <div className="planificacao">
          <twisty-player
            puzzle="skewb"
            visualization="2D"
            alg={embaralhamento === "Gerando..." ? "" : embaralhamento}
            control-panel="none"
            background="none"
            style={{ width: "260px", height: "195px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Praticar;
