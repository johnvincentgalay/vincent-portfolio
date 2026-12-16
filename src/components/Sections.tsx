import {
  ArrowLeft,
  ArrowRight,
  CodeXml,
  Database,
  Flag,
  Gamepad2,
  Network,
  Workflow,
  Waypoints,
} from "lucide-react"
import { useState } from "react"
import { items } from "../content/items.ts"
import { branches, profile, quests } from "../content/profile.ts"
import { pathFor } from "../inventory.ts"
import { ItemArt } from "./Inventory.tsx"

function PageTitle({ children }: { children: string }) {
  return (
    <h1>
      <span aria-hidden="true" className="slashes" />
      {children}
    </h1>
  )
}

function Education() {
  return (
    <p>
      {profile.degree}
      <br />
      {profile.institution} ({profile.school})
    </p>
  )
}

export function CharacterProfile() {
  return (
    <article className="panel page">
      <PageTitle>Character profile</PageTitle>
      <p>{profile.intro}</p>
      <h2>Education and hometown</h2>
      <Education />
      <p>My hometown is {profile.hometown}.</p>
      <h2>How I got started</h2>
      {profile.origin.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <h2>Outside the screen</h2>
      <p>{profile.hobbies}</p>
      <p>
        {profile.outlook} {profile.approach}
      </p>
      <h2>Personal values</h2>
      <p>{profile.values}</p>
      <a className="action" href="#/hire">
        Explore career interests <ArrowRight size={18} />
      </a>
    </article>
  )
}

const branchIcons = {
  software: CodeXml,
  data: Database,
  systems: Network,
  planning: Workflow,
  games: Gamepad2,
}

export function Skills() {
  const [active, setActive] = useState<(typeof branches)[number]>(branches[0])
  return (
    <section className="panel page">
      <PageTitle>Skill tree</PageTitle>
      <p>Select a branch to explore my interests and learning goals.</p>
      <div className="tree">
        <div className="root micro">
          <Waypoints />
          {profile.characterClass}
        </div>
        <div className="nodes">
          {branches.map((branch) => {
            const Icon = branchIcons[branch.id]
            return (
              <button
                type="button"
                key={branch.id}
                aria-pressed={active === branch}
                aria-controls="branch"
                onClick={() => setActive(branch)}
              >
                <Icon />
                <span>{branch.name}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="branch" id="branch" aria-live="polite" aria-atomic="true">
        <span className="micro">Area of interest</span>
        <h2>{active.name}</h2>
        <p>{active.note}</p>
      </div>
    </section>
  )
}

export function Quests() {
  return (
    <section className="panel page">
      <PageTitle>Quest log</PageTitle>
      <p>What I’m working toward in school, in my career and on my own time.</p>
      <ol className="quest-list">
        {quests.map((quest) => (
          <li key={quest.kind}>
            <Flag />
            <div>
              <span className="micro">{quest.kind}</span>
              <h2>{quest.name}</h2>
              <p>{quest.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Hire() {
  return (
    <article className="panel page hire">
      <a className="back micro" href="#/inventory">
        <ArrowLeft size={16} />
        Back to inventory
      </a>
      <h1>{profile.name}</h1>
      <p className="availability">
        {profile.work} · {profile.availability}
      </p>
      <p>{profile.intro}</p>
      <h2>Career interests</h2>
      <ul>
        {profile.interests.map((interest) => (
          <li key={interest}>{interest}</li>
        ))}
      </ul>
      <p>{profile.opportunities}</p>
      <h2>Education</h2>
      <Education />
      <h2>Project preview</h2>
      {items.map(
        (item) =>
          item.kind === "Project" && (
            <a key={item.id} href={pathFor(item)} className="project-link">
              <ItemArt item={item} thumbnail />
              <div>
                <strong>
                  {item.name} · {item.status}
                </strong>
                <p>{item.description}</p>
              </div>
              <ArrowRight />
            </a>
          ),
      )}
    </article>
  )
}

export function Missing() {
  return (
    <section className="panel page">
      <PageTitle>Page not found</PageTitle>
      <p>That section or item isn’t in the inventory.</p>
      <a href="#/inventory" className="action primary">
        Open inventory
        <ArrowRight size={17} />
      </a>
    </section>
  )
}
