// Update src/data/products.js image URLs using results from migrate_products.mjs
// Usage:
//   node scripts/update_local_dataset.mjs [--result scripts/output/products_seed_result.json]

import fs from 'node:fs'
import path from 'node:path'

function parseArgs() {
  const args = process.argv.slice(2)
  const opts = { result: 'scripts/output/products_seed_result.json' }
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--result') opts.result = args[++i]
  }
  return opts
}

const { result } = parseArgs()
if (!fs.existsSync(result)) {
  console.error(`Result JSON not found: ${result}. Run migrate_products.mjs first.`)
  process.exit(1)
}

const mapping = JSON.parse(fs.readFileSync(result, 'utf8'))
const urlBySlug = Object.fromEntries((mapping.products || []).map(p => [p.slug, p.image]))

const dataMod = await import(new URL('../src/data/products.js', import.meta.url))
const current = dataMod.products || []
const updated = current.map(p => ({ ...p, image: urlBySlug[p.slug] || p.image }))

const out = `// Local product catalog updated with Firebase Storage URLs.\n\nexport const products = ${JSON.stringify(updated, null, 2)}\n\nexport function bySlug(slug) {\n  return products.find(p => p.slug === slug)\n}\n\n`

const target = path.resolve('src/data/products.js')
fs.writeFileSync(target, out)
console.log(`Updated ${target} with ${Object.keys(urlBySlug).length} image URLs.`)
