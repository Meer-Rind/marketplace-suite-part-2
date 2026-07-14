// Deterministic pseudo-random helpers. Same input string always produces
// the same "AI-generated" output, which reads as intelligent rather than random.

export function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function seededRandom(seed) {
  let value = seed % 2147483647
  if (value <= 0) value += 2147483646
  return function next() {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

export function seededInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min
}

export function seededPick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)]
}

export function seededPickMany(rng, arr, count) {
  const shuffled = [...arr].sort(() => rng() - 0.5)
  return shuffled.slice(0, Math.min(count, arr.length))
}
