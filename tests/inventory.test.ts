import { strict as assert } from "node:assert"
import { test } from "node:test"
import { existsSync } from "node:fs"
import { items, portfolio } from "../src/content/items.ts"
import { changeFilter, move, pathFor, visibleItems, type Selection } from "../src/inventory.ts"
import { readRoute } from "../src/routes.ts"

const initial: Selection = { filter: "All", id: portfolio.id }
test("Each collectible has a unique, stable link, illustration and text", () => {
  assert.equal(new Set(items.map((item) => item.id)).size, items.length)
  for (const item of items) {
    assert.match(item.id, /^[a-z0-9-]+$/)
    assert.ok(existsSync(`public/art/${item.art}.webp`))
    assert.ok(existsSync(`public/art/${item.art}-144.webp`))
    assert.ok(item.tags.length && item.story.length && item.description)
    assert.equal(readRoute(pathFor(item)).item, item)
  }
})
test("Projects and personal items stay separate", () => {
  const projects = visibleItems("Project")
  assert.ok(projects.includes(portfolio))
  assert.ok(projects.every((item) => item.kind === "Project" && item.evidence))
  assert.ok(visibleItems("Personal").every((item) => item.kind === "Personal"))
})
test("Filters keep matching selections and replace excluded ones", () => {
  const personal = changeFilter(initial, "Personal")
  assert.notEqual(personal.id, initial.id)
  assert.equal(changeFilter(personal, "All").id, personal.id)
  assert.deepEqual(changeFilter(personal, "Project"), { filter: "Project", id: portfolio.id })
})
test("Previous and next wrap within the current filter", () => {
  const first = changeFilter(initial, "Personal")
  const last = move(first, -1)
  assert.equal(last, visibleItems("Personal").at(-1)?.id)
  assert.equal(move({ ...first, id: last }, 1), first.id)
})
test("Unknown URLs cannot reveal a different category or private content", () => {
  assert.equal(readRoute("#/items/vincent").section, "missing")
  assert.equal(readRoute("#/projects/unknown").section, "missing")
  assert.equal(readRoute("#/hire").section, "hire")
  assert.equal(readRoute("").section, "inventory")
})
