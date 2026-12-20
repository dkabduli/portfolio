import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import styles from '../App.module.css'
import s from './SliceFloodPage.module.css'
import recordings from '../data/sliceFlood.json'

const A = 'A'
const B = 'B'
const C = 'C'

// Queues are listed back to front: the last packet is the next one onto the link.
const SETUPS = [
  {
    id: 'idle',
    name: 'No flood',
    short: 'No flood',
    title: 'Nothing is in the way',
    text: 'With the passenger slice quiet, a safety ping goes out and back in about 1 ms.',
    queues: [{ label: 'Shared line', packets: [B] }],
  },
  {
    id: 'flat',
    name: 'Flood, one shared line',
    short: 'Shared line',
    title: 'Safety traffic waits behind the flood',
    text: 'Every slice joins the same line, first come, first served. The flood keeps that line full, so each safety ping waits for everything ahead of it.',
    queues: [{ label: 'Shared line', packets: [B, A, A, A, C, A, A, A, A, A, A, A] }],
  },
  {
    id: 'fqc',
    name: 'Flood, line kept short',
    short: 'Kept short',
    title: 'This is the change that matters',
    text: 'The link now takes turns between senders and drops some of the flood before a long line can form. It knows nothing about slices, and safety pings still get through in well under 1 ms.',
    queues: [
      { label: 'Heavy sender', packets: [A, A, A] },
      { label: 'Light sender', packets: [B] },
      { label: 'Light sender', packets: [C] },
    ],
  },
  {
    id: 'htb',
    name: 'Flood, a lane per slice',
    short: 'Lane per slice',
    title: 'Slicing adds a little more',
    text: 'Each slice gets its own short line and a reserved share of the link, and safety goes first. The typical ping improves slightly. The slowest 1% does not.',
    queues: [
      { label: 'Safety, first', packets: [B] },
      { label: 'Passengers', packets: [A, A, A] },
      { label: 'Operator', packets: [C] },
    ],
  },
]

const SLICES = [
  { id: 'a', name: 'Passengers' },
  { id: 'b', name: 'Safety' },
  { id: 'c', name: 'Operator' },
]

const byId = Object.fromEntries(SETUPS.map((setup) => [setup.id, setup]))
const START = 'flat'
const MAX_POINTS = 130
const PINGS_PER_TICK = 2
const TICK_MS = 100
const Y_MAX = 70
const Y_TICKS = [0, 20, 40, 60]
const PLOT = { height: 280, top: 30, right: 8, bottom: 14, left: 34 }

const ms = (value) => `${value < 10 ? value.toFixed(2) : value.toFixed(1)} ms`

function take(cursors, setup, count) {
  const { pings } = recordings[setup]
  return Array.from({ length: count }, () => {
    const i = cursors[setup] ?? 0
    cursors[setup] = (i + 1) % pings.length
    return { value: pings[i], setup }
  })
}

