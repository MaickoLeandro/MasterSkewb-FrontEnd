import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import MiniCubo from "../../components/MiniCubo.jsx";
import "./Tutorial.css";

const PASSOS = [
  { id: "notacao", titulo: "0. Notação Básica" },
  { id: "passo-1", titulo: "1. Primeira Face" },
  { id: "passo-2", titulo: "2. Cantos Opostos" },
  { id: "passo-3", titulo: "3. Centro Amarelo" },
  { id: "passo-4", titulo: "4. Centros Laterais" },
  { id: "dicas", titulo: "Dicas de Evolução" },
];

function DiagramaNotacao() {
  return (
    <svg
      className="tutorial-svg-notacao"
      viewBox="0 0 260 150"
      role="img"
      aria-label="Diagrama de giros R horário e R linha anti-horário no Skewb"
    >
      <rect x="6" y="6" width="118" height="138" rx="10" fill="#252438" stroke="#6366f1" strokeWidth="1.5" />
      <polygon points="65,26 102,48 102,90 65,112 28,90 28,48" fill="#3a385c" stroke="#fff" strokeWidth="1.5" />
      <polygon points="65,26 102,48 65,69 28,48" fill="#ffffff" />
      <polygon points="65,69 102,48 102,90 65,112" fill="#22c55e" />
      <polygon points="28,48 65,69 65,112 28,90" fill="#ef4444" />
      <path d="M 88 34 A 24 24 0 0 1 108 66" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
      <polygon points="108,71 103,62 113,63" fill="#facc15" />
      <text x="65" y="133" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
        R (Horário 120°)
      </text>

      <rect x="136" y="6" width="118" height="138" rx="10" fill="#252438" stroke="#6366f1" strokeWidth="1.5" />
      <polygon points="195,26 232,48 232,90 195,112 158,90 158,48" fill="#3a385c" stroke="#fff" strokeWidth="1.5" />
      <polygon points="195,26 232,48 195,69 158,48" fill="#ffffff" />
      <polygon points="195,69 232,48 232,90 195,112" fill="#22c55e" />
      <polygon points="158,48 195,69 195,112 158,90" fill="#ef4444" />
      <path d="M 238 66 A 24 24 0 0 0 218 34" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
      <polygon points="213,32 222,30 219,39" fill="#38bdf8" />
      <text x="195" y="133" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
        R&apos; (Anti-horário)
      </text>
    </svg>
  );
}

