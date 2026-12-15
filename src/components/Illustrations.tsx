/**
 * Drawings of the kind of systems Huygensoft builds. They are generic on purpose:
 * no manufacturer, model, client design or real data.
 */

export type IllustrationName = 'lockerBank' | 'architecture' | 'phoneUnlock' | 'dashboard';

const doors: [number, number, number, number][] = [
  // x, y, width, height of each closed door in the locker bank
  [52, 52, 84, 56], [52, 112, 84, 56], [52, 172, 84, 86], [52, 262, 84, 56],
  [144, 166, 92, 72], [144, 242, 92, 76],
  [244, 52, 84, 86], [244, 202, 84, 56], [244, 262, 84, 56],
];

function LockerBank() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="A bank of lockers with a touchscreen. Door 12 is open, and a phone beside it shows the message Door 12 open.">
      <rect className="ill-body" x="40" y="40" width="300" height="290" rx="6" />
      {doors.map(([x, y, w, h]) => <g key={`${x}-${y}`}><rect className="ill-door" x={x} y={y} width={w} height={h} rx="2" /><rect className="ill-detail" x={x + w - 16} y={y + h / 2 - 7} width="5" height="14" rx="2" /></g>)}
      {/* Touchscreen */}
      <rect className="ill-door" x="144" y="52" width="92" height="106" rx="2" />
      <rect className="ill-screen" x="154" y="62" width="72" height="56" rx="3" />
      <rect className="ill-accent" x="164" y="96" width="52" height="12" rx="2" />
      <rect className="ill-screen-line" x="164" y="74" width="40" height="5" rx="2" />
      <rect className="ill-screen-line" x="164" y="84" width="28" height="5" rx="2" />
      <rect className="ill-detail" x="176" y="130" width="28" height="18" rx="2" />
      {/* Open door 12 */}
      <rect className="ill-inside" x="244" y="142" width="84" height="56" rx="2" />
      <path className="ill-door ill-door--open" d="M328 142 L372 132 L372 208 L328 198 Z" />
      <text className="ill-label" x="250" y="160">12</text>
      {/* Phone */}
      <rect className="ill-phone" x="372" y="150" width="84" height="164" rx="12" />
      <rect className="ill-screen" x="380" y="166" width="68" height="132" rx="4" />
      <circle className="ill-accent" cx="414" cy="210" r="16" />
      <path className="ill-tick" d="M406 210 l6 6 l10 -12" />
      <text className="ill-screen-text" x="414" y="248" textAnchor="middle">Door 12</text>
      <text className="ill-screen-text" x="414" y="264" textAnchor="middle">open</text>
    </svg>
  );
}

function Box({ x, y, w, title, lines, strong }: { x: number; y: number; w: number; title: string; lines: string[]; strong?: boolean }) {
  return (
    <g>
      <rect className={strong ? 'ill-box ill-box--strong' : 'ill-box'} x={x} y={y} width={w} height={34 + lines.length * 18} rx="6" />
      <text className="ill-box-title" x={x + 14} y={y + 24}>{title}</text>
      {lines.map((line, index) => <text key={line} className="ill-box-text" x={x + 14} y={y + 44 + index * 18}>{line}</text>)}
    </g>
  );
}

function Architecture() {
  return (
    <svg viewBox="0 30 640 280" role="img" aria-label="Diagram. The locker controller opens locks and reads sensors. Software on the locker talks to it and, over the internet, to an online service. The online service connects to the phone app and the staff website. Requests such as open door 12 go to the locker, and reports such as door 12 closed come back.">
      <defs><marker id="ill-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path className="ill-arrowhead" d="M0 0 L10 5 L0 10 Z" /></marker></defs>
      <Box x={10} y={40} w={180} title="Locker controller" lines={['Locks and sensors']} />
      <Box x={10} y={180} w={180} title="Software on the locker" lines={['Screen, codes,', 'works offline']} />
      <Box x={250} y={110} w={150} title="Online service" lines={['Access codes,', 'records, alerts']} strong />
      <Box x={460} y={40} w={170} title="Phone app" lines={['Open, collect,', 'notices']} />
      <Box x={460} y={180} w={170} title="Staff website" lines={['Status, users,', 'alerts']} />
      <path className="ill-link" d="M100 92 V178" markerStart="url(#ill-arrow)" markerEnd="url(#ill-arrow)" />
      <path className="ill-link" d="M190 210 C220 210 220 150 248 150" markerStart="url(#ill-arrow)" markerEnd="url(#ill-arrow)" />
      <path className="ill-link" d="M400 140 C430 140 430 70 458 70" markerStart="url(#ill-arrow)" markerEnd="url(#ill-arrow)" />
      <path className="ill-link" d="M400 170 C430 170 430 210 458 210" markerStart="url(#ill-arrow)" markerEnd="url(#ill-arrow)" />
      <text className="ill-caption-text" x="226" y="232">Internet</text>
      <text className="ill-note" x="250" y="270">→ “Open door 12”</text>
      <text className="ill-note" x="250" y="292">← “Door 12 closed”</text>
    </svg>
  );
}