function PingChart({ setup }) {
  const reduceMotion = useReducedMotion()
  const cursors = useRef({})
  const frame = useRef(null)
  const [points, setPoints] = useState(() => take(cursors.current, START, MAX_POINTS))
  const [width, setWidth] = useState(700)
  const [onScreen, setOnScreen] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(null)
  const moving = !paused && !reduceMotion && onScreen && hover === null

  useEffect(() => {
    const resize = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    const seen = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    resize.observe(frame.current)
    seen.observe(frame.current)
    return () => {
      resize.disconnect()
      seen.disconnect()
    }
  }, [])

  // While the chart is standing still, a new choice fills half of it at once so the change still shows.
  useEffect(() => {
    if (!paused && !reduceMotion) return
    setPoints((current) =>
      current[current.length - 1].setup === setup ? current : [...current, ...take(cursors.current, setup, 22)].slice(-MAX_POINTS),
    )
  }, [setup, paused, reduceMotion])

  useEffect(() => {
    if (!moving) return undefined
    const timer = window.setInterval(() => {
      const next = take(cursors.current, setup, PINGS_PER_TICK)
      setPoints((current) => [...current, ...next].slice(-MAX_POINTS))
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [moving, setup])

  const plotWidth = Math.max(1, width - PLOT.left - PLOT.right)
  const plotHeight = PLOT.height - PLOT.top - PLOT.bottom
  const shown = points.slice(-Math.max(36, Math.min(MAX_POINTS, Math.floor(plotWidth / 6.5))))
  const x = (i) => PLOT.left + 4 + (i / (shown.length - 1)) * (plotWidth - 8)
  const y = (value) => PLOT.top + plotHeight * (1 - value / Y_MAX)

  // Stretches of pings recorded under the same setup, so each change gets a line and a name.
  const stretches = shown.reduce((list, point, i) => {
    if (!list.length || list[list.length - 1].setup !== point.setup) list.push({ setup: point.setup, from: i, to: i })
    else list[list.length - 1].to = i
    return list
  }, [])

  const onMove = (event) => {
    const left = event.clientX - event.currentTarget.getBoundingClientRect().left
    const i = Math.round(((left - PLOT.left - 4) / (plotWidth - 8)) * (shown.length - 1))
    setHover(Math.max(0, Math.min(shown.length - 1, i)))
  }
  const picked = hover === null ? null : shown[Math.min(hover, shown.length - 1)]

  return (
    <div>
      <div className={s.chartHead}>
        <p className={s.chartTitle}>Safety slice: time for each ping to go out and back, in milliseconds</p>
        {reduceMotion ? null : (
          <button type="button" className={s.pause} onClick={() => setPaused((value) => !value)}>
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
      <div ref={frame} className={s.plot}>
        <svg
          width={width}
          height={PLOT.height}
          role="img"
          aria-label={`Recorded safety pings. ${byId[setup].name}: typical ping ${ms(recordings[setup].stats.b.p50)}.`}
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
          onPointerUp={(event) => event.pointerType !== 'mouse' && setHover(null)}
          onPointerCancel={() => setHover(null)}
        >
          <rect width={width} height={PLOT.height} fill="transparent" />
          {Y_TICKS.map((tick) => (
            <g key={tick}>
              <line x1={PLOT.left} x2={width - PLOT.right} y1={y(tick)} y2={y(tick)} className={tick ? s.grid : s.baseline} />
              <text x={PLOT.left - 8} y={y(tick) + 4} textAnchor="end" className={s.tick}>
                {tick}
              </text>
            </g>
          ))}
          {stretches.map((stretch) => {
            const left = stretch.from ? (x(stretch.from - 1) + x(stretch.from)) / 2 : PLOT.left
            const name = byId[stretch.setup].short
            const fits = x(stretch.to) - left > name.length * 7.4 + 8
            return (
              <g key={`${stretch.setup}-${stretch.from}`}>
                {stretch.from ? <line x1={left} x2={left} y1={PLOT.top - 20} y2={y(0)} className={s.change} /> : null}
                {fits ? (
                  <text x={left + 6} y={PLOT.top - 8} className={s.stretch}>
                    {name}
                  </text>
                ) : null}
              </g>
            )
          })}
          {picked ? <line x1={x(hover)} x2={x(hover)} y1={PLOT.top} y2={y(0)} className={s.crosshair} /> : null}
          {shown.map((point, i) => (
            <circle key={i} cx={x(i)} cy={y(Math.min(point.value, Y_MAX))} r={picked && i === hover ? 5.5 : 3} className={s.dot} />
          ))}
        </svg>
        {picked ? (
          <p className={s.tooltip} style={{ left: Math.max(70, Math.min(width - 70, x(hover))) }}>
            <strong>{ms(picked.value)}</strong>
            <span>{byId[picked.setup].short}</span>
          </p>
        ) : null}
      </div>
    </div>
  )
}

function Queues({ setup }) {
  return (
    <figure className={s.queues}>
      <ul>
        {setup.queues.map((queue, i) => (
          <li key={`${setup.id}-${i}`}>
            <span className={s.queueLabel}>{queue.label}</span>
            <span className={s.packets} aria-hidden="true">
              {queue.packets.map((packet, j) => (
                <span key={j} className={packet === B ? s.safety : packet === C ? s.operator : s.passenger}>
                  {packet}
                </span>
              ))}
            </span>
            <span className={s.link} aria-hidden="true">
              →
            </span>
          </li>
        ))}
      </ul>
      <figcaption>
        Who is waiting for the link. <strong>A</strong> passengers, <strong>B</strong> safety, <strong>C</strong> operator. An
        illustration, not to scale.
      </figcaption>
    </figure>
  )
}

function Part({ title, children }) {
  return (
    <section className={styles.detailSection}>
      <h2 className={styles.detailSectionTitle}>{title}</h2>
      <div className={styles.writeupText}>{children}</div>
    </section>
  )
}

export default function SliceFloodPage({ projectHref, onProject, homeHref, onHome, resumeHref, onResume }) {
  const [active, setActive] = useState(START)
  const setup = byId[active]
  const safety = recordings[active].stats.b

  return (
    <div className={styles.detailPage}>
      <header className={styles.detailHeader}>
        <div className={styles.container}>
          <div className={styles.detailNav}>
            <a href={homeHref} className={styles.detailBackLink} onClick={onHome}>
              ← Back to portfolio
            </a>
            <div className={styles.detailActions}>
              <a href={resumeHref} className={styles.detailResumeLink} onClick={onResume}>
                Resume
              </a>
              <a href={projectHref} className={styles.detailResumeLink} onClick={onProject}>
                Capstone
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.detailMain}>
        <div className={styles.container}>
          <article className={`${styles.detailCard} ${styles.flat} ${s.page}`}>
            <p className={styles.detailLabel}>Interactive demo</p>
            <h1 className={styles.detailTitle}>Flood the 5G slice</h1>
            <p className={s.intro}>
              Passengers and station safety systems share one 50 Mbit/s link. The passengers flood it. Choose how the link
              handles its line and watch what happens to safety traffic. Every dot is a real ping from our capstone testbed.
            </p>

            <fieldset className={s.choices}>
              <legend>Choose a setup</legend>
              {SETUPS.map((item) => (
                <label key={item.id} className={item.id === active ? s.chosen : undefined}>
                  <input type="radio" name="setup" value={item.id} checked={item.id === active} onChange={() => setActive(item.id)} />
                  {item.name}
                </label>
              ))}
            </fieldset>

            <div className={s.board}>
              <PingChart setup={active} />
              <div className={s.side}>
                <div aria-live="polite">
                  <dl className={s.stats}>
                    <div>
                      <dt>Typical ping</dt>
                      <dd>{ms(safety.p50)}</dd>
                    </div>
                    <div>
                      <dt>Slowest 1%</dt>
                      <dd>{ms(safety.p99)} or more</dd>
                    </div>
                  </dl>
                  <h2 className={s.verdict}>{setup.title}</h2>
                  <p className={s.explain}>{setup.text}</p>
                </div>
                <Queues setup={setup} />
              </div>
            </div>

            <Part title="What we learned">
              <p>
                At first we credited slicing for protecting the safety traffic. Then we tested the step in between: one shared
                line, kept short, with no slicing at all. It took the typical ping from <strong>54.6 ms</strong> to{' '}
                <strong>0.64 ms</strong>. Adding a lane per slice only moved it to <strong>0.52 ms</strong>.
              </p>
              <p>
                Lanes matter more when several slices misbehave. In a separate test on the access link, with two slices flooding,
                they gave a typical ping of 0.69 ms against 0.96 ms without them.
              </p>
            </Part>

            <Part title="All the numbers">
              <table className={s.table}>
                <caption>Round-trip time in milliseconds, about 5,000 pings per slice for each setup</caption>
                <thead>
                  <tr>
                    <th scope="col">Slice</th>
                    <th scope="col">Typical</th>
                    <th scope="col">p95</th>
                    <th scope="col">p99</th>
                  </tr>
                </thead>
                {SETUPS.map((item) => (
                  <tbody key={item.id}>
                    <tr>
                      <th scope="rowgroup" colSpan={4}>
                        {item.name}
                      </th>
                    </tr>
                    {SLICES.map((slice) => {
                      const row = recordings[item.id].stats[slice.id]
                      return (
                        <tr key={slice.id} className={slice.id === 'b' ? s.safetyRow : undefined}>
                          <td>{slice.name}</td>
                          <td>{row.p50.toFixed(2)}</td>
                          <td>{row.p95.toFixed(2)}</td>
                          <td>{row.p99.toFixed(2)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                ))}
              </table>
            </Part>

            <Part title="How it was measured">
              <ul className={styles.detailBullets}>
                <li>
                  Recorded on December 9, 2026 on our server, with a full Free5GC core and a simulated radio. Each setup was its own
                  run; the chart joins them when you switch.
                </li>
                <li>
                  The chart replays the first 500 pings of each run, about four times faster than they were sent, then repeats. The
                  typical and slowest figures use the whole run.
                </li>
                <li>
                  The link has to be full for any of this to matter. At 200 Mbit/s the flood could not fill it, and the shared line
                  did as well as the lanes.
                </li>
                <li>
                  The shared line's delay depends on its buffer, which we set to hold 50 ms of traffic. A smaller one would delay
                  less and drop more.
                </li>
                <li>
                  Pings with no flood are slightly slower than with the two fixes. We have not confirmed why.
                </li>
                <li>
                  The capstone page quotes 56.8 ms to 0.52 ms. That is a later run on a 45 Mbit/s link, so its numbers differ a
                  little.
                </li>
              </ul>
            </Part>

            <p className={styles.writeupNext}>
              <a href={projectHref} onClick={onProject}>
                See the full 5G capstone project →
              </a>
            </p>
          </article>
        </div>
      </main>
    </div>
  )
}
