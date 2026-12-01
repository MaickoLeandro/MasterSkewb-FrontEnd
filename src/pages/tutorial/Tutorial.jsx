import { useNavigate } from "react-router-dom";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import "./Tutorial.css";

const IMAGENS = {
  canto1: "https://cdn.shopify.com/s/files/1/0646/0891/files/skewb_step1_a_b6522996-172a-42d3-8258-489d511d3c86.png?v=1718331638",
  canto2: "https://cdn.shopify.com/s/files/1/0646/0891/files/skewb_step1_b.png?v=1718331637",
  canto3: "https://cdn.shopify.com/s/files/1/0646/0891/files/skewb_step1_c.png?v=1718331637",
  ultimoCantoA: "https://cdn.shopify.com/s/files/1/0646/0891/files/skewb_step1_da.png?v=1718331637",
  ultimoCantoB: "https://cdn.shopify.com/s/files/1/0646/0891/files/skewb_step1_db.png?v=1718331637",
  resultadoEtapa1: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step1_result_a2e54d9d-cba8-49d3-9a23-9e170a94bcb5.png?v=1696990573",
  etapa2: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step2_65d5f280-d7d9-4627-8103-fa21dd0281b5.png?v=1695266421",
  resultadoEtapa2: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step2_result.png?v=1698719849",
  etapa3: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step3_8d38b06d-8bbb-44a6-bd11-841aa81789da.png?v=1695266458",
  resultadoEtapa3: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step3_result.png?v=1698719943",
  etapa4A: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step4a.png?v=1698720096",
  etapa4B: "https://cdn.shopify.com/s/files/1/0646/0891/files/Skewb_step4b.png?v=1698720184",
};

