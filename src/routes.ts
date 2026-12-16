import { items, type Item } from "./content/items.ts"
import { pathFor } from "./inventory.ts"

export const sections = {
  inventory: "Inventory",
  skills: "Skill Tree",
  quests: "Quest Log",
  profile: "Profile",
} as const
export type Section = keyof typeof sections
type Route = { section: Section | "hire" | "missing"; item?: Item; title: string }

export function readRoute(hash: string): Route {
  if (!hash || hash === "#/") return { section: "inventory", title: sections.inventory }
  for (const [section, title] of Object.entries(sections)) {
    if (hash === `#/${section}`) return { section: section as Section, title }
  }
  if (hash === "#/hire") return { section: "hire", title: "Recruiter Mode" }
  const item = items.find((item) => pathFor(item) === hash)
  if (item) return { section: "inventory", item, title: item.name }
  return { section: "missing", title: "Page not found" }
}
