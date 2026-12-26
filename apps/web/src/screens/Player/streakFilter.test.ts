import { describe, expect, test } from 'vitest'
import { matchesStreak } from './streakFilter'

const win = (char: string) => ({ char, isWin: true })

describe('player streak filters', () => {
  test('the default includes repeated wins', () => {
    const streak = [win('MiFi'), win('DEWz'), win('MiFi')]
    expect(matchesStreak(streak, 'all')).toBe(true)
    expect(matchesStreak(streak, 'unique')).toBe(false)
    expect(matchesStreak(streak, 'distinct')).toBe(false)
  })

  test.each(['MiBe', 'DEFi'])(
    'distinguishes a unique combo from a reused species or class (%s)',
    (char) => {
      const streak = [win('MiFi'), win(char)]
      expect(matchesStreak(streak, 'unique')).toBe(true)
      expect(matchesStreak(streak, 'distinct')).toBe(false)
    },
  )

  test('ignores the streak breaker in both filters', () => {
    const active = [win('MiFi'), win('DEWz')]
    const broken = [...active, { char: 'MiFi', isWin: false }]
    for (const streak of [active, broken]) {
      expect(matchesStreak(streak, 'unique')).toBe(true)
      expect(matchesStreak(streak, 'distinct')).toBe(true)
    }
  })
})
