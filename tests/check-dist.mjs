import { readFileSync, readdirSync } from "node:fs"
import { strict as assert } from "node:assert"
import { gzipSync } from "node:zlib"
import { extname } from "node:path"

// Regression check only. Never put draft copy or private research in app inputs.
const withheld =
  /erental|eclean|rfid attendance|eco[- ]sync|patient tracker|mailto:|tel:\+|github\.com\/johnvincentgalay/i
const budget = { ".js": 120, ".css": 20, ".webp": 500 }
const sizes = { ".js": 0, ".css": 0, ".webp": 0 }
for (const file of readdirSync("dist", { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue
  const ext = extname(file.name)
  assert.ok(
    [".js", ".css", ".html", ".webp", ".svg", ".woff2", ".woff", ".txt"].includes(ext),
    file.name,
  )
  const source = readFileSync(`${file.parentPath}/${file.name}`)
  if (ext in sizes) sizes[ext] += ext === ".webp" ? source.length : gzipSync(source).length
  if ([".js", ".css", ".html", ".txt", ".svg"].includes(ext))
    assert.doesNotMatch(source.toString(), withheld, file.name)
}
assert.match(readFileSync("dist/index.html", "utf8"), /noindex/)
for (const [ext, size] of Object.entries(sizes)) {
  console.log(ext, Math.ceil(size / 1024), "/", budget[ext], "KiB")
  assert.ok(size > 0 && size <= budget[ext] * 1024, `Check ${ext} asset budget`)
}
