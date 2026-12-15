import styles from './ExperienceVisuals.module.css'

const BASE = import.meta.env.BASE_URL
const SAMPLE = 'Recreated with sample data.'

function Figure({ children, caption }) {
  return (
    <figure className={styles.figure}>
      {children}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

function Photo({ name, alt, width, height, className }) {
  return <img src={`${BASE}images/${name}`} alt={alt} width={width} height={height} className={`${styles.photo} ${className || ''}`} />
}

function Facts({ items }) {
  return (
    <ul className={styles.facts}>
      {items.map(([value, label]) => (
        <li key={label}>
          <strong>{value}</strong> {label}
        </li>
      ))}
    </ul>
  )
}

function Flow({ steps, highlight, children }) {
  return (
    <div className={styles.frame}>
      <ol className={styles.flow} style={{ '--steps': steps.length }}>
        {steps.map((step) => (
          <li key={step} className={step === highlight ? styles.highlight : undefined}>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      {children}
    </div>
  )
}

function SampleTable({ head, rows, label }) {
  return (
    <table className={styles.table} aria-label={label}>
      <thead>
        <tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>{row.map((cell, i) => <td key={head[i]}>{cell}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

function Story({ title, text, children, flip }) {
  return (
    <section className={`${styles.story} ${flip ? styles.flip : ''}`}>
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {children}
    </section>
  )
}

function LanVisuals() {
  return (
    <>
      <Figure caption="My desk during the switch upgrades. Screens, whiteboard and labels are blurred.">
        <Photo name="lan-switch-upgrade.webp" width="1024" height="768" className={styles.wide} alt="A cubicle filled with boxed network switches, with a switch on top of the stack beside two monitors" />
      </Figure>
      <Facts items={[['50+', 'switches upgraded'], ['10+', 'sites documented'], ['~40%', 'faster calls during incidents']]} />
      <Story title="Upgrading 50+ switches with a script" text="Doing this by hand meant a technician at every switch. I wrote Linux scripts that pushed the new firmware, checked the version and logged the result for security sign-off.">
        <div className={`${styles.frame} ${styles.fanout}`} role="img" aria-label="One script upgrades the switches at several sites, and each one is checked">
          <span className={styles.source}>Script</span>
          <ul>
            {['Site A', 'Site B', 'Site C'].map((site) => (
              <li key={site}><span>{site} switches</span><b>✓ checked</b></li>
            ))}
          </ul>
        </div>
      </Story>
      <Story flip title="One clear page for every site" text="Drawings, subnets and device lists were scattered across shared folders. I put them on one page per site, and technicians adopted it as their reference.">
        <div className={styles.frame} role="img" aria-label="A site page with a network layout, a subnet table and a device list">
          <div className={styles.sheet}>
            <div>
              <span>Network layout</span>
              <svg viewBox="0 0 190 110" aria-hidden="true">
                <path d="M95 30v25M35 78V55h120v23" />
                <rect x="60" y="2" width="70" height="28" className={styles.fill} />
                <rect x="2" y="78" width="66" height="28" />
                <rect x="122" y="78" width="66" height="28" />
              </svg>
            </div>
            <div><span>Subnets</span><i /><i /><i /></div>
            <div><span>Devices</span><i /><i /><i /></div>
          </div>
        </div>
      </Story>
    </>
  )
}

function NetDevOpsVisuals() {
  return (
    <>
      <section className={styles.section}>
        <h2>Stopping bad deployments early</h2>
        <Figure caption="Each stage checks device health before moving on. Problems are now caught in minutes instead of hours.">
          <Flow steps={['Code change', 'Dev', 'Staging', 'Production']}>
            <p className={styles.gate}><span aria-hidden="true"><i>↑</i><i>↑</i><i>↑</i></span>Zabbix: are the devices healthy?</p>
          </Flow>
        </Figure>
      </section>
      <div className={styles.pair}>
        <section>
          <SampleTable label="Sample device health check" head={['Device', 'Status', 'CPU']} rows={[['sample-sw-01', 'Healthy', '18%'], ['sample-sw-02', <b key="s">Needs attention</b>, '91%'], ['sample-rtr-01', 'Healthy', '24%']]} />
          <h2>75+ devices watched automatically</h2>
          <p>Including outside office hours. {SAMPLE}</p>
        </section>
        <section>
          <SampleTable label="Sample GitLab account audit" head={['Account', 'Last active', 'Action']} rows={[['sample.user1', '14 months ago', 'Deactivate'], ['sample.user2', 'Yesterday', 'Keep'], ['sample.user3', '9 months ago', 'Deactivate']]} />
          <h2>132 inactive accounts found</h2>
          <p>Across all of GitLab. {SAMPLE}</p>
        </section>
      </div>
    </>
  )
}

const PLAYBOOK = ['Create OpenSSL config', 'Generate private key', 'Generate certificate request']

function PlaybookRun() {
  return (
    <Figure caption={`Certificate requests took 20 to 30 minutes by hand. Now they take under 2. ${SAMPLE}`}>
      <pre className={styles.terminal} tabIndex={0} aria-label="Sample Ansible run">
        {'$ ansible-playbook certificate_request.yml\n\n'}
        {PLAYBOOK.map((task) => (
          <span key={task}>{`TASK [${task}]\n`}<em>{'changed: [sample-server-01]\n\n'}</em></span>
        ))}
        <b>{'sample-server-01 : ok=3 changed=3 failed=0'}</b>
      </pre>
    </Figure>
  )
}

function IntakeDashboard() {
  return (
    <Figure caption={`The request dashboard, simplified. ${SAMPLE}`}>
      <div className={styles.app}>
        <p><b>Requests</b><span>English / Français</span></p>
        <SampleTable label="Sample request dashboard" head={['Request', 'Status', 'Due']} rows={[['Sample Building A', 'In review', 'Friday'], ['Sample Building B', <b key="s">Overdue</b>, 'Last Monday'], ['Sample Campus C', 'Procurement', 'In 2 weeks'], ['Sample Building D', 'Complete', 'Done']]} />
      </div>
    </Figure>
  )
}

function InfrastructureVisuals() {
  return (
    <>
      <section className={styles.section}>
        <h2>From spreadsheet to tracked request</h2>
        <Figure caption="The main stages. Every request now follows the same path, with a record of who changed what, instead of living in Excel.">
          <Flow highlight="In review" steps={['Submitted', 'In review', 'Procurement', 'Implementation', 'Complete']} />
        </Figure>
      </section>
      <div className={styles.pair}>
        <section>
          <ol className={styles.steps}>
            <li><b>Email arrives</b><span>Shared mailbox</span></li>
            <li><b>Ticket created</b><span>Sent to the right owner</span></li>
            <li><b>Team notified</b><span>Message in Teams</span></li>
          </ol>
          <h2>Emails that become tickets</h2>
          <p>A Python service replaced sorting the mailbox by hand.</p>
        </section>
        <section>
          <SampleTable label="DocuSeal records moved" head={['Moved', 'Count', 'Check']} rows={[['Templates', '120', '✓ matched'], ['Completed documents', '251', '✓ matched'], ['Stored files', '494', '✓ matched']]} />
          <h2>Two platforms moved, no data lost</h2>
          <p>DocuSeal counts shown. n8n moved with its 7 active workflows.</p>
        </section>
      </div>
    </>
  )
}

function UmmahVisuals() {
  const built = [
    ['Company sign-up to job post', 'Registration, admin review and publishing, built end to end.'],
    ['Listings that fill themselves', 'Jobs come from company hiring systems, and apps from the App Store.'],
    ['Finding the right one', 'Events shown in your own time zone, and jobs filtered by experience.'],
  ]
  return (
    <>
      <Figure caption="The live site: a directory of Muslim-built products, jobs and events.">
        <div className={styles.gallery}>
          <Photo name="4ummah-home.webp" width="1500" height="754" alt="4Ummah homepage with the headline Digital home of the Muslim ecosystem and a wall of app icons" />
          <Photo name="4ummah-jobs.webp" width="1100" height="558" alt="4Ummah jobs page with a grid of open roles" />
          <Photo name="4ummah-events.webp" width="1100" height="558" alt="4Ummah events page with upcoming events" />
        </div>
      </Figure>
      <section className={styles.section}>
        <h2>What I built</h2>
        <div className={styles.built}>
          {built.map(([title, text]) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>
    </>
  )
}

const PAGES = {
  '4ummah-software-developer': { Body: UmmahVisuals },
  'infrastructure-dev-intern': {
    intro: 'I built the app that replaced a spreadsheet for wireless requests, and automated the ticket work around it.',
    Hero: IntakeDashboard,
    Body: InfrastructureVisuals,
  },
  'netdevops-intern': {
    intro: 'I automated the checks, certificates and deployments that the network operations team relied on every day.',
    Hero: PlaybookRun,
    Body: NetDevOpsVisuals,
  },
  'lan-operations-technician': { Body: LanVisuals },
}

// `children` is the page's title block, so it can sit beside the hero picture.
export default function ExperienceVisuals({ slug, children }) {
  const { intro, Hero, Body } = PAGES[slug]
  return (
    <>
      {Hero ? (
        <div className={styles.hero}>
          <div>{children}<p className={styles.intro}>{intro}</p></div>
          <Hero />
        </div>
      ) : children}
      <Body />
    </>
  )
}

export function ExperienceDetails({ items, renderText }) {
  return (
    <section className={styles.section}>
      <h2>The details</h2>
      {items.map((item) => (
        <article key={item.title} className={styles.detail}>
          <h3>{item.title}</h3>
          <div>
            <p>{renderText(item.text)}</p>
            {item.bullets ? <ul>{item.bullets.map((bullet) => <li key={bullet}>{renderText(bullet)}</li>)}</ul> : null}
          </div>
        </article>
      ))}
    </section>
  )
}
