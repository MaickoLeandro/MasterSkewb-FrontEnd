import { useNavigate } from "react-router-dom";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import Logo from "../../components/Logo.jsx";
import "./Sobre.css";

const RECURSOS = [
  {
    titulo: "Banco de Algoritmos",
    descricao:
      "Consulte casos organizados por método e categoria, filtre pelo nome em tempo real e visualize cada estado do Skewb com diagramas dedicados.",
  },
  {
    titulo: "Tutorial para Iniciantes",
    descricao:
      "Aprenda a notação oficial, o movimento Sledgehammer e o método em 4 passos para resolver o Skewb do zero.",
  },
  {
    titulo: "Treino e Prática",
    descricao:
      "Ambiente focado em repetição e reconhecimento de casos para consolidar memória muscular e reduzir seus tempos.",
  },
  {
    titulo: "Colaboração da Comunidade",
    descricao:
      "Usuários autenticados podem sugerir novas variantes de algoritmos para cada caso, mantendo o catálogo sempre atualizado.",
  },
];

const TECNOLOGIAS = [
  {
    camada: "Frontend",
    detalhe: "React, React Router e renderização vetorial (SVG) customizada para os estados do cubo.",
  },
  {
    camada: "Backend",
    detalhe: "API REST em Spring Boot com controle de acesso e autenticação via JWT.",
  },
  {
    camada: "Design",
    detalhe: "Interface escura de alto contraste pensada para leitura rápida de sequências de movimentos.",
  },
];

function Sobre() {
  const navigate = useNavigate();

  return (
    <div className="sobre">
      <header className="sobre-topo">
        <div className="sobre-marca">
          <CuboSkewb />
          <Logo />
        </div>

        <button
          type="button"
          className="sobre-voltar"
          onClick={() => navigate("/home")}
        >
          Voltar
        </button>
      </header>

      <main className="sobre-conteudo">
        <section className="sobre-hero">
          <span className="sobre-badge">Versão 0.1 • Beta</span>
          <h1>Sobre o MasterSkewb</h1>
          <p>
            O <strong>MasterSkewb</strong> é uma plataforma web dedicada ao
            estudo e aperfeiçoamento no <strong>Skewb</strong>, um dos quebra-cabeças
            oficiais da WCA (World Cube Association). O projeto reúne em um só
            lugar guias introdutórios, visualização de estados e um catálogo
            colaborativo de algoritmos para cubistas de todos os níveis.
          </p>
        </section>

        <section className="sobre-secao">
          <h2>O que o projeto oferece</h2>
          <div className="sobre-grade">
            {RECURSOS.map((item) => (
              <article key={item.titulo} className="sobre-card">
                <h3>{item.titulo}</h3>
                <p>{item.descricao}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sobre-secao">
          <h2>Arquitetura e Tecnologias</h2>
          <div className="sobre-tech-lista">
            {TECNOLOGIAS.map((tech) => (
              <div key={tech.camada} className="sobre-tech-item">
                <span className="sobre-tech-tag">{tech.camada}</span>
                <p>{tech.detalhe}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="sobre-rodape">
          <div>
            <h3>Pronto para resolver?</h3>
            <p>
              Comece pelo guia básico em 4 passos ou explore diretamente os
              casos cadastrados no banco de algoritmos.
            </p>
          </div>

          <div className="sobre-rodape-acoes">
            <button
              type="button"
              className="sobre-btn-secundario"
              onClick={() => navigate("/tutorial")}
            >
              Ver Tutorial
            </button>
            <button
              type="button"
              className="sobre-btn-primario"
              onClick={() => navigate("/aprender")}
            >
              Explorar Algoritmos
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Sobre;