import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  ListFilter,
  Plus,
  ScanEye,
} from "lucide-react"
import { type KeyboardEvent, useRef } from "react"
import { items, type Item } from "../content/items.ts"
import {
  changeFilter,
  type Filter,
  move,
  number,
  pathFor,
  type Selection,
  visibleItems,
} from "../inventory.ts"

export function ItemArt({ item, thumbnail = false }: { item: Item; thumbnail?: boolean }) {
  return (
    <img
      width="320"
      height="320"
      fetchPriority={thumbnail ? "auto" : "high"}
      src={`/art/${item.art}${thumbnail ? "-144" : ""}.webp`}
      alt=""
    />
  )
}

function ItemInfo({ item, detail = false }: { item: Item; detail?: boolean }) {
  const Title = detail ? "h1" : "h2"
  return (
    <>
      <div className="classification micro">
        {item.kind} <span>/</span> {item.category}
      </div>
      <div className="item-title">
        <Title>{item.name}</Title>
        {item.kind === "Project" && <span className="status">{item.status}</span>}
      </div>
      <p>{item.description}</p>
      <ul className="tags" aria-label={item.kind === "Project" ? "Built with" : "Topics"}>
        {item.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </>
  )
}

export function Inventory({
  selection,
  select,
}: {
  selection: Selection
  select: (value: Selection) => void
}) {
  const visible = visibleItems(selection.filter)
  const active = visible.find((item) => item.id === selection.id)
  const slots = useRef(new Map<string, HTMLButtonElement>())
  if (!active) return null

  function cycle(delta: -1 | 1) {
    const id = move(selection, delta)
    select({ ...selection, id })
  }
  function onKey(event: KeyboardEvent<HTMLButtonElement>, item: Item) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault()
      const id = move({ ...selection, id: item.id }, event.key === "ArrowLeft" ? -1 : 1)
      select({ ...selection, id })
      slots.current.get(id)?.focus()
    } else if (event.key === "Enter" && item.id === selection.id) {
      event.preventDefault()
      window.location.hash = pathFor(item)
    }
  }
  // Keep stable item numbers across filters. Empty spaces are inert.
  const capacity = Math.max(12, Math.ceil(visible.length / 6) * 6)
  return (
    <div className="inventory">
      <div className="panel storage">
        <div className="storage-head">
          <h1>
            <span className="slashes" aria-hidden="true" />
            Inventory
          </h1>
          <span className="counter micro">
            {number(visible.length)} / {capacity} slots
          </span>
          <label className="filter">
            <ListFilter size={18} />
            <select
              aria-label="Filter inventory"
              value={selection.filter}
              onChange={(e) => select(changeFilter(selection, e.target.value as Filter))}
            >
              <option value="All">All items</option>
              <option value="Project">Projects</option>
              <option value="Personal">Personal</option>
            </select>
            <ChevronDown size={16} />
          </label>
        </div>
        <div className="slots">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${number(items.indexOf(item) + 1)} ${item.name}`}
              aria-pressed={item.id === active.id}
              aria-controls="inspection"
              ref={(node) => {
                if (node) slots.current.set(item.id, node)
                else slots.current.delete(item.id)
              }}
              className="slot"
              title={item.name}
              onClick={() => select({ ...selection, id: item.id })}
              onKeyDown={(e) => onKey(e, item)}
            >
              <span className="slot-index">{number(items.indexOf(item) + 1)}</span>
              <ItemArt item={item} thumbnail={item.id !== active.id} />
              {item.id === active.id && (
                <span className="check">
                  <Check size={13} strokeWidth={3} />
                </span>
              )}
            </button>
          ))}
          {Array.from({ length: capacity - visible.length }, (_, i) => i + visible.length).map(
            (slot) => (
              <span className="empty slot" key={slot} aria-hidden="true">
                <Plus size={18} />
              </span>
            ),
          )}
        </div>
      </div>
      <section id="inspection" className="panel inspector" aria-label="Selected item">
        <div className="strip micro">
          <Crosshair size={17} />
          Item inspection
          <span className="rule" />
          <span>ITM–{number(items.indexOf(active) + 1)}</span>
        </div>
        <div className="inspection-body">
          <div className="viewer">
            <div className="target" aria-hidden="true" />
            <div className="model" key={active.id}>
              <ItemArt item={active} />
            </div>
            {visible.length > 1 && (
              <>
                <button type="button" aria-label="Previous item" onClick={() => cycle(-1)}>
                  <ChevronLeft />
                </button>
                <button type="button" aria-label="Next item" onClick={() => cycle(1)}>
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
          <div className="summary">
            <div aria-live="polite" aria-atomic="true">
              <ItemInfo item={active} />
            </div>
            <a className="action primary" href={pathFor(active)}>
              <ScanEye size={20} />
              Inspect {active.kind === "Project" ? "project" : "item"}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export function Detail({ item }: { item: Item }) {
  return (
    <article className="panel page detail">
      <a className="back micro" href="#/inventory">
        <ArrowLeft size={17} />
        Back to inventory
      </a>
      <div className="detail-hero">
        <div className="viewer">
          <ItemArt item={item} />
        </div>
        <div>
          <ItemInfo item={item} detail />
        </div>
      </div>
      <h2>{item.kind === "Project" ? "Inside the prototype" : "Personal story"}</h2>
      {item.story.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {item.kind === "Project" && (
        <>
          <h2>Working features</h2>
          <p>{item.evidence}</p>
          <a className="action" href="#/hire">
            View recruiter summary
            <ArrowUpRight size={17} />
          </a>
        </>
      )}
      {item.kind === "Personal" && (
        <a className="action" href="#/profile">
          View character profile
          <ArrowUpRight size={17} />
        </a>
      )}
    </article>
  )
}