function ImagemGuia({ src, alt, legenda, grande = false }) {
  return (
    <figure
      className={`guia-imagem ${grande ? "guia-imagem-grande" : "guia-imagem-padrao"}`}
      data-tamanho={grande ? "grande" : "padrao"}
    >
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Abrir imagem: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </a>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

function Etapa({ numero, titulo, resumo, children, resultado }) {
  return (
    <section className="guia-etapa" id={`etapa-${numero}`}>
      <div className="guia-etapa-topo">
        <span className="guia-numero">{String(numero).padStart(2, "0")}</span>
        <div>
          <p className="guia-kicker">ETAPA {numero} DE 4</p>
          <h2>{titulo}</h2>
          <p className="guia-resumo">{resumo}</p>
        </div>
      </div>
      <div className="guia-etapa-corpo">{children}</div>
      {resultado && (
        <div className="guia-resultado">
          <span className="guia-resultado-icone">✓</span>
          <div>
            <strong>Resultado esperado</strong>
            <p>{resultado}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default function GuiaSkewb() {
  const navigate = useNavigate();

  return (
    <div className="guia-skewb">
      <header className="guia-header">
        <button className="guia-voltar" type="button" onClick={() => navigate(-1)}>
          <span aria-hidden="true">←</span> Voltar
        </button>
        <div className="guia-logo">
          <CuboSkewb />
          <span>MasterSkewb</span>
        </div>
        <span className="guia-header-tag">GUIA DE INICIANTES</span>
      </header>

      <main className="guia-container">
        <section className="guia-hero">
          <div className="guia-hero-texto">
            <p className="guia-kicker">COMECE DO ZERO</p>
            <h1>Como resolver o Skewb em 4 etapas</h1>
            <p>
              Aprenda a resolver o cubo seguindo uma sequência de etapas. Primeiro organize
              os cantos de uma face; depois ajuste os cantos e os centros restantes.
            </p>
            <div className="guia-progresso" aria-label="Quatro etapas do guia">
              {[1, 2, 3, 4].map((n) => (
                <a href={`#etapa-${n}`} key={n}>
                  <span>{n}</span> Etapa {n}
                </a>
              ))}
            </div>
          </div>
          <div className="guia-hero-cubo" aria-hidden="true">
            <div className="guia-orbita guia-orbita-uma" />
            <div className="guia-orbita guia-orbita-duas" />
            <CuboSkewb />
            <span>MASTER YOUR SKEWB</span>
          </div>
        </section>

        <section className="guia-video" aria-labelledby="guia-video-titulo">
          <div className="guia-secao-titulo">
            <p className="guia-kicker">APRENDA VISUALMENTE</p>
            <h2 id="guia-video-titulo">Vídeo de apoio</h2>
            <p>Assista à demonstração e acompanhe as imagens de cada etapa logo abaixo.</p>
          </div>
          <div className="guia-video-frame">
            <iframe
              src="https://www.youtube-nocookie.com/embed/YF8LLJrM0XQ"
              title="Tutorial para resolver o Skewb"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <div className="guia-aviso">
          <strong>Antes de começar:</strong> observe a orientação do cubo em cada diagrama. Os movimentos
          dependem de segurar o Skewb na posição indicada; mudar a orientação durante a sequência pode
          levar a outro resultado.
        </div>

        <Etapa
          numero={1}
          titulo="Monte os quatro cantos brancos"
          resumo="Use o centro branco como referência e coloque ao redor dele os quatro cantos que também têm adesivo branco."
          resultado="Os quatro cantos brancos ficam ao redor do centro branco, formando a primeira face. Confira também se as cores laterais dos cantos correspondem aos centros vizinhos."
        >
          <ol className="guia-lista">
            <li>Mantenha o centro branco voltado para cima.</li>
            <li>Localize um canto branco, vermelho e verde. Caso ele esteja na parte de cima, mas esteja invertido ou fora do lugar, leve-o para a camada inferior.</li>
            <li>Segure o cubo com esse canto na posição inferior direita. Gire o vértice inferior direito até que o adesivo branco fique voltado para a direita.</li>
            <li>Gire o vértice inferior esquerdo para encaixar o canto no espaço correto.</li>
          </ol>
          <div className="guia-imagens-grade">
            <ImagemGuia src={IMAGENS.canto1} alt="Primeiro canto branco: posição e movimento" legenda="Posicione o primeiro canto" />
            <ImagemGuia src={IMAGENS.canto2} alt="Segundo canto branco: sequência de posicionamento" legenda="Insira o segundo canto" />
            <ImagemGuia src={IMAGENS.canto3} alt="Terceiro canto branco: sequência de posicionamento" legenda="Insira o terceiro canto" />
          </div>
          <h3>Insira o segundo e o terceiro cantos</h3>
          <ol className="guia-lista" start={5}>
            <li>Encontre o canto branco, vermelho e azul. Se ele estiver na camada superior fora de posição ou invertido, leve-o para baixo, deixando-o no lado oposto ao primeiro canto já resolvido. Se estiver diretamente abaixo do canto pronto, mova-o para o outro canto inferior.</li>
            <li>Deixe o primeiro canto resolvido atrás, à esquerda, e posicione o canto branco/vermelho/azul na frente, à direita. Gire o vértice inferior direito até o branco apontar para a direita e use o vértice inferior esquerdo para encaixá-lo sem desfazer o canto pronto.</li>
            <li>Repita o processo com o canto branco, azul e laranja. Mantenha os dois cantos resolvidos atrás e leve o canto que falta para a posição inferior direita antes de executar os movimentos de inserção.</li>
          </ol>
          <h3>Finalize o último canto branco</h3>
          <ol className="guia-lista" start={8}>
            <li>Encontre o canto branco, verde e laranja. Se ele estiver na camada superior e invertido, leve-o para baixo sem deixar o adesivo branco apontado para baixo.</li>
            <li>Observe se o canto está à direita ou à esquerda do espaço vazio e use o diagrama correspondente.</li>
            <li>Se o canto estiver embaixo com o branco voltado para baixo, gire o vértice abaixo do espaço vazio até que o adesivo branco deixe de apontar para baixo.</li>
          </ol>
          <div className="guia-imagens-duas">
            <ImagemGuia src={IMAGENS.ultimoCantoA} alt="Caso A para inserir o último canto branco" legenda="Último canto — caso A" />
            <ImagemGuia src={IMAGENS.ultimoCantoB} alt="Caso B para inserir o último canto branco" legenda="Último canto — caso B" />
          </div>
          <ImagemGuia src={IMAGENS.resultadoEtapa1} alt="Resultado da primeira etapa: face branca montada" legenda="Face branca concluída" grande />
        </Etapa>

        <Etapa
          numero={2}
          titulo="Oriente os cantos amarelos"
          resumo="Com a face branca pronta, vire o cubo e deixe o branco apontado para baixo. Agora todos os adesivos amarelos dos cantos devem ficar voltados para cima."
          resultado="Os quatro cantos amarelos ficam orientados para cima. Não avance enquanto algum adesivo amarelo de canto estiver apontando para uma lateral."
        >
          <ol className="guia-lista">
            <li>Vire o cubo para deixar a face branca na parte de baixo.</li>
            <li>Observe a posição dos cantos amarelos e identifique qual dos dois casos ilustrados corresponde ao seu cubo.</li>
            <li>Segure o Skewb na orientação mostrada no diagrama e execute a sequência indicada para esse caso.</li>
          </ol>
          <ImagemGuia src={IMAGENS.etapa2} alt="Casos e movimentos para orientar os cantos amarelos" legenda="Compare seu cubo com os casos e siga a sequência indicada" grande />
          <ImagemGuia src={IMAGENS.resultadoEtapa2} alt="Resultado da segunda etapa: cantos amarelos orientados" legenda="Todos os cantos amarelos voltados para cima" grande />
        </Etapa>

        <Etapa
          numero={3}
          titulo="Posicione o centro amarelo"
          resumo="Com os cantos amarelos orientados, ajuste o centro amarelo para completar essa face."
          resultado="O centro amarelo fica alinhado com os quatro cantos amarelos já orientados."
        >
          <ol className="guia-lista">
            <li>Mantenha o branco na parte de baixo e os cantos amarelos orientados na parte de cima.</li>
            <li>Gire o cubo até deixar o centro amarelo na parte de trás.</li>
            <li>Sem mudar essa posição de referência, execute a sequência mostrada no diagrama.</li>
          </ol>
          <ImagemGuia src={IMAGENS.etapa3} alt="Movimentos para posicionar o centro amarelo" legenda="Sequência para posicionar o centro amarelo" grande />
          <ImagemGuia src={IMAGENS.resultadoEtapa3} alt="Resultado da terceira etapa: face amarela concluída" legenda="Face amarela concluída" grande />
        </Etapa>

        <Etapa
          numero={4}
          titulo="Complete os três centros restantes"
          resumo="A última etapa organiza os centros laterais. Compare a posição dos centros que faltam e escolha o diagrama adequado."
          resultado="Os seis centros ficam alinhados com as cores dos cantos, concluindo a resolução do Skewb."
        >
          <h3>Primeira situação: quatro centros fora do lugar</h3>
          <ol className="guia-lista">
            <li>Identifique os centros branco e amarelo e deixe-os nas laterais esquerda e direita.</li>
            <li>Execute a sequência do primeiro diagrama para ciclar três centros.</li>
            <li>Depois desse movimento, confira a posição dos centros antes de seguir para a situação seguinte.</li>
          </ol>
          <ImagemGuia src={IMAGENS.etapa4A} alt="Primeira sequência para permutar os centros do Skewb" legenda="Ciclo de três centros — primeiro caso" grande />
          <h3>Segunda situação: ajuste final</h3>
          <ol className="guia-lista">
            <li>Mantenha os centros branco e amarelo nas laterais esquerda e direita.</li>
            <li>Deixe um centro já resolvido na parte de baixo.</li>
            <li>Confira se a cor do centro superior corresponde às cores dos cantos da frente.</li>
            <li>Com o cubo nessa orientação, execute a sequência do segundo diagrama.</li>
          </ol>
          <ImagemGuia src={IMAGENS.etapa4B} alt="Segunda sequência para finalizar os centros do Skewb" legenda="Ciclo de três centros — segundo caso" grande />
        </Etapa>

        <section className="guia-conclusao">
          <div className="guia-conclusao-selo">✓</div>
          <p className="guia-kicker">DESAFIO CONCLUÍDO</p>
          <h2>Skewb resolvido!</h2>
          <p>Confira se cada face tem o centro e os cantos com a mesma cor. Parabéns por concluir seu primeiro método!</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Voltar ao início ↑
          </button>
        </section>

        <footer className="guia-creditos">
          Conteúdo didático adaptado a partir do guia de iniciantes da{" "}
          <a
            href="https://www.speedcube.com.au/blogs/speedcubing-solutions/how-to-solve-a-skewb-in-4-steps-easy-to-follow-beginners-steps"
            target="_blank"
            rel="noreferrer"
          >
            SpeedCube Australia
          </a>
          . Os diagramas e o vídeo são carregados da fonte original.
        </footer>
      </main>
    </div>
  );
}
