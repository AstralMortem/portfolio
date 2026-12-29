// A small version of rule-based catalogue matching, with invented products.
export type Request = { id: string, use: Use, lumens: number, ip: number, cct: number }
export type Product = { sku: string, use: Use, lumens: number, ip: number, cct: number, price: number }
export type Use = 'office' | 'warehouse' | 'outdoor'
export type Reason = { key: 'ip' | 'lumens' | 'cct', ok: boolean, have: number, want: number }
export type Match = { product: Product, score: number, rejected: boolean, reasons: Reason[] }

export const requests: Request[] = [
  { id: 'office', use: 'office', lumens: 4000, ip: 20, cct: 4000 },
  { id: 'warehouse', use: 'warehouse', lumens: 20000, ip: 65, cct: 4000 },
  { id: 'outdoor', use: 'outdoor', lumens: 6000, ip: 66, cct: 3000 }
]

export const catalogue: Product[] = [
  { sku: 'PANEL-600 A', use: 'office', lumens: 4100, ip: 20, cct: 4000, price: 38 },
  { sku: 'PANEL-600 B', use: 'office', lumens: 3400, ip: 44, cct: 3000, price: 31 },
  { sku: 'LINE-1200', use: 'office', lumens: 5200, ip: 20, cct: 4000, price: 54 },
  { sku: 'BAY-150', use: 'warehouse', lumens: 21000, ip: 65, cct: 4000, price: 129 },
  { sku: 'BAY-100', use: 'warehouse', lumens: 14000, ip: 65, cct: 5000, price: 96 },
  { sku: 'BAY-150 IP54', use: 'warehouse', lumens: 20500, ip: 54, cct: 4000, price: 104 },
  { sku: 'STREET-50', use: 'outdoor', lumens: 6200, ip: 66, cct: 3000, price: 87 },
  { sku: 'STREET-80', use: 'outdoor', lumens: 9600, ip: 66, cct: 4000, price: 112 },
  { sku: 'FLOOD-50', use: 'outdoor', lumens: 5900, ip: 65, cct: 3000, price: 49 }
]

/** Protection below the request rejects a product; light output and colour lower its score. */
export function matchRequest(want: Request, products = catalogue): Match[] {
  return products
    .filter(product => product.use === want.use)
    .map((product) => {
      const gap = Math.abs(product.lumens - want.lumens) / want.lumens
      const cctOk = product.cct === want.cct
      const rejected = product.ip < want.ip
      const score = rejected ? 0 : Math.max(0, Math.round(100 - gap * 100 - (cctOk ? 0 : 15)))
      const reasons: Reason[] = [
        { key: 'ip', ok: !rejected, have: product.ip, want: want.ip },
        { key: 'lumens', ok: gap <= 0.1, have: product.lumens, want: want.lumens },
        { key: 'cct', ok: cctOk, have: product.cct, want: want.cct }
      ]
      return { product, score, rejected, reasons }
    })
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
}
