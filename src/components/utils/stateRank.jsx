const FACTORIAL = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];

const CORNER_BASES = [
  [0, 1, 2],
  [0, 2, 5],
  [0, 5, 4],
  [0, 4, 1],
  [3, 4, 5],
  [3, 5, 2],
  [3, 2, 1],
  [3, 1, 4],
];

const CENTER_BASE = [0, 1, 2, 3, 4, 5];
const CORNERS_SLOT_BASE = [0, 1, 2, 3, 4, 5, 6, 7];

function arrayReconstruct(rank, base) {
  const result = [];
  const queue = [...base];

  for (let i = 0; i < base.length; i++) {
    const fat = FACTORIAL[base.length - 1 - i];
    const index = Math.floor(rank / fat);

    rank %= fat;
    result.push(queue.splice(index, 1)[0]);
  }

  return result;
}

export function createState(id) {
  let value = BigInt(id);

  // 24 bits
  const cornersRankings = Number(value & ((1n << 24n) - 1n));
  value >>= 24n;

  // 16 bits
  const cornersSlotRank = Number(value & ((1n << 16n) - 1n));
  value >>= 16n;

  // 10 bits
  const centersRank = Number(value & ((1n << 10n) - 1n));

  const centers = arrayReconstruct(centersRank, CENTER_BASE);

  const cornerIds = arrayReconstruct(cornersSlotRank, CORNERS_SLOT_BASE);

  const corners = cornerIds.map((cornerId, i) => {
    const cornerRank = (cornersRankings >> (i * 3)) & 0b111;

    return arrayReconstruct(cornerRank, CORNER_BASES[cornerId]);
  });

  return {
    centers,
    corners,
  };
}
