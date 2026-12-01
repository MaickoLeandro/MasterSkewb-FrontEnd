import { useNavigate } from "react-router-dom";
import Logo from "../../components/Logo.jsx";
import CuboSkewb from "../../components/CuboSkewb.jsx";
import * as authService from "../../services/authService.js";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  function handleLogout() {
    if (typeof authService.logout === "function") {
      authService.logout();
    } else if (typeof authService.sair === "function") {
      authService.sair();
    } else {
      localStorage.clear();
      sessionStorage.clear();
    }

    navigate("/", { replace: true });
  }

  return (
    <main className="inicio">
      <button
        type="button"
        className="inicio-logout"
        onClick={handleLogout}
        title="Sair da conta"
        aria-label="Sair da conta"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
        <span>Sair</span>
      </button>

      <div className="inicio-cubo">
        <CuboSkewb />
      </div>

      <Logo />
      <p className="inicio-subtitulo">Versão Beta</p>

      <nav className="inicio-menu">
        <button className="inicio-btn inicio-azul" onClick={() => navigate("/aprender")}>
          Aprender
        </button>
        <button className="inicio-btn inicio-azul" onClick={() => navigate("/praticar")}>
          Praticar
        </button>
        <button className="inicio-btn inicio-azul" onClick={() => navigate("/tutorial")}>
          Tutorial
        </button>
        <button className="inicio-btn inicio-preto" onClick={() => navigate("/sobre")}>
          Sobre
        </button>
      </nav>

      <p className="inicio-versao">Versão 0.1</p>
    </main>
  );
}

export default Home;