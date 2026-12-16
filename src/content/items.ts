import { profile } from "./profile.ts"

interface Collectible {
  id: string
  art: string
  name: string
  description: string
  category: string
  tags: readonly string[]
  story: readonly string[]
}

export interface Project extends Collectible {
  kind: "Project"
  status: "Prototype" | "In progress" | "Completed"
  evidence: string
}

export interface PersonalItem extends Collectible {
  kind: "Personal"
}

export type Item = Project | PersonalItem

export const portfolio: Project = {
  id: "vincent",
  kind: "Project",
  art: "terminal",
  name: "Vincent Portfolio",
  category: "Web application",
  status: "Prototype",
  description:
    "An RPG-inspired portfolio that turns my projects, interests and learning journey into an interactive inventory.",
  tags: ["React", "TypeScript", "Vite", "CSS"],
  story: [
    "How do you give someone a game to explore when they may only have a minute to read a profile? This prototype offers two ways in. Browse the inventory to discover stories or switch to Recruiter Mode for a short professional overview.",
    "Both views read the same profile. The inventory pairs each illustration with a text entry, and every item has a link you can open directly.",
  ],
  evidence:
    "Try filtering the inventory, selecting an item with the keyboard or opening the recruiter summary. These interactions are part of this prototype.",
}

export const items: readonly Item[] = [
  portfolio,
  {
    id: "laptop",
    kind: "Personal",
    art: "laptop",
    name: "Laptop",
    category: "Origin story",
    description:
      "One of my earliest memories of technology is playing games on a laptop. Programming came later, in college.",
    tags: ["Technology", "Learning"],
    story: [profile.origin[0], profile.origin[2]],
  },
  {
    id: "block",
    kind: "Personal",
    art: "block",
    name: "Command Block",
    category: "Origin story",
    description:
      "I used to take apart the logic of other players’ maps so I could rebuild the parts I liked for my friends.",
    tags: ["Curiosity", "Game mechanics"],
    story: [profile.origin[1], "That’s one of the reasons I like understanding how systems work."],
  },
  {
    id: "controller",
    kind: "Personal",
    art: "controller",
    name: "Game Controller",
    category: "Interest",
    description:
      "Video games got me interested in technology. Now I’m curious about what it takes to make one.",
    tags: ["Gaming", "Game development"],
    story: [profile.origin[0], profile.origin[1]],
  },
  {
    id: "tools",
    kind: "Personal",
    art: "tools",
    name: "Builder’s Toolkit",
    category: "Mindset",
    description:
      "A reminder to be resourceful, think through the problem and keep trying when the first idea doesn’t work.",
    tags: ["Problem-solving", "Perseverance"],
    story: [profile.approach, profile.origin[2]],
  },
  {
    id: "skillet",
    kind: "Personal",
    art: "skillet",
    name: "Chef’s Pan",
    category: "Interest",
    description: "I enjoy cooking and food. They’re two of my interests away from the screen.",
    tags: ["Cooking", "Food"],
    story: [profile.hobbies, profile.outlook],
  },
]
