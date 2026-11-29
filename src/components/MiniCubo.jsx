import { createState } from "./utils/stateRank";

const CORES = ["#fff", "#e53935", "#43a047", "#f5a623", "#1e63e9", "#f57c00"];

function convterId(id) {
  const state = createState(id);
  const { centers, corners } = state;

  const coresCentros = [];
  centers.forEach((v) => {
    coresCentros.push(CORES[v]);
  });

  const coresCantos = [];
  corners.forEach((canto) => {
    canto.forEach((v) => {
      coresCantos.push(CORES[v]);
    });
  });

  const cores = {
    topo: [
      coresCantos[6],
      coresCantos[9],
      coresCantos[0],
      coresCantos[3],
      coresCentros[0],
    ],
    frenteEsq: [
      coresCantos[4],
      coresCantos[2],
      coresCantos[19],
      coresCantos[17],
      coresCentros[2],
    ],
    frenteDir: [
      coresCantos[1],
      coresCantos[11],
      coresCantos[22],
      coresCantos[20],
      coresCentros[1],
    ],
    esq: [
      coresCantos[7],
      coresCantos[5],
      coresCantos[16],
      coresCantos[14],
      coresCentros[5],
    ],
    dir: [
      coresCantos[10],
      coresCantos[8],
      coresCantos[13],
      coresCantos[23],
      coresCentros[4],
    ],
  };

  return cores;
}

function MiniCubo({ id = "0" }) {
  const { topo, frenteEsq, frenteDir, esq, dir } = convterId(id);

  return (
    <svg viewBox="0 0 364 204" width="90" height="50" aria-hidden="true">
      <g stroke="#333" strokeWidth="2.8" strokeLinejoin="round">
        <polygon points="182,2 227,27 137,27" fill={topo[0]} />
        <polygon points="272,52 227,77 227,27" fill={topo[1]} />
        <polygon points="182,102 137,77 227,77" fill={topo[2]} />
        <polygon points="92,52 137,27 137,77" fill={topo[3]} />
        <polygon points="227,27 227,77 137,77 137,27" fill={topo[4]} />

        <polygon points="92,52 137,77 92,102" fill={frenteEsq[0]} />
        <polygon points="182,102 182,152 137,77" fill={frenteEsq[1]} />
        <polygon points="182,202 137,177 182,152" fill={frenteEsq[2]} />
        <polygon points="92,152 92,102 137,177" fill={frenteEsq[3]} />
        <polygon points="137,77 182,152 137,177 92,102" fill={frenteEsq[4]} />

        <polygon points="182,102 227,77 182,152" fill={frenteDir[0]} />
        <polygon points="272,52 272,102 227,77" fill={frenteDir[1]} />
        <polygon points="272,152 227,177 272,102" fill={frenteDir[2]} />
        <polygon points="182,202 182,152 227,177" fill={frenteDir[3]} />
        <polygon points="227,77 272,102 227,177 182,152" fill={frenteDir[4]} />

        <polygon points="2,2 47,27 2,52" fill={esq[0]} />
        <polygon points="92,52 92,102 47,27" fill={esq[1]} />
        <polygon points="92,152 47,127 92,102" fill={esq[2]} />
        <polygon points="2,102 2,52 47,127" fill={esq[3]} />
        <polygon points="47,27 92,102 47,127 2,52" fill={esq[4]} />

        <polygon points="272,52 317,27 272,102" fill={dir[0]} />
        <polygon points="362,2 362,52 317,27" fill={dir[1]} />
        <polygon points="362,102 317,127 362,52" fill={dir[2]} />
        <polygon points="272,152 272,102 317,127" fill={dir[3]} />
        <polygon points="317,27 362,52 317,127 272,102" fill={dir[4]} />
      </g>
    </svg>
  );
}

export default MiniCubo;