function PhoneUnlock() {
  return (
    <svg viewBox="0 0 420 320" role="img" aria-label="A phone held next to a locker door, showing an Unlock door 7 button.">
      <rect className="ill-body" x="30" y="20" width="200" height="290" rx="6" />
      <rect className="ill-door" x="44" y="34" width="172" height="120" rx="2" />
      <rect className="ill-door" x="44" y="162" width="172" height="134" rx="2" />
      <rect className="ill-detail" x="196" y="84" width="6" height="20" rx="2" />
      <rect className="ill-detail" x="196" y="218" width="6" height="20" rx="2" />
      <text className="ill-label ill-label--door" x="56" y="58">7</text>
      <rect className="ill-detail" x="150" y="48" width="40" height="28" rx="4" />
      <path className="ill-wave" d="M238 70 q14 12 0 24 M250 62 q22 20 0 40 M262 54 q30 28 0 56" />
      <rect className="ill-phone" x="280" y="40" width="110" height="220" rx="14" />
      <rect className="ill-screen" x="290" y="60" width="90" height="180" rx="4" />
      <text className="ill-screen-text" x="335" y="100" textAnchor="middle">Parcel ready</text>
      <rect className="ill-screen-line" x="304" y="112" width="62" height="6" rx="2" />
      <rect className="ill-screen-line" x="304" y="124" width="44" height="6" rx="2" />
      <rect className="ill-accent" x="300" y="180" width="70" height="30" rx="4" />
      <text className="ill-button-text" x="335" y="200" textAnchor="middle">Unlock 7</text>
    </svg>
  );
}

const doorStates = ['free', 'used', 'used', 'free', 'alert', 'used', 'used', 'free', 'used', 'used', 'free', 'used', 'free', 'used', 'used', 'used', 'free', 'used'] as const;

function Dashboard() {
  return (
    <svg viewBox="0 0 560 330" role="img" aria-label="Example management website. A grid of doors shows which are free, in use or left open too long, beside a list of alerts.">
      <rect className="ill-window" x="10" y="10" width="540" height="310" rx="8" />
      <rect className="ill-window-bar" x="10" y="10" width="540" height="34" rx="8" />
      <circle className="ill-detail" cx="32" cy="27" r="5" /><circle className="ill-detail" cx="50" cy="27" r="5" /><circle className="ill-detail" cx="68" cy="27" r="5" />
      <text className="ill-box-title" x="30" y="76">Example site</text>
      {doorStates.map((state, index) => (
        <g key={index}>
          <rect className={`ill-cell ill-cell--${state}`} x={30 + (index % 6) * 50} y={92 + Math.floor(index / 6) * 50} width="42" height="42" rx="3" />
          <text className="ill-cell-text" x={51 + (index % 6) * 50} y={118 + Math.floor(index / 6) * 50} textAnchor="middle">{index + 1}</text>
        </g>
      ))}
      <rect className="ill-cell ill-cell--free" x="30" y="252" width="14" height="14" rx="2" /><text className="ill-box-text" x="50" y="264">Free</text>
      <rect className="ill-cell ill-cell--used" x="100" y="252" width="14" height="14" rx="2" /><text className="ill-box-text" x="120" y="264">In use</text>
      <rect className="ill-cell ill-cell--alert" x="180" y="252" width="14" height="14" rx="2" /><text className="ill-box-text" x="200" y="264">Open too long</text>
      <text className="ill-box-title" x="350" y="76">Alerts</text>
      {['Door 5 open for 10 min', 'Unit 2 offline', 'Code used at door 9'].map((alert, index) => (
        <g key={alert}><rect className="ill-box" x="350" y={92 + index * 46} width="180" height="38" rx="4" /><text className="ill-box-text" x="362" y={116 + index * 46}>{alert}</text></g>
      ))}
    </svg>
  );
}

const drawings = { lockerBank: LockerBank, architecture: Architecture, phoneUnlock: PhoneUnlock, dashboard: Dashboard };

export function Illustration({ name, caption, className, english }: { name: IllustrationName; caption?: string; className?: string; english?: boolean }) {
  const Drawing = drawings[name];
  return (
    <figure className={className ? `illustration ${className}` : 'illustration'} {...(english ? { lang: 'en-GB', dir: 'ltr' } : {})}>
      <Drawing />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Small locker symbol for headings. */
export function LockerIcon() {
  return (
    <svg className="locker-icon" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="3" width="24" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 3v26M4 12h12M16 18h12" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v2M20 22v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