function Tutorial() {
  const navigate = useNavigate();
  const [ativo, setAtivo] = useState("notacao");

  function irParaSecao(id) {
    setAtivo(id);
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="tutorial">
      <aside className="tutorial-lateral">
        <div className="tutorial-marca">
          <CuboSkewb />
          <span>MasterSkewb</span>
        </div>

        <h2>Guia Passo a Passo</h2>
        <ul>
          {PASSOS.map((passo) => (
            <li key={passo.id}>
              <button
                type="button"
                className={ativo === passo.id ? "ativo" : ""}
                onClick={() => irParaSecao(passo.id)}
              >
                {passo.titulo}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="voltar"
          onClick={() => navigate("/home")}
        >
          Voltar
        </button>
      </aside>

      <main className="tutorial-conteudo">
        <header className="tutorial-cabecalho">
          <div>
            <p>MasterSkewb / Guia Iniciante</p>
            <h1>Como Montar o Skewb</h1>
            <span>
              Aprenda o método de camadas com Sledgehammer e domine a base para
              avançar para NS, EG2 e G2.
            </span>
          </div>
          <div className="tutorial-cubo-hero">
            <CuboSkewb />
          </div>
        </header>

        <section id="notacao" className="tutorial-card">
          <div className="tutorial-card-texto">
            <span className="tutorial-etapa">Fundamentos</span>
            <h2>0. Como segurar e entender os movimentos</h2>
            <p>
              Diferente do cubo 3x3 tradicional, o Skewb gira em torno dos seus{" "}
              <strong>4 cantos principais</strong> (cada giro move metade do
              quebra-cabeça em 120°). Segure o cubo com o centro frontal apontando
              para você:
            </p>
            <ul className="tutorial-lista-movimentos">
              <li>
                <strong>R / R&apos;</strong> — Canto superior direito frontal
                (horário / anti-horário).
              </li>
              <li>
                <strong>L / L&apos;</strong> — Canto superior esquerdo frontal
                (horário / anti-horário).
              </li>
              <li>
                <strong>B / B&apos;</strong> — Canto traseiro inferior direito.
              </li>
              <li>
                <strong>y / y&apos; / y2</strong> — Rotação do cubo inteiro na
                horizontal (90° ou 180°).
              </li>
            </ul>

            <div className="tutorial-dica">
              <strong>Dica de ouro:</strong> Memorize apenas uma sequência
              agora — o <strong>Sledgehammer</strong>:{" "}
              <code>R&apos; L R L&apos;</code>. Ele resolve praticamente todo o
              restante do cubo!
            </div>
          </div>

          <div className="tutorial-card-visual">
            <DiagramaNotacao />
            <span className="tutorial-legenda">
              Olhando direto para o canto R: horário (R) e anti-horário (R&apos;)
            </span>
          </div>
        </section>

        <section id="passo-1" className="tutorial-card">
          <div className="tutorial-card-texto">
            <span className="tutorial-etapa">Passo 1</span>
            <h2>Resolver a Primeira Face (Branca)</h2>
            <p>
              Escolha o centro branco e coloque os <strong>4 cantos brancos</strong>{" "}
              ao redor dele. Não basta apenas deixar o branco para cima: as cores
              laterais dos cantos precisam combinar entre si.
            </p>
            <ol className="tutorial-passos-lista">
              <li>
                Encaixe o primeiro canto branco junto ao centro branco em 1 movimento.
              </li>
              <li>
                Encontre o canto vizinho que compartilha a mesma cor lateral e
                gire-o para formar uma barra de duas peças iguais.
              </li>
              <li>
                Insira os dois últimos cantos brancos combinando as laterais
                (azul com azul, vermelho com vermelho, etc.).
              </li>
            </ol>

            <div className="tutorial-dica">
              <strong>Dica:</strong> Se um canto branco já estiver no lugar certo,
              mas torcido, tire-o para a camada de baixo com um giro simples,
              reposicione e insira novamente.
            </div>
          </div>

          <div className="tutorial-card-visual">
            <div className="tutorial-minicubo-box">
              <MiniCubo id="2430" />
            </div>
            <span className="tutorial-legenda">
              Exemplo de estado intermediário com face base formada
            </span>
          </div>
        </section>

        <section id="passo-2" className="tutorial-card">
          <div className="tutorial-card-texto">
            <span className="tutorial-etapa">Passo 2</span>
            <h2>Orientar os Cantos Opostos (Amarelos)</h2>
            <p>
              Deixe a face branca totalmente virada para{" "}
              <strong>baixo (D)</strong>. Olhe para os 4 cantos do topo para
              deixar todos os adesivos amarelos apontando para cima usando{" "}
              <code>R&apos; L R L&apos;</code>:
            </p>
            <div className="tutorial-alg-destaque">
              <span>R&apos;</span>
              <span>L</span>
              <span>R</span>
              <span>L&apos;</span>
            </div>
            <ul className="tutorial-lista-movimentos">
              <li>
                <strong>Caso Pi (2 juntos + 2 opostos):</strong> Deixe os dois
                amarelos juntos apontando para a <strong>esquerda</strong> e
                aplique <code>R&apos; L R L&apos;</code>.
              </li>
              <li>
                <strong>Caso Peanut (2 na diagonal):</strong> Deixe um amarelo no
                canto frontal esquerdo apontando para você e aplique{" "}
                <code>R&apos; L R L&apos;</code> para cair no Caso Pi.
              </li>
            </ul>

            <div className="tutorial-dica">
              <strong>Dica:</strong> Nunca gire a base branca durante o
              Sledgehammer. Se os cantos não alinharem na primeira tentativa,
              ajuste apenas a rotação <code>y</code> do cubo e repita.
            </div>
          </div>

          <div className="tutorial-card-visual">
            <div className="tutorial-minicubo-box">
              <MiniCubo id="12345" />
            </div>
            <span className="tutorial-legenda">
              Orientação dos cantos superiores com Sledgehammer
            </span>
          </div>
        </section>

        <section id="passo-3" className="tutorial-card">
          <div className="tutorial-card-texto">
            <span className="tutorial-etapa">Passo 3</span>
            <h2>Posicionar o Centro Amarelo no Topo</h2>
            <p>
              Com os 4 cantos amarelos já virados para cima e o branco embaixo,
              localizamos onde está o <strong>centro amarelo</strong>.
            </p>
            <ol className="tutorial-passos-lista">
              <li>
                Gire o cubo na horizontal até deixar o centro amarelo virado para{" "}
                <strong>trás (B)</strong>.
              </li>
              <li>
                Execute a sequência dupla:{" "}
                <code>(R&apos; L R L&apos;) y2 (R&apos; L R L&apos;)</code>.
              </li>
            </ol>

            <div className="tutorial-dica">
              <strong>Dica:</strong> Esse combo troca o centro do topo com o
              centro de trás sem desmanchar os cantos brancos nem os amarelos.
            </div>
          </div>

          <div className="tutorial-card-visual">
            <div className="tutorial-minicubo-box">
              <MiniCubo id="360" />
            </div>
            <span className="tutorial-legenda">
              Troca de centros preservando todos os cantos
            </span>
          </div>
        </section>

        <section id="passo-4" className="tutorial-card">
          <div className="tutorial-card-texto">
            <span className="tutorial-etapa">Passo 4</span>
            <h2>Permutar os Centros Laterais (Finalização)</h2>
            <p>
              Agora o topo amarelo e a base branca estão completos. Restam apenas
              3 ou 4 centros laterais fora de posição:
            </p>
            <ul className="tutorial-lista-movimentos">
              <li>
                <strong>1 centro lateral já resolvido (U-Perm):</strong> Deixe o
                centro resolvido virado para <strong>baixo/trás</strong> e faça{" "}
                <code>(R&apos; L R L&apos;) y2 (R&apos; L R L&apos;)</code> até
                ciclar os 3 restantes.
              </li>
              <li>
                <strong>Nenhum centro lateral resolvido (Z-Perm / H-Perm):</strong>{" "}
                Execute o mesmo combo de qualquer ângulo para resolver 1 centro e
                cair no caso anterior.
              </li>
            </ul>

            <div className="tutorial-dica">
              <strong>Dica:</strong> Ao reconhecer o ciclo de 3 centros, observe
              qual centro precisa ir para trás — fazer o setup correto resolve o
              cubo em uma única execução!
            </div>
          </div>

          <div className="tutorial-card-visual">
            <div className="tutorial-minicubo-box">
              <MiniCubo id="0" />
            </div>
            <span className="tutorial-legenda">
              Skewb completamente resolvido (Estado 0)
            </span>
          </div>
        </section>

        <section id="dicas" className="tutorial-dicas-finais">
          <h2>Dicas para baixar seus tempos</h2>
          <div className="tutorial-grid-dicas">
            <article className="dica-box">
              <h3>1. Fingertricks no Sledgehammer</h3>
              <p>
                Use o polegar direito para empurrar o <code>R&apos;</code> e o
                indicador esquerdo para puxar o <code>L</code> sem soltar o cubo
                das mãos.
              </p>
            </article>

            <article className="dica-box">
              <h3>2. Planeje a 1ª face na inspeção</h3>
              <p>
                Antes de iniciar o cronômetro, encontre todos os 4 cantos da
                primeira face e visualize os 3 ou 4 movimentos iniciais.
              </p>
            </article>

            <article className="dica-box">
              <h3>3. Avance para NS, EG2 e G2</h3>
              <p>
                Quando estiver resolvendo abaixo de 10 segundos, explore os
                casos avançados na aba <strong>Aprender</strong> para resolver a
                segunda camada em um único algoritmo.
              </p>
            </article>
          </div>

          <div className="tutorial-cta">
            <button
              type="button"
              className="btn-ir-aprender"
              onClick={() => navigate("/aprender")}
            >
              Praticar Algoritmos em Aprender
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Tutorial;