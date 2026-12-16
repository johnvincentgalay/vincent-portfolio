import {
  Blocks,
  BriefcaseBusiness,
  ChevronRight,
  GraduationCap,
  IdCard,
  MapPin,
  Maximize,
} from "lucide-react"
import { profile } from "../content/profile.ts"

const portrait = {
  src: "/art/portrait.webp",
  alt: "Temporary character concept, a fictional creator wearing headphones against a mountain skyline.",
}

export function Portrait({ expand }: { expand?: () => void }) {
  return (
    <div className="portrait">
      <img
        src={portrait.src}
        srcSet="/art/portrait-360.webp 360w, /art/portrait-624.webp 624w, /art/portrait.webp 960w"
        sizes={
          expand
            ? "(max-width: 1020px) 34vw, (max-width: 1340px) 31vw, 400px"
            : "(max-width: 800px) 90vw, 720px"
        }
        width="960"
        height="640"
        alt={portrait.alt}
        fetchPriority="high"
      />
      {expand && (
        <button
          type="button"
          aria-label="Enlarge temporary character illustration"
          onClick={expand}
        >
          <Maximize size={17} />
        </button>
      )}
    </div>
  )
}

export function Dossier({ expand, onProfile }: { expand: () => void; onProfile: boolean }) {
  return (
    <aside className="panel dossier" aria-label="Character dossier">
      <div className="strip micro">
        <IdCard size={20} />
        Character dossier
        <span className="barcode" aria-hidden="true" />
      </div>
      <Portrait expand={expand} />
      <div className="identity">
        <h2>{profile.name}</h2>
        <div className="class-name micro">
          <Blocks size={17} />
          {profile.characterClass}
        </div>
        <dl className="facts">
          <div>
            <dt>
              <GraduationCap />
              <span>Education</span>
            </dt>
            <dd>
              {profile.shortDegree}
              <small>{profile.school}</small>
            </dd>
          </div>
          <div>
            <dt>
              <MapPin />
              <span>Hometown</span>
            </dt>
            <dd>{profile.hometown}</dd>
          </div>
          <div>
            <dt>
              <BriefcaseBusiness />
              <span>Seeking</span>
            </dt>
            <dd>
              {profile.work}
              <small>{profile.availability}</small>
            </dd>
          </div>
        </dl>
        <a href={onProfile ? "#/inventory" : "#/profile"} className="action view-profile">
          {onProfile ? "Return to inventory" : "View full profile"} <ChevronRight size={18} />
        </a>
      </div>
    </aside>
  )
}
