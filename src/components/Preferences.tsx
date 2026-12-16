import { X } from "lucide-react"
import { useLayoutEffect, useRef } from "react"
import { Portrait } from "./Character.tsx"

export type Modal = "portrait" | "settings"

export function Preferences({
  modal,
  close,
  reduce,
  toggle,
}: {
  modal: Modal
  close: () => void
  reduce: boolean
  toggle: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onClose={close} className={`dialog-${modal}`}>
      <div className="strip micro">
        <h2 id="dialog-title">
          {modal === "portrait" ? "Character concept" : "Interface settings"}
        </h2>
        <button type="button" aria-label="Close" onClick={() => ref.current?.close()}>
          <X />
        </button>
      </div>
      {modal === "portrait" ? (
        <>
          <Portrait />
          <p>
            Temporary AI-generated illustration of a fictional character. John’s appearance is still
            awaiting art direction.
          </p>
        </>
      ) : (
        <div className="options">
          <label>
            <input type="checkbox" checked={reduce} onChange={toggle} /> Reduce motion
          </label>
          <p>Your device’s reduced motion preference always takes priority.</p>
          <h3>Keyboard controls</h3>
          <dl>
            <div>
              <dt>Move between controls</dt>
              <dd>Tab</dd>
            </div>
            <div>
              <dt>Cycle focused slots</dt>
              <dd>← / →</dd>
            </div>
            <div>
              <dt>Select a slot</dt>
              <dd>Space</dd>
            </div>
            <div>
              <dt>Inspect a selected slot</dt>
              <dd>Enter</dd>
            </div>
            <div>
              <dt>Close this window</dt>
              <dd>Esc</dd>
            </div>
          </dl>
        </div>
      )}
    </dialog>
  )
}
