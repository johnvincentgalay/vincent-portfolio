import { readFileSync, writeFileSync } from "node:fs"

// Keep the notices alongside the version of each dependency included in the build.
const { dependencies } = JSON.parse(readFileSync("package.json", "utf8"))
const notices = [...Object.keys(dependencies), "scheduler"].map((name) => {
  const base = `node_modules/${name}`
  const { version } = JSON.parse(readFileSync(`${base}/package.json`, "utf8"))
  return `${name} ${version}\n\n${readFileSync(`${base}/LICENSE`, "utf8").trim()}`
})
writeFileSync("dist/third-party-notices.txt", `${notices.join("\n\n-----\n\n")}\n`)
