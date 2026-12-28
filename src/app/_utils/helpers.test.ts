import assert from 'node:assert/strict'
import test from 'node:test'
import { truncateString } from './helpers'

test('keeps text that fits and preserves the existing ASCII cutoff', () => {
  assert.equal(truncateString('a😀', 3), 'a😀')
  assert.equal(truncateString('abcdef', 5), 'ab...')
  assert.equal(truncateString('ab😀xyz', 7), 'ab😀xyz')
  assert.equal(truncateString('ab😀xyz!', 7), 'ab😀...')
})

test('does not split an emoji at the mobile chat title cutoff', () => {
  const prefix = 'a'.repeat(14)
  assert.equal(truncateString(prefix + '😀report', 18), prefix + '...')
})

for (const cluster of ['e\u0301', 'ب\u0650', '🇵🇰', '👩🏽‍💻']) {
  test(`keeps ${cluster} intact at every cutoff`, () => {
    const text = 'ab' + cluster + 'report'
    for (let i = 1; i < cluster.length; i++) {
      assert.equal(truncateString(text, 2 + i + 3), 'ab...')
    }
    const limit = 2 + cluster.length + 3
    assert.equal(truncateString(text, limit), 'ab' + cluster + '...')
  })
}

test('keeps the suffix within short limits', () => {
  assert.equal(truncateString('report', 0), '')
  assert.equal(truncateString('report', 2), '..')
  assert.equal(truncateString('report', 3), '...')
})
