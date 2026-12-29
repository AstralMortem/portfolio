import assert from 'node:assert/strict'
import { test } from 'node:test'
import { matchRequest, requests } from '../utils/match.ts'

test('the closest product that is protected enough comes first', () => {
  assert.deepEqual(requests.map(r => matchRequest(r)[0]!.product.sku), ['PANEL-600 A', 'BAY-150', 'STREET-50'])
})

test('too little protection rejects a product, however close the rest is', () => {
  const low = matchRequest(requests[1]!).find(m => m.product.sku === 'BAY-150 IP54')!
  assert.equal(low.rejected, true)
  assert.equal(low.score, 0)
})

test('a stricter requirement changes the winner', () => {
  assert.equal(matchRequest({ ...requests[0]!, ip: 44 })[0]!.product.sku, 'PANEL-600 B')
})
