// Migrate local product images to Firebase Storage and seed/update Firestore
// Usage:
//   node scripts/migrate_products.mjs --sa ./serviceAccount.json --bucket <your-bucket> [--prefix products]
// Notes:
// - Requires: npm i -D firebase-admin
// - The script reads products from src/data/products.js and uploads their images from disk.
// - It creates/updates Firestore docs in collection 'products' (doc id = slug) and sets image to the public URL.

import fs from 'node:fs'
import path from 'node:path'
import admin from 'firebase-admin'

// Import local products (ESM). Image paths are like "/@fs/d:/jewelry/xxx.webp" in dev; we strip "/@fs/".
import { products as localProducts } from '../src/data/products.js'

function parseArgs() {
  const args = process.argv.slice(2)
  const opts = { prefix: 'products' }
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--sa') opts.sa = args[++i]
    else if (a === '--bucket') opts.bucket = args[++i]
    else if (a === '--project') opts.projectId = args[++i]
    else if (a === '--prefix') opts.prefix = args[++i]
  }
  return opts
}

function toLocalPath(devImagePath) {
  if (!devImagePath) return null
  if (devImagePath.startsWith('/@fs/')) return devImagePath.slice(5)
  // already a local absolute path?
  if (/^[A-Za-z]:\\/.test(devImagePath) || devImagePath.startsWith('/')) return devImagePath
  return null
}

function extnameFrom(p) {
  const ext = path.extname(p || '')
  return ext || '.webp'
}

async function main() {
  const { sa, bucket: bucketNameArg, projectId: projectIdArg, prefix } = parseArgs()
  if (!sa || !fs.existsSync(sa)) {
    console.error('Missing --sa <serviceAccount.json> (file not found)')
    process.exit(1)
  }

  const serviceAccount = JSON.parse(fs.readFileSync(sa, 'utf8'))
  const projectId = projectIdArg || serviceAccount.project_id

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: bucketNameArg || `${projectId}.appspot.com`,
    projectId,
  })

  const db = admin.firestore()
  const bucket = admin.storage().bucket()
  console.log(`Using project: ${projectId}`)
  console.log(`Using bucket: ${bucket.name}`)
  const results = []

  for (const p of localProducts) {
    const localPath = toLocalPath(p.image)
    if (!localPath || !fs.existsSync(localPath)) {
      console.warn(`Skip ${p.slug}: image not found at ${localPath}`)
      continue
    }

    const destPath = `${prefix}/${p.slug}${extnameFrom(localPath)}`
    console.log(`Uploading ${localPath} -> gs://${bucket.name}/${destPath}`)

    const [file] = await bucket.upload(localPath, {
      destination: destPath,
      gzip: false,
      metadata: {
        cacheControl: 'public, max-age=31536000, immutable',
        contentType: mimeFromExt(extnameFrom(localPath)),
      },
    })

    // Make public and get public URL
    await file.makePublic()
    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${encodeURIComponent(destPath)}`

    // Upsert Firestore doc
    const docRef = db.collection('products').doc(p.slug)
    await docRef.set(
      {
        name: p.name,
        slug: p.slug,
        category: p.category,
        price: p.price,
        image: publicUrl,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      },
      { merge: true }
    )

    console.log(`Seeded product '${p.slug}' with image ${publicUrl}`)
    results.push({ slug: p.slug, name: p.name, image: publicUrl, category: p.category, price: p.price })
  }

  // Write output mapping
  const outDir = path.resolve('scripts/output')
  fs.mkdirSync(outDir, { recursive: true })
  const outFile = path.join(outDir, 'products_seed_result.json')
  fs.writeFileSync(outFile, JSON.stringify({ projectId, bucket: bucket.name, products: results }, null, 2))
  console.log(`Wrote ${results.length} products to ${outFile}`)
  console.log('Done.')
}

function mimeFromExt(ext) {
  switch (ext.toLowerCase()) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg'
    case '.png':
      return 'image/png'
    case '.webp':
      return 'image/webp'
    default:
      return 'application/octet-stream'
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
