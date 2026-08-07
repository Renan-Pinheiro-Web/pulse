const hashSeed = (seed: string) => {
  let hash = 0;
  for (const char of seed) {
    hash = (hash << 5) - hash + char.charCodeAt(0);
    hash |= 0;
  }
  return hash >>> 0;
};

export const seededRandom = (seed: string) => {
  let state = hashSeed(seed) || 1;

  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
};

export const seededJitter = (seed: string, index: number, spread: number) => {
  const random = seededRandom(`${seed}-${index}`);
  return (random() - 0.5) * 2 * spread;
};
