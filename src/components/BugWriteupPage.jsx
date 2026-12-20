import styles from '../App.module.css'
import { contactMethods } from '../data/contact'

const LINKEDIN_URL = contactMethods.find((item) => item.id === 'linkedin')?.href

const STAGES = [
  { part: 'WebConsole', result: 'Saved the new value without a warning', ok: true },
  { part: 'SMF (session manager)', result: 'Built the session', ok: true },
  { part: 'UPF (forwards the traffic)', result: 'Installed its rules', ok: true },
  { part: 'gNB (base station)', result: 'Refused the session', ok: false },
]

const LINKS = [
  { label: 'Bug report: smf #303', href: 'https://github.com/free5gc/smf/issues/303' },
  { label: 'Fix: smf #307', href: 'https://github.com/free5gc/smf/pull/307' },
  { label: 'Related: webconsole #259', href: 'https://github.com/free5gc/webconsole/issues/259' },
  { label: 'Related: smf #308', href: 'https://github.com/free5gc/smf/issues/308' },
]

function Part({ title, children }) {
  return (
    <section className={styles.detailSection}>
      <h2 className={styles.detailSectionTitle}>{title}</h2>
      <div className={styles.writeupText}>{children}</div>
    </section>
  )
}

function Code({ label, children }) {
  return (
    <pre className={styles.writeupCode} tabIndex={0} aria-label={label}>
      <code>{children}</code>
    </pre>
  )
}

export default function BugWriteupPage({ backHref, onBack, homeHref, onHome, resumeHref, onResume }) {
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
              <a href={LINKEDIN_URL} className={styles.detailResumeLink} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.detailMain}>
        <div className={styles.container}>
          <article className={`${styles.detailCard} ${styles.flat} ${styles.writeup}`}>
            <p className={styles.detailLabel}>Write-up</p>
            <h1 className={styles.detailTitle}>How we found a bug in free5GC</h1>
            <div className={styles.detailMeta}>
              <span>December 2026</span>
              <span>free5GC v4.3.0</span>
              <span>Fix submitted, in review</span>
            </div>

            <Part title="The short version">
              <p>
                free5GC is an open-source 5G core, the software that runs a mobile network behind the base stations. Its
                session manager keeps a list of traffic types that need a guaranteed bit rate. Nine were missing: the
                delay-critical ones, meant for things like industrial control and vehicle safety.
              </p>
              <p>
                Any session using one of those nine failed. I reported the bug and submitted a fix with a test. As of
                December 15, 2026, the fix is waiting for review.
              </p>
            </Part>

            <Part title="What broke">
              <p>
                Our capstone splits one 5G network into three slices. The safety slice needed low delay, so we changed its
                5QI, the number that tells a 5G network how to treat traffic, from <strong>9</strong> (best effort) to{' '}
                <strong>84</strong> (delay-critical). We changed nothing else. The other two slices came up and the safety
                slice did not.
              </p>
              <p>Three parts of the system accepted the change before the last one refused it:</p>
              <ol className={styles.writeupStages}>
                {STAGES.map((stage) => (
                  <li key={stage.part} className={stage.ok ? undefined : styles.writeupStageFailed}>
                    <strong>{stage.part}</strong>
                    <span>{stage.result}</span>
                  </li>
                ))}
              </ol>
              <p>The base station logged this:</p>
              <Code label="Base station error log">{`[ngap] [error] QoS flow[1] of PDU session[1] could not setup:
               GBR QoS information is missing for a GBR QoS flow`}</Code>
              <p>The message never mentions the 5QI, and it appears far from where the mistake was made.</p>
            </Part>

            <Part title="Our first explanation was wrong">
              <p>
                A guaranteed-bit-rate flow has to carry its bit rates. The subscriber record we were editing has no field for
                them, so we concluded that free5GC had nothing to send. We wrote it up as a design limit, not a bug, and moved
                the safety slice to 5QI 69, which worked.
              </p>
              <p>
                The missing field is real, but it was not the cause. That only became clear six days later, while preparing a
                report for the free5GC team and checking the claim against their source code.
              </p>
            </Part>

            <Part title="The actual cause">
              <p>The session manager decides whether a flow needs a guaranteed bit rate by looking its 5QI up in this list:</p>
              <Code label="Original Go code from free5GC">{`// Refer to TS 23.501 5.7.4
var standardGbr5QIs = map[int32]struct{}{
    1: {}, 2: {}, 3: {}, 4: {}, 65: {}, 66: {}, 67: {},
    75: {}, 71: {}, 72: {}, 73: {}, 74: {}, 76: {},
}`}</Code>
              <p>
                The 3GPP table that comment points to has two guaranteed-bit-rate groups. The list had all 13 values from the
                first and none of the nine from the second, <strong>82 to 90</strong>.
              </p>
              <p>
                So free5GC treated 84 as ordinary traffic and left the bit-rate section out of its message. The base station
                knew 84 needs that section, so it refused the session. free5GC had not run out of values to send. It never tried
                to send them.
              </p>
              <p>
                That made it bigger than our setup: the same list is used when another part of the core supplies correct bit
                rates, so those sessions would fail too.
              </p>
            </Part>

            <Part title="The fix">
              <Code label="Lines added by the fix">{`+   // Delay-critical GBR
+   82: {}, 83: {}, 84: {}, 85: {}, 86: {},
+   87: {}, 88: {}, 89: {}, 90: {},`}</Code>
              <p>
                The values are listed one by one, not as a range, because they have gaps and the standard keeps adding more. An
                early draft of the report had the list wrong too: it missed six values until it was checked against the current
                3GPP document.
              </p>
              <p>
                The pull request adds a test that builds the message for 5QI 84. It should match the existing test for 5QI 1
                except for a single byte, the 5QI itself. Without the fix, the test fails because the bit-rate section is
                missing.
              </p>
            </Part>

            <Part title="What is still open">
              <ul className={styles.detailBullets}>
                <li>The fix passes free5GC's test suite with the new test. We have not rebuilt our live core with it.</li>
                <li>
                  It does not make 5QI 84 work from a subscriber record, which still has nowhere to put bit rates. Those sessions
                  would now send zeros. I reported that separately.
                </li>
                <li>Our safety slice still runs on 5QI 69.</li>
              </ul>
            </Part>

            <Part title="What I took from it">
              <p>
                Our first explanation fit every log line we had, and it was still wrong. What settled it was reading the code
                that made the decision. I now check the source before I call something a limitation.
              </p>
            </Part>

            <div className={styles.projectDetailLinks}>
              {LINKS.map((link) => (
                <a key={link.href} href={link.href} className={styles.detailResumeLink} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
            <p className={styles.writeupNext}>
              <a href={backHref} onClick={onBack}>
                See the full 5G capstone project →
              </a>
            </p>
          </article>
        </div>
      </main>
    </div>
  )
}
