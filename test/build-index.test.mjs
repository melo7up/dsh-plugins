import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { validateMarketIndex } from '../scripts/build-index.mjs'

test('index.json is a valid format-1 catalog containing the configured plugins', () => {
  const index = JSON.parse(readFileSync(new URL('../index.json', import.meta.url), 'utf8'))
  validateMarketIndex(index)
  const names = index.plugins.map((p) => p.name)
  assert.ok(names.includes('dsh-wait-reply'))
  assert.ok(names.includes('dsh-token-usage-stats'))
  assert.ok(names.includes('dsh-git-change'))
  for (const plugin of index.plugins) {
    assert.ok(plugin.title?.en && plugin.title?.zh)
    assert.ok(plugin.icon?.startsWith('data:image/svg+xml;base64,'))
    assert.ok(plugin.versions.length >= 1)
  }
})

test('validateMarketIndex rejects invalid commit SHA and missing en title', () => {
  assert.throws(() => validateMarketIndex({
    format: 1,
    title: { zh: '只有中文' },
    plugins: [],
  }), /en/)

  assert.throws(() => validateMarketIndex({
    format: 1,
    title: { en: 'Test' },
    plugins: [{
      name: 'demo',
      versions: [{
        version: '1.0.0',
        publishTimestamp: 1700000000,
        source: { type: 'git', url: 'https://github.com/a/b', commit: 'bad-sha' },
      }],
    }],
  }), /40-hex-digit SHA/)
})
