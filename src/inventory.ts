import { items, type Item } from "./content/items.ts"

export type Filter = "All" | Item["kind"]
export interface Selection {
  filter: Filter
  id: string
}

export function visibleItems(filter: Filter) {
  return items.filter((item) => filter === "All" || item.kind === filter)
}

export function changeFilter(current: Selection, filter: Filter): Selection {
  const visible = visibleItems(filter)
  const match = visible.find((item) => item.id === current.id) ?? visible[0]
  return match ? { filter, id: match.id } : current
}

export function move({ filter, id }: Selection, delta: -1 | 1) {
  const visible = visibleItems(filter)
  const index = visible.findIndex((item) => item.id === id)
  return visible[(index + delta + visible.length) % visible.length]?.id ?? id
}

export function pathFor(item: Item) {
  return `#/${item.kind === "Project" ? "projects" : "items"}/${item.id}`
}

export function number(value: number) {
  return String(value).padStart(2, "0")
}
