import "@fontsource/rajdhani/latin-700.css"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-mono/latin-500.css"
import "./styles/base.css"
import "./styles/inventory.css"
import "./styles/sections.css"
import "./styles/compact.css"
import {
  ArrowUpRight,
  Backpack,
  BriefcaseBusiness,
  Globe,
  Keyboard,
  ScrollText,
  Settings,
  UserRound,
  Waypoints,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { createRoot } from "react-dom/client"
import { Dossier } from "./components/Character.tsx"
import { Detail, Inventory } from "./components/Inventory.tsx"
import { type Modal, Preferences } from "./components/Preferences.tsx"
import { CharacterProfile, Hire, Missing, Quests, Skills } from "./components/Sections.tsx"
import { portfolio } from "./content/items.ts"
import { profile } from "./content/profile.ts"
import type { Selection } from "./inventory.ts"
import { readRoute, type Section, sections } from "./routes.ts"

const icons = { inventory: Backpack, skills: Waypoints, quests: ScrollText, profile: UserRound }

function Clock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  return (
    <span className="clock micro" title="Local time in the Philippines">
      <Globe size={16} />{" "}
      {time.toLocaleTimeString("en-US", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
      })}{" "}
      PHT
    </span>
  )
}

function App() {
  const [route, navigate] = useState(() => readRoute(location.hash))
  const [modal, setModal] = useState<Modal>()
  const [reduce, toggleReduce] = useState(false)
  const [selection, select] = useState<Selection>({
    filter: "All",
    id: route.item?.id ?? portfolio.id,
  })
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    function followLink() {
      const next = readRoute(location.hash)
      setModal(undefined)
      navigate(next)
      if (next.item)
        select((previous) =>
          previous.id === next.item?.id
            ? previous
            : { filter: "All", id: next.item?.id ?? portfolio.id },
        )
    }
    window.addEventListener("hashchange", followLink)
    return () => window.removeEventListener("hashchange", followLink)
  }, [])
  const initial = useRef(true)
  useEffect(() => {
    document.title = `${route.title} · ${profile.name} — VINCENT`
    if (initial.current) {
      initial.current = false
      return
    }
    main.current?.focus({ preventScroll: true })
    if (matchMedia("(max-width: 760px)").matches && route.section !== "hire") {
      main.current?.scrollIntoView({ block: "start" })
    } else window.scrollTo(0, 0)
  }, [route])

  const hire = route.section === "hire"
  return (
    <div className="app" data-reduce={reduce}>
      <button
        type="button"
        className="skip"
        onClick={() => {
          main.current?.focus()
          main.current?.scrollIntoView()
        }}
      >
        Skip to content
      </button>
      <header>
        <div className="mast frame">
          <a href="#/inventory" className="brand">
            <img src="/mark.svg" alt="" width="50" height="46" />
            Vincent
          </a>
          <span className="build micro">Build in progress</span>
          <span className="open">
            <span className="led" />
            Open to work
          </span>
          <a className="action recruiter" href={hire ? "#/inventory" : "#/hire"}>
            {hire ? <Backpack size={19} /> : <BriefcaseBusiness size={19} />}
            {hire ? "RPG mode" : "Recruiter mode"} <ArrowUpRight size={18} />
          </a>
          <button
            type="button"
            className="gear"
            aria-label="Interface settings"
            onClick={() => setModal("settings")}
          >
            <Settings size={21} />
          </button>
        </div>
        {!hire && (
          <div className="nav-bar">
            <nav className="frame" aria-label="Portfolio">
              {(Object.keys(sections) as Section[]).map((id) => {
                const Icon = icons[id]
                return (
                  <a
                    key={id}
                    href={`#/${id}`}
                    aria-current={route.section === id ? "page" : undefined}
                  >
                    <Icon size={20} />
                    {sections[id]}
                  </a>
                )
              })}
              <Clock />
            </nav>
          </div>
        )}
      </header>
      <div className={hire ? "frame professional" : "frame layout"}>
        {!hire && (
          <Dossier expand={() => setModal("portrait")} onProfile={route.section === "profile"} />
        )}
        <main ref={main} tabIndex={-1} aria-label={route.title}>
          {route.section === "inventory" &&
            (route.item ? (
              <Detail item={route.item} />
            ) : (
              <Inventory selection={selection} select={select} />
            ))}
          {route.section === "skills" && <Skills />}
          {route.section === "profile" && <CharacterProfile />}
          {route.section === "quests" && <Quests />}
          {hire && <Hire />}
          {route.section === "missing" && <Missing />}
        </main>
      </div>
      <footer className="frame">
        <span className="author">
          <img src="/mark.svg" width="22" height="20" alt="" />© {profile.name}
        </span>
        <span className="rule" />
        {!hire && (
          <button type="button" onClick={() => setModal("settings")}>
            <Keyboard size={18} />
            Keyboard controls
          </button>
        )}
        <span className="version micro">v0.1.0</span>
      </footer>
      {modal && (
        <Preferences
          modal={modal}
          close={() => setModal(undefined)}
          reduce={reduce}
          toggle={() => toggleReduce(!reduce)}
        />
      )}
    </div>
  )
}
const root = document.getElementById("root")
if (root) createRoot(root).render(<App />)
