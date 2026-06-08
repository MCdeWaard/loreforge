// Renders a forged record according to its kind.

function NpcBody({ d }) {
  return (
    <>
      <p className="look">{d.look}</p>
      <dl>
        <Row label="Want" value={d.want} />
        <Row label="Secret" value={d.secret} />
        <Row label="Voice / quirk" value={d.voice} />
        <Row label="Knot" value={d.knot} />
        <Row label="Mechanical" value={d.mechanical} />
      </dl>
    </>
  )
}

function LocationBody({ d }) {
  return (
    <>
      <p className="atmosphere">{d.atmosphere}</p>
      <dl>
        <Row label="Sensory hook" value={d.sensoryHook} />
        <Row label="Danger" value={d.danger} />
        <Row label="Discovery" value={d.discovery} />
        <Row label="Person" value={d.person} />
      </dl>
      <h4 className="subhead">Story hooks</h4>
      <ul className="hooks">
        {d.hooks.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
    </>
  )
}

function RumorBody({ d }) {
  return (
    <ul className="rumors">
      {d.rumors.map((r, i) => (
        <li key={i}>
          <p className="rumor-text">&ldquo;{r.rumor}&rdquo;</p>
          <p className="rumor-meta">
            <span className="src">{r.source}</span>
          </p>
          <p className="rumor-truth">
            <span className="dm">DM</span> {r.truth}
          </p>
        </li>
      ))}
    </ul>
  )
}

function HandoutBody({ d }) {
  return (
    <>
      <span className="doc-type">{d.type}</span>
      <pre className="handout">{d.body}</pre>
    </>
  )
}

function Row({ label, value }) {
  return (
    <div className="row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

const BODIES = {
  npc: NpcBody,
  location: LocationBody,
  rumor: RumorBody,
  handout: HandoutBody,
}

export default function RecordCard({ record, actions }) {
  const Body = BODIES[record.kind]
  // For NPCs, show the title (role) as a subtitle under the name.
  const role = record.kind === 'npc' ? record.data.title : null

  return (
    <article className="card">
      <header className="card-head">
        <h2>
          {record.icon} {record.title}
        </h2>
        {role && <p className="role">{role}</p>}
        {actions}
      </header>
      <Body d={record.data} />
    </article>
  )
}
