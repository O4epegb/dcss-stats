export type StreakFilter = 'all' | 'unique' | 'distinct'

export function matchesStreak(
  streak: ReadonlyArray<{ char: string; isWin: boolean }>,
  filter: StreakFilter,
) {
  if (filter === 'all') return true

  // The loss that ends a streak can repeat a winning character.
  const wins = streak.filter((game) => game.isWin).map((game) => game.char)
  if (filter === 'unique') return new Set(wins).size === wins.length

  // A four-letter character code combines a two-letter species and class.
  return (
    new Set(wins.map((char) => char.slice(0, 2))).size === wins.length &&
    new Set(wins.map((char) => char.slice(2, 4))).size === wins.length
  )
}
