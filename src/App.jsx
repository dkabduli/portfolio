import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { LazyMotion, domAnimation, motion, AnimatePresence, useReducedMotion, useScroll, useSpring, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { contactMethods } from './data/contact'
import styles from './App.module.css'
import CareerStack from './components/CareerStack'
import ProjectCarousel from './components/ProjectCarousel'
import SkillsToolbox from './components/SkillsToolbox'
import ResumePage from './components/ResumePage'
import GithubActivity from './components/GithubActivity'
import BugWriteupPage from './components/BugWriteupPage'
import ExperienceVisuals, { ExperienceDetails } from './components/ExperienceVisuals'
import { EXPERIENCE_DETAILS } from './data/experienceDetails'
import { BUG_WRITEUP_PATH, SLICE_DEMO_PATH, metaForRoute } from './data/pageMeta'
import { getDetailRoute, isPlainClick, routeHref } from './routes'

const SliceFloodPage = lazy(() => import('./components/SliceFloodPage'))

const BASE = import.meta.env.BASE_URL || '/'
const RESUME_URL = `${BASE}resume/Resume.pdf`
const RESUME_PAGE_HREF = routeHref('resume')
const BUG_WRITEUP_HREF = routeHref(BUG_WRITEUP_PATH)
const SLICE_DEMO_HREF = routeHref(SLICE_DEMO_PATH)
const LINKEDIN_URL = contactMethods.find((item) => item.id === 'linkedin')?.href || 'https://linkedin.com'
const EMAIL_URL = contactMethods.find((item) => item.id === 'email')?.href || 'mailto:'
const EXPERIENCE_ROUTE_PREFIX = 'experience/'
const PROJECT_ROUTE_PREFIX = 'projects/'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'extracurriculars', label: 'Extracurriculars' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const QUICK_STATS = [
  { value: '2+', label: 'YRS INDUSTRY EXP.' },
  { value: '50+', label: 'SWITCHES UPGRADED' },
  { value: '132', label: 'INACTIVE ACCOUNTS FOUND' },
  { value: '15×', label: 'FASTER CERT PROVISIONING' },
]


const KEY_STRENGTHS = ['Infrastructure', 'Automation', 'NetDevOps', 'Full-Stack']

const EDUCATION = {
  institution: 'Carleton University',
  joint: 'joint with Algonquin College',
  degree: 'Bachelor of Information Technology (B.IT.) — Network Technology',
  year: '4th Year',
  period: 'SEPT 2023 — APRIL 2027',
  location: 'Ottawa, Ontario',
  awards: ['General In-Course Scholarship'],
  languages: ['English', 'Urdu'],
  extracurriculars: ["Carleton Muslim Students' Association (MSA) — Islamic Awareness Week (IAW)"],
}

const CREDENTIALS = [
  {
    label: 'Active Federal Clearance',
    name: 'Secret Security Clearance',
    issuer: 'Government of Canada',
    issued: 'April 2025',
    expires: 'April 2035',
    note: 'Active Secret-level clearance — eligible for classified federal roles and environments requiring GoC security screening.',
  },
]


const EXPERIENCE = [
  {
    slug: '4ummah-software-developer',
    layer: 'Applications',
    period: 'SEPT 2026 — PRESENT',
    title: 'Founding Software Developer',
    company: '4Ummah',
    logo: `${BASE}images/4ummah-symbol.webp`,
    link: { label: 'Visit 4ummah.co', href: 'https://4ummah.co' },
    highlights: [
      'Built the organisation side **end to end**, from registration and admin review to job postings, on **Next.js** and **Supabase**.',
      'Pulled real listings in automatically: job postings from company **applicant tracking systems** and apps from the **App Store**.',
      'Built the **events** browse and the experience filter for **jobs**, with **100+ commits** shipped through code review on a team of **5**.',
    ],
  },
  {
    slug: 'infrastructure-dev-intern',
    layer: 'Platforms',
    period: 'MAY 2026 — SEPT 2026',
    title: 'Infrastructure Dev Intern',
    company: 'Shared Services Canada',
    location: 'Ottawa, Ontario',
    highlights: [
      'Shipped a **production** intake platform replacing a legacy Excel process — **Next.js**, **PostgreSQL**, **Entra SSO**.',
      'Automated ticket intake across **10+ service areas** with **n8n** and a tested **Python** mailbox-to-**Taiga** service.',
      '**Zero-data-loss** migration of n8n and DocuSeal, cutting recovery time from **20–30 min** to **under 10**.',
    ],
  },
  {
    slug: 'netdevops-intern',
    layer: 'Automation',
    period: 'APR 2025 — APR 2026',
    title: 'NetDevOps Intern',
    company: 'Shared Services Canada',
    location: 'Ottawa, Ontario',
    highlights: [
      'Cut certificate provisioning from **20–30 min** to **under 2** with a reusable **Ansible** role.',
      'Cut incident detection from **hours to minutes** by gating **GitLab CI/CD** on **Zabbix** health checks.',
      'Automated health polling for **75+ devices**; a **REST API** audit found **132** inactive GitLab accounts.',
    ],
  },
  {
    slug: 'lan-operations-technician',
    layer: 'Network',
    period: 'MAY 2024 — APR 2025',
    title: 'LAN Operations Technician',
    company: 'Shared Services Canada',
    location: 'Ottawa, Ontario',
    highlights: [
      'Brought **50+ Juniper switches** into security baseline compliance with scripted firmware upgrades.',
      '**~40%** faster bridge-call resolution across **10+ NCR sites** with standardized topology docs.',
    ],
  },
]

const EXTRACURRICULARS = [
  {
    org: "Carleton University Muslim Students' Association",
    logo: `${BASE}images/msa-logo.webp`,
    role: 'Resource Director, Islamic Awareness Week',
    period: 'Aug 2026 – Present',
    cause: 'Education',
    previous: 'Previously Volunteer, Sep 2024 – Aug 2026',
    href: 'https://cumsa.ca',
  },
  {
    org: 'Human Concern International',
    logo: `${BASE}images/hci-logo.svg`,
    role: 'Volunteer',
    period: 'Jan 2021 – Present',
    cause: 'Disaster and Humanitarian Relief',
    text: 'Sending medical equipment and aid boxes to Lebanon, and raising awareness of Indigenous injustices.',
    href: 'https://humanconcern.org',
  },
  {
    org: 'Penny Appeal Canada',
    logo: `${BASE}images/pennyappeal-logo.svg`,
    role: 'Community Volunteer',
    period: 'May 2021 – 2024',
    cause: 'Poverty Alleviation',
    text: "Supported Penny Appeal's work with less fortunate communities.",
    href: 'https://pennyappeal.ca',
  },
  {
    org: 'Relay For Life',
    logo: `${BASE}images/relayforlife-logo.webp`,
    role: 'Member',
    period: 'Dec 2022 – Jun 2023',
    cause: 'Health',
    text: 'Raised money to fund cancer research and support people affected by cancer.',
    href: 'https://www.relayforlife.ca',
  },
]

const SKILLS = {
  Networking: ['Cisco IOS', 'Juniper Junos', 'BGP', 'OSPF', 'EIGRP', 'MPLS', 'VLANs'],
  'Automation & Infrastructure': ['Ansible', 'Docker', 'GitLab CI/CD', 'Zabbix', 'Linux', 'Azure'],
  Development: ['Python', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Supabase'],
}

const PROJECTS = [
  {
    name: 'VisionCompanion',
    slug: 'visioncompanion',
    year: '2026',
    blurb: 'An AI walking companion that speaks street hazards to blind and low-vision pedestrians. Built at Hack the Hill III.',
    result: 'Warns about a hazard roughly 2 seconds after the camera sees it, in English or French.',
    brief: [
      { label: 'Problem', text: 'A cane finds what it touches. It gives no warning of a low branch, a construction zone or a broken sidewalk further ahead.' },
      { label: 'What we built', text: 'A phone app that photographs the street every 0.8 s, has Gemini pick out the hazards, and speaks only the ones worth hearing. A map built from about 1,500 City of Ottawa 311 reports adds known damage nearby.' },
      { label: 'My part', text: 'I built the camera capture, the Gemini and ElevenLabs backend, voice commands, French mode and the Vercel deployment.' },
      { label: 'Result', text: 'A live app that analyses a snapshot in a median 2.0 s, backed by 277 automated tests.' },
    ],
    tags: ['Gemini', 'ElevenLabs', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL'],
    featured: true,
    image: `${BASE}images/visioncompanion-logo-card.webp`,
    fallback: `${BASE}images/visioncompanion-logo.webp`,
    imagePosition: 'center center',
    detailImage: {
      src: `${BASE}images/visioncompanion-street-snapshot.webp`,
      alt: 'A street snapshot from the VisionCompanion test set: a bilingual stop sign beside a crosswalk at night',
    },
    github: 'https://github.com/dkabduli/VisionCompanion',
    external: 'https://visioncompanion.vercel.app',
    externalLabel: 'Live app',
    demo: 'https://www.youtube.com/watch?v=HKM--zb6ZgE',
    detailMeta: ['AI accessibility PWA · Team Goobers', 'Hack the Hill III — Sept 2026', 'Vercel + Tiger Data'],
    overviewTitle: 'What it is',
    flowTitle: 'How a walk works',
    deepDiveTitle: 'Engineering decisions',
    screenshotsIntro: 'Home screen, hazard map, and the signal path from camera to ear.',
    sidebarNarrativeTitle: 'Why it exists',
    sidebarTraitsTitle: 'Technical notes',
    sidebarNarrative:
      'A white cane finds the ground — VisionCompanion finds everything else: hazards announced before the walker reaches them, silence about everything that doesn\'t matter.',
    summary:
      'A hands-free pipeline that runs continuously while walking: snapshots go to **Gemini** for hazard analysis (median **2.0 s**), the phone decides whether the result deserves a voice, and **ElevenLabs** clips play instantly through open-ear headphones. Two snapshots stay in flight at once, so a fresh look at the street arrives about every second. Voice commands ("VisionCompanion, what\'s ahead?") answer in a median **2.5 s**, and a **Tiger Data** (PostgreSQL + TimescaleDB) hazard map layers in ~**1,500** City of Ottawa 311 reports for GPS alerts like "lifted or sunken sidewalk panel reported about 40 metres ahead." Fully bilingual — English and French across screen, voice, and commands — with VoiceOver support and a large-text mode for low-vision users.',
    humanSummary: [
      {
        label: 'Live app',
        value: 'visioncompanion.vercel.app',
      },
      {
        label: 'Repository',
        value: 'github.com/dkabduli/VisionCompanion',
      },
    ],
    incidentFlow: [
      {
        title: '1. Capture',
        text: 'The rear camera takes a 768 px snapshot every 0.8 s with the phone hung on the chest. Two requests stay in flight simultaneously so coverage never gaps while an answer is pending.',
      },
      {
        title: '2. Analyze',
        text: 'Each snapshot goes to Gemini with a strict hazard rubric: stop signs, potholes, steps, doors, construction, head-height obstacles, crosswalks, and traffic lights within 10–15 m.',
      },
      {
        title: '3. Decide',
        text: 'The phone filters for what deserves a voice — each hazard is announced once per 30–45 s, trip hazards get a second warning under 2 m, and uncertain detections are never announced.',
      },
      {
        title: '4. Speak',
        text: 'Pre-recorded ElevenLabs clips play instantly; live questions get synthesized speech in 0.36 s. After 10 quiet seconds, an ambient description ("Before you, a wide sidewalk with trees") confirms the system is alive.',
      },
    ],
    deepDive: [
      'Model choice was measured, not assumed: the larger Gemini model took **3.9–37.7 s** per frame — the Flash-Lite tier\'s ~**2 s** median is what makes real-time walking alerts possible.',
      '**478** pre-recorded voice clips across **4 voices and 2 languages** cover the full hazard vocabulary, eliminating synthesis latency on the critical path.',
      'People, cars, and chairs are deliberately excluded from automatic alerts — in early tests they drowned out the hazards that matter. The app informs but never commands: it will not say "go," "clear," or "safe."',
      'GPS hazard warnings compute "distance minus accuracy" so alerts fire early rather than late, and snapshots are discarded immediately after analysis for privacy.',
      'Shipped with **186** phone tests and **91** server tests; the FastAPI backend on Vercel is rate-limited to 400 requests/minute.',
    ],
    screenshots: [
      {
        src: `${BASE}images/visioncompanion-near-me.webp`,
        alt: 'VisionCompanion home screen with usage steps, a potholes-near-me answer, and the Start walk button',
        portrait: true,
        eyebrow: 'Home screen',
        title: 'Street mode & voice answers',
        caption: '"Potholes near me" answered with distances and addresses before leaving home.',
      },
      {
        src: `${BASE}images/visioncompanion-hazard-map.webp`,
        alt: 'VisionCompanion hazard map of downtown Ottawa with pothole, uneven pavement, and crossing signal filters',
        eyebrow: 'Hazard map',
        title: 'Ottawa 311 reports, mapped',
        caption: 'Open 311 reports and walker-reported hazards stored in Tiger Data, filterable by type and age.',
      },
      {
        src: `${BASE}images/visioncompanion-signal-path.webp`,
        alt: 'Diagram of the VisionCompanion pipeline from camera to Gemini to ElevenLabs to headphones',
        eyebrow: 'Architecture',
        title: 'Camera to ear in ~2 seconds',
        caption: 'Photo → Gemini hazard analysis → decision layer → ElevenLabs voice → open-ear headphones.',
      },
    ],
    sidebarFacts: [
      'Median 2.0 s snapshot analysis · ~2 s hazard-to-heard latency',
      '478 pre-recorded clips — 4 voices, English + French',
      '186 phone + 91 server automated tests',
      'Never claims "safe to cross" — informs, never commands',
    ],
  },
  {
    name: '5G Network Slicing Capstone',
    slug: '5g-network-slicing',
    year: '2026–27',
    status: 'Ongoing',
    blurb: 'Three isolated 5G slices for an O-Train station, sharing one physical link. Team capstone, in progress.',
    result: 'Cut the safety slice\'s median latency under a flood from 56.8 ms to 0.52 ms.',
    brief: [
      { label: 'Problem', text: 'Passengers, safety systems and the operator can share one 5G network. If one group floods it, does safety traffic still get through?' },
      { label: 'What we built', text: 'Three slices on a full Free5GC core, separated from the radio to the data network, with traffic queues on the shared link and tests that attack the separation.' },
      { label: 'Result', text: 'With another slice flooding a 45 Mbit/s link, median safety latency fell from 56.8 ms to 0.52 ms compared with one shared queue. No slice could reach another.' },
    ],
    tags: ['5G Core', 'Free5GC', 'Containerlab', 'FRR', 'Linux QoS', 'Python'],
    image: `${BASE}images/capstone-3d-map-card.webp`,
    fallback: `${BASE}images/capstone-network-overview.webp`,
    imagePosition: 'center center',
    github: null,
    external: null,
    tryHref: SLICE_DEMO_HREF,
    detailMeta: ['NET 4901 Capstone · Carleton University', 'Team of 5 · Supervisor: Prof. Ashraf Matrawy', '2026–27 · in progress'],
    overviewTitle: 'What it is',
    flowTitle: 'How isolation is enforced',
    deepDiveTitle: 'What we measured',
    screenshotsIntro: 'Figures from the project repository.',
    sidebarNarrativeTitle: 'Why it matters',
    sidebarTraitsTitle: 'Highlights',
    sidebarNarrative:
      'If slices share the same hardware, is the separation real? The project answers with measurements, not diagrams: a compromised device on the passenger slice cannot reach the safety systems, and cannot slow them down by flooding the link.',
    summary:
      'A shared mobile network has to serve customers with incompatible needs: passengers want bandwidth, safety systems want near-zero delay, and the operator\'s own systems must always work. 5G network slicing runs separate logical networks over the same hardware. The project builds three slices for an O-Train station (eMBB passenger broadband, URLLC station safety and dispatch over MQTT, and an operator management slice for billing and monitoring), each separated end to end from the radio to its own data network, and measures whether that separation holds up under attack.',
    humanSummary: [
      {
        label: 'Status',
        value: 'In progress · all three slices running on a dedicated Dell server · Progress Update 2 in February',
      },
      {
        label: 'Stack',
        value: 'Free5GC v4.3.0 · UERANSIM · Containerlab · FRR',
      },
    ],
    incidentFlow: [
      {
        title: '1. Access',
        text: 'One routing table per slice, chosen by ingress port, plus anti-spoofing ACLs: a device forging another slice\'s address is dropped at the access router.',
      },
      {
        title: '2. Transport',
        text: 'A VRF per slice with no route leaking, explicit source filters, and a per-slice HTB class with fq_codel, so a flood in one slice cannot build a queue that delays another.',
      },
      {
        title: '3. Core',
        text: 'A separate SMF, UPF and data network per slice, with each subscriber permitted only its own slice and denied any other. Running on the full 5G core, where each slice\'s bandwidth cap comes from its subscriber record and is enforced by its UPF.',
      },
    ],
    deepDive: [
      'Measured on the full system, running on our server: with one slice flooding a shared **45 Mbit/s** link, the safety slice\'s median latency fell from **56.8 ms** to **0.52 ms** (**109×**) and its **p95** from **61.1 ms** to **1.00 ms**, against a single shared first-in, first-out queue.',
      'Then we tested what earns that result. Over **5,000 samples** per mode at **50 Mbit/s**, a single shared **fq_codel** queue with no slice awareness reached **0.643 ms**, close to the **0.521 ms** of per-slice classes. Most of the gain comes from **keeping the queue short**, not from slicing itself.',
      'Reliability shows the same pattern: over **1.25 million** packets per mode, loss fell from about **1 in 457** to about **1 in 312,000** with the shared fq_codel queue and **1 in 208,000** with per-slice classes, both inside the **1 in 100,000** target.',
      'What the **5G core** does enforce is bandwidth. With every Linux queue removed, each slice is still capped at its own session **AMBR** (**100 / 60 / 40 Mbit/s**), set in the subscriber record and pushed to the **UPF** over **PFCP**. Changing one number in one record moved the measured cap from **41.4** to **25.9 Mbit/s**.',
      'Isolation tests in the transport lab: each slice reaches only its own services, all **6** device-to-device paths are blocked, and **5/5** spoofed packets are dropped at the access router.',
      'Found a bug in **Free5GC** itself: its session manager left the delay-critical **5QIs (82 to 90)** off its guaranteed-bit-rate list, so the base station rejected those sessions. Reported it upstream and opened a pull request with a fix and a test, now awaiting review. Our safety slice uses **5QI 69** in the meantime.',
      'Captured the core\'s internal traffic over **TLS 1.3**, with **0** readable HTTP/2 frames against **36** without it. Free5GC cannot run TLS and **OAuth2** together, because its functions cannot present client certificates, so the lab runs with OAuth2 day to day.',
      'Next: broader security testing, scaling to **50** registered devices, Progress Update 2 in **February** and the Project Fair in **April 2027**.',
    ],
    screenshots: [
      {
        src: `${BASE}images/capstone-network-overview.webp`,
        alt: 'Diagram of passengers, station safety systems and the operator sharing one 5G network split into three slices',
        eyebrow: 'Architecture',
        title: 'One network, three slices',
        caption: 'An O-Train station: passengers, station safety systems and the operator share one physical network.',
      },
      {
        src: `${BASE}images/capstone-queue-comparison.webp`,
        alt: 'Bar chart of safety-slice median latency under a flood: 54.6 ms with a shared FIFO queue, 0.643 ms with a shared fq_codel queue, 0.521 ms with per-slice classes',
        eyebrow: 'Measured result',
        title: 'Safety-slice latency under a flood',
        caption: 'Three ways to queue the same 50 Mbit/s link. Keeping the queue short does most of the work; per-slice classes add a little.',
      },
      {
        src: `${BASE}images/capstone-scale-latency.webp`,
        alt: 'Chart of safety-slice latency staying flat from 1 to 50 concurrent sessions',
        eyebrow: 'Scale test',
        title: 'Flat from 1 to 50 sessions',
        caption: 'Earlier test on the transport lab, before the 5G core was joined: latency stays flat as sessions are added. Flat is one shared FIFO queue, HTB is per-slice classes.',
      },
    ],
    sidebarFacts: [
      '56.8 ms to 0.52 ms median latency under a flood (45 Mbit/s link)',
      'No cross-slice reachability; 5/5 spoofed packets dropped',
      'Bug report and fix submitted to Free5GC (in review)',
      'Bandwidth caps enforced by the 5G core, with Linux queues removed',
      'Free5GC, UERANSIM and Containerlab',
      'Team of 5, supervised by Prof. Ashraf Matrawy',
    ],
    resourceLinks: [
      { label: 'How we found the Free5GC bug', href: BUG_WRITEUP_HREF, internal: true },
      { label: 'Free5GC bug report', href: 'https://github.com/free5gc/smf/issues/303' },
      { label: 'Free5GC fix (in review)', href: 'https://github.com/free5gc/smf/pull/307' },
    ],
  },
  {
    name: 'Shop Elsewhere Arnprior',
    slug: 'shop-elsewhere-arnprior',
    year: '2026',
    status: 'Client project',
    blurb: 'An online shop for a small Arnprior business selling native plants and organic sourdough. Freelance client work.',
    result: 'Launched with the owners\' first 21 products and an admin dashboard they run themselves.',
    brief: [
      { label: 'Problem', text: 'A two-person seasonal business needed online orders without online payments, customer accounts or fixed stock.' },
      { label: 'What I built', text: 'A storefront with guest checkout, plant reservations and pickup slots, plus an admin dashboard for products, bake batches, inventory and orders.' },
      { label: 'Result', text: 'Launched with the owners\' first 21 products. Customers order online and pay at pickup.' },
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Resend', 'Vercel'],
    image: `${BASE}images/shop-elsewhere-home-card.webp`,
    fallback: `${BASE}images/shop-elsewhere-home.webp`,
    imagePosition: 'left center',
    github: null,
    external: 'https://shop-elsewhere-arnprior.vercel.app',
    externalLabel: 'Live preview',
    detailMeta: ['Freelance client project', 'Arnprior, Ontario', 'Next.js 16 · Supabase · Resend'],
    overviewTitle: 'What it is',
    flowTitle: 'How it works',
    deepDiveTitle: 'Build notes',
    screenshotsIntro: 'The live storefront.',
    sidebarNarrativeTitle: 'Why it exists',
    sidebarTraitsTitle: 'Highlights',
    sidebarNarrative:
      'A small seasonal business needs ordering that fits how it actually works: no online payments, no customer accounts, and stock that arrives in batches.',
    summary:
      'Shop Elsewhere grows Ontario wildflowers from seed and bakes organic sourdough in a certified home kitchen. The site gives them a real ordering flow built around a two-person seasonal business: **pay at pickup**, guest checkout with no accounts, plant reservations before stock is ready, and baked goods ordered against a **pickup slot**.',
    humanSummary: [
      {
        label: 'Live preview',
        value: 'shop-elsewhere-arnprior.vercel.app',
      },
      {
        label: 'Client',
        value: 'Native plant nursery and home bakery in Arnprior, ON',
      },
    ],
    incidentFlow: [
      {
        title: '1. Browse',
        text: 'A catalogue of native plants, baked goods and garden transplants with stock status, plus notify-me sign-ups for items that are not available yet.',
      },
      {
        title: '2. Order',
        text: 'Guest cart and checkout with a pickup date and time slot. Each order gets its own private tracking link.',
      },
      {
        title: '3. Run the shop',
        text: 'An admin dashboard for products, bake batches, inventory, orders, pickup slots, garden design inquiries and shop settings.',
      },
    ],
    deepDive: [
      'Data model in **Supabase Postgres** across **5** migrations, with bake batches kept separate from products so several future bakes can be scheduled at once.',
      'Notify-me emails sent through **Resend**, with one-click unsubscribe.',
      'Launched with the owners\' first **21** products, their own photography and a photo credits page.',
      'Redesigned the storefront around the owners\' photography and local identity, away from a generic template look.',
    ],
    screenshots: [
      {
        src: `${BASE}images/shop-elsewhere-home.webp`,
        alt: 'Shop Elsewhere Arnprior homepage: "Native plants & sourdough from Arnprior" over a photo of wildflowers and a monarch butterfly',
        eyebrow: 'Storefront',
        title: 'Homepage',
        caption: 'Order online, pay at pickup in Arnprior.',
      },
    ],
    sidebarFacts: ['Pay at pickup, guest checkout', 'Admin dashboard with 7 sections', 'Next.js 16, Supabase and Resend on Vercel'],
  },
  {
    name: 'BlackBoxNet',
    slug: 'blackboxnet',
    year: '2026',
    blurb: 'A flight recorder for networks: replay an outage step by step and see which config change caused it.',
    result: '12 replayable outages across Cisco, Juniper and Nokia, live in the browser.',
    brief: [
      { label: 'Problem', text: 'After an outage, engineers piece together what changed from scattered logs and configs.' },
      { label: 'What I built', text: 'A full-stack platform that replays scripted outages, keeps config history in Git, and uses vendor-specific rules to link the failure to the change behind it.' },
      { label: 'Result', text: '12 outage labs across Cisco, Juniper and Nokia, running in a public demo.' },
    ],
    tags: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Git'],
    image: `${BASE}images/blackboxnet-dashboard-card.webp`,
    fallback: `${BASE}images/blackboxnet-dashboard.webp`,
    imagePosition: 'center center',
    github: 'https://github.com/dkabduli/BlackBoxNet',
    external: 'https://blackboxnet-web.onrender.com',
    externalLabel: 'Live demo',
    detailMeta: ['Full-stack · Author: Abdul Rehman', '12 scripted outage scenarios', 'Render + Neon'],
    overviewTitle: 'What it is',
    pillarsTitle: 'Features',
    flowTitle: 'Live demo walkthrough',
    deepDiveTitle: 'Architecture',
    screenshotsIntro: 'UI captures from the product; open the live demo for current behavior.',
    sidebarNarrativeTitle: 'Why it exists',
    sidebarTraitsTitle: 'Technical notes',
    sidebarNarrative:
      'Like a flight recorder for network state: replay what changed before an outage instead of reconstructing it from scattered logs.',
    summary:
      'End-to-end platform designed and built from scratch: scripted outages replay step-by-step, config history is Git-backed with per-commit snapshots, and a vendor-specific rules engine correlates which change caused the failure. All state is namespaced by scenario_id so vendor switching and resets never corrupt an active lab. Currently deployed on Render with Neon PostgreSQL.',
    humanSummary: [
      {
        label: 'Live demo',
        value: 'blackboxnet-web.onrender.com',
      },
      {
        label: 'Repository',
        value: 'github.com/dkabduli/BlackBoxNet',
      },
    ],
    incidentFlow: [
      {
        title: '1. Pick vendor & scenario',
        text: 'Use the header next to BlackBoxNet to choose Cisco, Juniper, or Nokia. On the dashboard, pick a scenario (e.g. ACL Regression, LDP Collision). Each switch resets that scenario to T1 (with confirmation if you had progress).',
      },
      {
        title: '2. Run T1 → T5',
        text: 'On the simulation card, click Run T1 through Run T5. Each step collects snapshots and events into Postgres and Git for that scenario_id only.',
      },
      {
        title: '3. Investigate',
        text: 'Open the incident for timeline, root-cause summary, and semantic diff. Topology highlights impacted subnets, device health, and annotations (e.g. rogue STP switch, LFIB collision).',
      },
      {
        title: '4. Reset & explore',
        text: 'Reset replays the active scenario from T1. Try Juniper BGP hold-time or Nokia SDP blackhole to see different layouts and correlation rules.',
      },
    ],
    deepDive: [
      '**scenario_id** namespacing on all API routes, database queries, and Git commit paths — reset or vendor switch never corrupts another active lab\'s state.',
      'Topology diagrams and failure narratives live in JSON fixtures — adding a new lab extends data, not React layout code.',
      'Shipped with **14** API endpoint tests and a production frontend build gate in **GitHub Actions** CI on every push to main.',
    ],
    screenshots: [
      {
        src: `${BASE}images/blackboxnet-dashboard.webp`,
        alt: 'BlackBoxNet dashboard with Nokia VPRN scenario, topology preview, and T1–T5 simulation',
        eyebrow: 'Dashboard',
        title: 'Multi-vendor dashboard',
        caption: 'Nokia VPRN leak scenario on the public Render deployment.',
      },
      {
        src: `${BASE}images/blackboxnet-incident.webp`,
        alt: 'BlackBoxNet incident summary and correlation analysis screen',
        eyebrow: 'Incident investigation',
        title: 'Root cause & correlation',
        caption: 'Correlation narrative before the raw unified diff.',
      },
      {
        src: `${BASE}images/blackboxnet-outage.webp`,
        alt: 'BlackBoxNet root cause and investigation timeline screen',
        eyebrow: 'Evidence layer',
        title: 'Timeline + config diff',
        caption: 'Event order tied to Git-backed config comparison.',
      },
    ],
    sidebarFacts: ['Semantic diff parsers per vendor (IOS, Junos, SR OS)', 'GitHub Actions CI on push to main', 'API docs on Render'],
    resourceLinks: [{ label: 'API docs', href: 'https://blackboxnet-api.onrender.com/docs' }],
  },
  {
    name: 'RedLight Sentinel',
    slug: 'redlight-sentinel',
    year: '2026',
    blurb: 'A red-light camera on a bare-metal Arduino Uno. Team of two: I designed the circuit and ran the serial testing.',
    result: 'Flags each car that runs the red once, and ignores cars waiting at the line.',
    brief: [
      { label: 'Problem', text: 'A traffic light has to keep exact time while also watching for cars, on a chip that runs one loop.' },
      { label: 'What we built', text: 'A traffic light with a countdown, an LCD and an ultrasonic sensor at the stop line, written directly against the chip registers with interrupts for timing.' },
      { label: 'Result', text: 'One car triggers one violation, and a car waiting at the line triggers none.' },
    ],
    tags: ['C/C++', 'ATmega328P', 'Embedded', 'PlatformIO', 'Tinkercad'],
    image: `${BASE}images/redlight-circuit-card.webp`,
    fallback: `${BASE}images/redlight-circuit.webp`,
    imagePosition: 'center center',
    github: 'https://github.com/dkabduli/redlight-sentinel',
    external: null,
    detailMeta: ['NET3001 Embedded Systems · Carleton University', 'Team of 2 · Winter 2026', 'Arduino Uno (ATmega328P)'],
    overviewTitle: 'What it is',
    flowTitle: 'How violation detection works',
    deepDiveTitle: 'Design decisions',
    screenshotsIntro: 'The circuit I designed in Tinkercad.',
    sidebarNarrativeTitle: 'My part',
    sidebarTraitsTitle: 'Highlights',
    sidebarNarrative:
      'I designed the full circuit in Tinkercad, ran the serial testing, and produced the demo video. My teammate built the hardware and wrote the firmware drivers.',
    summary:
      'RedLight Sentinel is a traffic-light controller that also watches for cars that run the red. It cycles **10 s green**, **5 s amber** and **10 s red**, shows the seconds remaining on a 7-segment display driven through a **74HC595** shift register, and prints the current phase on a **16×2 HD44780 LCD**. During red, an **HC-SR04** ultrasonic sensor watches the stop line; a car crossing it triggers a buzzer, a two-second LCD alert and a `VIOLATION dist=NN cm` line on the serial log. Pause and Reset buttons run on pin-change interrupts.',
    humanSummary: [
      {
        label: 'Repository',
        value: 'github.com/dkabduli/redlight-sentinel',
      },
      {
        label: 'Course',
        value: 'NET3001 Embedded Systems, Carleton University',
      },
    ],
    incidentFlow: [
      {
        title: '1. Watch during red',
        text: 'The ultrasonic sensor samples the stop line on every loop pass while the light is red, ignoring timed-out readings.',
      },
      {
        title: '2. Detect a crossing',
        text: 'A violation is a transition: the previous reading was at least 45 cm away and the current one is within 18 cm. A car simply waiting at the line never triggers it.',
      },
      {
        title: '3. Alert once, then re-arm',
        text: 'After an alert the detector disarms so one car fires one violation, and re-arms only once the lane reads clear again.',
      },
    ],
    deepDive: [
      'Every driver writes the **ATmega328P** registers directly (`DDRx`, `PORTx`, `PINx`) instead of using `digitalWrite`, which keeps timing predictable.',
      'A **Timer1** compare interrupt raises a 1 Hz flag, so the main loop never blocks on `delay()`. Interrupt handlers only set flags; the slow LCD and serial work happens in the loop.',
      'All wiring lives in one header, `PinMap.h`, so rewiring the circuit means editing a single file.',
      'Firmware builds automatically with **PlatformIO** in GitHub Actions on every push.',
    ],
    screenshots: [
      {
        src: `${BASE}images/redlight-circuit.webp`,
        alt: 'Tinkercad circuit: Arduino Uno wired to an HC-SR04 sensor, traffic LEDs, buttons, a buzzer, a 74HC595 with a 7-segment display and a 16x2 LCD',
        eyebrow: 'Circuit',
        title: 'Full wiring in Tinkercad',
        caption: 'Arduino Uno, HC-SR04, traffic LEDs, buttons, buzzer, 74HC595 with a 7-segment display, and a 16×2 LCD.',
      },
    ],
    sidebarFacts: ['Register-level C/C++, no Arduino library calls', 'Interrupt-driven timing and buttons', 'Team of 2, NET3001 final project'],
  },
  {
    name: 'IPv6 EIGRP Network',
    slug: 'ipv6-eigrp-network',
    year: '2024',
    blurb: 'A multi-router Cisco lab on how IPv6 EIGRP decides which routes appear and disappear.',
    result: 'Every routing change checked against live show command output.',
    brief: [
      { label: 'Problem', text: 'It is easy to paste a routing config that works without knowing why a route appears or disappears.' },
      { label: 'What I built', text: 'A Packet Tracer network of three routers and two switches, using classic and named EIGRP, passive interfaces, route summaries and authentication.' },
      { label: 'Result', text: 'Each change was confirmed in the neighbor, topology and routing tables. The configs are linked below.' },
    ],
    tags: ['IPv6 EIGRP', 'Routing tuning & security', 'Topology documentation'],
    image: `${BASE}images/ipv6-network-card.webp`,
    fallback: `${BASE}images/ipv6-network-placeholder.svg`,
    imagePosition: 'center center',
    github: null,
    external: null,
    detailMeta: ['Advanced routing lab', 'IPv6 control-plane tuning', 'Cisco Packet Tracer'],
    overviewTitle: 'Overview',
    pillarsTitle: 'What the lab covered',
    flowTitle: 'Lab sequence',
    deepDiveTitle: 'What I validated',
    screenshotsIntro: 'Topology and configs from the Packet Tracer lab.',
    sidebarNarrativeTitle: 'Why it matters',
    sidebarTraitsTitle: 'Verification',
    summary:
      'Advanced **Cisco Packet Tracer** lab focused on IPv6 routing control-plane decisions — when to suppress adjacencies using passive interfaces, how route summaries propagate across the topology, and how **MD5** and **HMAC-SHA-256** authentication changes what appears in the routing and topology tables. Every conclusion is drawn from `show ipv6 eigrp` verification output, not assumed from config.',
    humanSummary: [
      {
        label: 'Environment',
        value: 'Cisco Packet Tracer — multi-router IPv6 with VLANs and loopbacks.',
      },
      {
        label: 'Configs',
        value: 'R1, R2, R3, D1, D2 — linked below.',
      },
    ],
    incidentFlow: [
      {
        title: '1. Bring up adjacencies',
        text: 'IPv6 unicast routing, router IDs, and interface participation across classic and named **EIGRP for IPv6** models.',
      },
      {
        title: '2. Control advertisements',
        text: 'Passive interfaces, default-route injection, and loopback summarization to limit unnecessary protocol exposure.',
      },
      {
        title: '3. Secure and prove it',
        text: '**MD5** and **HMAC-SHA-256** on links, then neighbor, interface, and route verification with `show ipv6 eigrp` commands.',
      },
    ],
    deepDive: [
      'Compared **static default redistribution** versus **summary default injection** and verified how each propagates differently in the IPv6 EIGRP topology table across R1, R2, and R3.',
      'Applied route summarization on loopback addresses and validated the downstream reachability impact on R2 and R3 routing tables using `show ipv6 route`.',
    ],
    screenshots: [
      {
        src: `${BASE}images/ipv6-network.webp`,
        alt: 'IPv6 EIGRP network topology in Cisco Packet Tracer',
        eyebrow: 'Routing topology',
        title: 'Multi-router IPv6 EIGRP lab',
        caption:
          'The topology includes routed links, VLAN subinterfaces, loopbacks, and downstream segments so protocol behavior can be validated across more than a simple point-to-point setup.',
      },
    ],
    sidebarNarrative: 'Goal: reason about EIGRP behavior from `show` command output — understand why routes appear and disappear, not just apply config and move on.',
    sidebarFacts: ['Classic vs. named EIGRP for IPv6', 'MD5 and HMAC-SHA-256 authentication verified', 'Route summarization and default injection validated'],
    configLinks: [
      { label: 'Router R1 configuration', href: `${BASE}configs/eigrp/r1.txt` },
      { label: 'Router R2 configuration', href: `${BASE}configs/eigrp/r2.txt` },
      { label: 'Router R3 configuration', href: `${BASE}configs/eigrp/r3.txt` },
      { label: 'Switch D1 configuration', href: `${BASE}configs/eigrp/d1.txt` },
      { label: 'Switch D2 configuration', href: `${BASE}configs/eigrp/d2.txt` },
    ],
  },
]

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*<>/'

function useScramble(finalText, { duration = 1100, skip = false } = {}) {
  const [text, setText] = useState(finalText)
  useEffect(() => {
    if (skip) { setText(finalText); return }
    let frame = 0
    const totalFrames = Math.floor(duration / 28)
    const id = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      setText(
        finalText.split('').map((char, i) => {
          if (char === ' ') return ' '
          if (i / finalText.length < progress) return char
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        }).join('')
      )
      if (frame >= totalFrames) { clearInterval(id); setText(finalText) }
    }, 28)
    return () => clearInterval(id)
  }, [finalText, duration, skip])
  return text
}

function AnimatedStat({ value, label }) {
  const shouldReduceMotion = useReducedMotion()
  const match = value.match(/^(\d+)(.*)$/)
  const num = match ? parseInt(match[1]) : 0
  const suffix = match ? match[2] : ''
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (shouldReduceMotion) { count.set(num); return }
    if (!isInView) return
    const controls = animate(count, num, { duration: 1.5, ease: 'easeOut' })
    return controls.stop
  }, [isInView, shouldReduceMotion, num, count])

  return (
    <div ref={ref} className={styles.statCard}>
      <strong className={styles.statValue}>
        <motion.span>{rounded}</motion.span>{suffix}
      </strong>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

function renderRichText(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className={styles.textStrong}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

function hasExperienceDetails(job) {
  return Boolean(EXPERIENCE_DETAILS[job.slug])
}

const EXPERIENCE_LINKS = EXPERIENCE.filter(hasExperienceDetails).map((job) => ({
  href: routeHref(`${EXPERIENCE_ROUTE_PREFIX}${job.slug}`),
  label: `${job.title} More info`,
  shortLabel: job.title,
}))

const PROJECT_LINKS = PROJECTS.filter((project) => project.slug).map((project) => ({
  href: routeHref(`${PROJECT_ROUTE_PREFIX}${project.slug}`),
  label: `${project.name} More info`,
  shortLabel: project.name,
}))

function useActiveSection(ids) {
  const [activeSection, setActiveSection] = useState(ids[0] ?? 'about')

  useEffect(() => {
    /** Last section whose top has passed this line wins — stable for tall #about + #experience. */
    const ACTIVATION_RATIO = 0.26

    const update = () => {
      const y = window.innerHeight * ACTIVATION_RATIO
      let current = ids[0] ?? 'about'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const { top } = el.getBoundingClientRect()
        if (top <= y) current = id
      }
      setActiveSection((prev) => (prev === current ? prev : current))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return activeSection
}

function getNavDropdownLinks(itemId) {
  if (itemId === 'experience') return EXPERIENCE_LINKS
  if (itemId === 'projects') return PROJECT_LINKS
  return []
}

function Section({ id, label, children, className = '', contentClassName = '' }) {
  return (
    <section id={id} className={`${styles.section} ${className}`.trim()}>
      {label ? <p className={styles.sectionLabel}>{label}</p> : null}
      <div className={`${styles.sectionContent} ${contentClassName}`.trim()}>{children}</div>
    </section>
  )
}

function TopologyGraphic() {
  return (
    <svg className={styles.topology} viewBox="0 0 480 480" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M80 108 L220 84 L352 148 L394 286 L302 392 L126 370 L66 232 Z" />
        <path d="M126 370 L220 242 L394 286" />
        <path d="M80 108 L220 242 L302 392" />
        <path d="M220 84 L220 242 L66 232" />
      </g>
      {[
        [80, 108],
        [220, 84],
        [352, 148],
        [394, 286],
        [302, 392],
        [126, 370],
        [66, 232],
        [220, 242],
      ].map(([cx, cy], index) => (
        <circle key={index} cx={cx} cy={cy} r="6" fill="currentColor" />
      ))}
    </svg>
  )
}

function LogoMark() {
  return <span className={styles.logoMark}>ARB</span>
}

function PlaceholderLogo({ src = `${BASE}images/ssc-logo.webp` }) {
  return (
    <span className={styles.companyLogoWrap} aria-hidden="true">
      <img src={src} alt="" className={styles.companyLogo} loading="lazy" />
    </span>
  )
}

const HERO_PHOTOS = [
  {
    src: `${BASE}images/profile-hero.webp`,
    alt: 'Abdul Rehman Baseem working in a network rack environment',
    className: 'nodeTopLeft',
  },
  {
    src: `${BASE}images/hero-soccer.webp`,
    alt: 'Abdul Rehman Baseem playing soccer indoors',
    className: 'nodeBottomLeft',
  },
  {
    src: `${BASE}images/hero-car.webp`,
    alt: 'A black sports car on a city street',
    className: 'nodeRight',
  },
]

function HeroPhotoNodes() {
  return (
    <div className={styles.heroPhotoLayer} aria-hidden="true">
      {HERO_PHOTOS.map((photo) => (
        <figure key={photo.src} className={`${styles.heroNodeCard} ${styles[photo.className]}`}>
          <img src={photo.src} alt={photo.alt} className={styles.heroNodeImage} />
        </figure>
      ))}
    </div>
  )
}

function ProjectImage({ project }) {
  const [src, setSrc] = useState(project.image || project.fallback)

  return (
    <img
      src={src}
      alt={`${project.name} project preview`}
      className={styles.projectImage}
      loading="lazy"
      style={{ objectPosition: project.imagePosition || 'center center' }}
      onError={() => setSrc(project.fallback)}
    />
  )
}

function ContactMethodIcon({ id }) {
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className={styles.contactIconSvg} aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3Zm6.86 5.5H8.86V20h3.25v-5.7c0-1.5.28-2.95 2.15-2.95 1.84 0 1.86 1.72 1.86 3.05V20h3.26v-6.27c0-3.08-.66-5.45-4.26-5.45-1.73 0-2.88.95-3.35 1.85h-.05V8.5Z"
        />
      </svg>
    )
  }

  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" className={styles.contactIconSvg} aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.1 3.3 9.42 7.87 10.94.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.17-3.2.7-3.87-1.54-3.87-1.54-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.09 1.77 1.19 1.77 1.19 1.03 1.78 2.71 1.27 3.37.97.1-.75.4-1.27.72-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.19 1.18a10.9 10.9 0 0 1 5.8 0c2.22-1.49 3.18-1.18 3.18-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.41-5.26 5.69.41.36.78 1.08.78 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.68.8.56A11.54 11.54 0 0 0 23.5 12.03C23.5 5.66 18.35.5 12 .5Z"
        />
      </svg>
    )
  }

  if (id === 'email') {
    return (
      <svg viewBox="0 0 24 24" className={styles.contactIconSvg} aria-hidden="true">
        <path
          fill="currentColor"
          d="M3 5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25v13.5A2.25 2.25 0 0 1 18.75 21H5.25A2.25 2.25 0 0 1 3 18.75V5.25Zm2.2.75 6.8 5.3 6.8-5.3H5.2Zm13.55 1.47-6.06 4.73a1.12 1.12 0 0 1-1.38 0L5.25 7.47v11.28h13.5V7.47Z"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className={styles.contactIconSvg} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.77 2 6.4 4.96v8.66C6.4 18.33 9.2 21 12 22c2.8-1 5.6-3.67 5.6-8.38V4.96L12.77 2Zm-.85 3.06 2.98.7-.46 2.02-1.63-.38v5.56c0 1.57-.62 2.94-2.18 2.94-.7 0-1.4-.24-1.88-.72l1.1-1.46c.16.14.4.28.66.28.44 0 .57-.34.57-1.02V5.06h.84Z"
      />
    </svg>
  )
}

function navigateTo(href) {
  window.history.pushState(null, '', href)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

/** Click handler for links that stay inside the app. Cmd/ctrl/middle clicks keep their normal behaviour. */
const internalNav = (href) => (e) => {
  if (!isPlainClick(e)) return
  e.preventDefault()
  navigateTo(href)
}

function ExperienceDetailPage({ job }) {
  return (
    <div className={styles.detailPage}>
      <header className={styles.detailHeader}>
        <div className={styles.container}>
          <div className={styles.detailNav}>
            <a href={`${BASE}#experience-${job.slug}`} className={styles.detailBackLink} onClick={internalNav(`${BASE}#experience-${job.slug}`)}>
              ← Back to portfolio
            </a>
            <div className={styles.detailActions}>
              <a href={RESUME_PAGE_HREF} className={styles.detailResumeLink} onClick={internalNav(RESUME_PAGE_HREF)}>
                Resume
              </a>
              <a href={LINKEDIN_URL} className={styles.detailResumeLink} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={EMAIL_URL} className={styles.detailResumeLink}>
                Contact
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.detailMain}>
        <div className={styles.container}>
          <article className={styles.detailCard}>
            <ExperienceVisuals slug={job.slug}>
              <h1 className={styles.detailTitle}>{job.title}</h1>
              <div className={styles.detailMeta}>
                <span>{job.company}</span>
                <span>{job.period}</span>
                {job.location ? <span>{job.location}</span> : null}
                {job.link ? (
                  <a href={job.link.href} className={styles.detailLeadLink} target="_blank" rel="noreferrer">
                    {job.link.label}
                  </a>
                ) : null}
              </div>
            </ExperienceVisuals>
            <ExperienceDetails items={EXPERIENCE_DETAILS[job.slug]} renderText={renderRichText} />
          </article>
        </div>
      </main>
    </div>
  )
}

function ProjectDetailPage({ project }) {
  return (
    <div className={styles.detailPage}>
      <header className={styles.detailHeader}>
        <div className={styles.container}>
          <div className={styles.detailNav}>
            <a href={`${BASE}#projects`} className={styles.detailBackLink} onClick={internalNav(`${BASE}#projects`)}>
              ← Back to portfolio
            </a>
            <div className={styles.detailActions}>
              <a href={RESUME_PAGE_HREF} className={styles.detailResumeLink} onClick={internalNav(RESUME_PAGE_HREF)}>
                Resume
              </a>
              <a href={LINKEDIN_URL} className={styles.detailResumeLink} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={EMAIL_URL} className={styles.detailResumeLink}>
                Contact
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.detailMain}>
        <div className={styles.container}>
          <article className={styles.detailCard}>
            <p className={styles.detailLabel}>Project More Info</p>
            <h1 className={styles.detailTitle}>{project.name}</h1>
            <div className={styles.detailMeta}>
              {project.detailMeta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            {project.tryHref || project.external || project.github || project.resourceLinks?.length ? (
              <div className={styles.projectDetailLinks}>
                {project.tryHref ? (
                  <a href={project.tryHref} className={styles.primaryButton} onClick={internalNav(project.tryHref)}>
                    Try the demo
                  </a>
                ) : null}
                {project.external ? (
                  <a href={project.external} className={styles.primaryButton} target="_blank" rel="noreferrer">
                    {project.externalLabel || 'Live demo'}
                  </a>
                ) : null}
                {project.demo ? (
                  <a href={project.demo} className={styles.detailResumeLink} target="_blank" rel="noreferrer">
                    Watch demo
                  </a>
                ) : null}
                {project.github ? (
                  <a href={project.github} className={styles.detailResumeLink} target="_blank" rel="noreferrer">
                    Repository
                  </a>
                ) : null}
                {project.resourceLinks?.map((link) =>
                  link.href === project.external || link.href === project.github ? null : (
                    <a
                      key={link.href}
                      href={link.href}
                      className={styles.detailResumeLink}
                      {...(link.internal ? { onClick: internalNav(link.href) } : { target: '_blank', rel: 'noreferrer' })}
                    >
                      {link.label}
                    </a>
                  ),
                )}
              </div>
            ) : null}

            <dl className={styles.projectBrief}>
              {project.brief.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>

            {project.humanSummary?.length ? (
              <div className={styles.projectSummaryGrid}>
                {project.humanSummary.map((item) => (
                  <section key={item.label} className={styles.projectSummaryCard}>
                    <p className={styles.projectSummaryLabel}>{item.label}</p>
                    <p className={styles.projectSummaryValue}>{item.value}</p>
                  </section>
                ))}
              </div>
            ) : null}

            <div className={styles.detailGrid}>
              <div className={styles.detailContent}>
                <section className={styles.detailSection}>
                  <h2 className={styles.detailSectionTitle}>{project.overviewTitle || 'Overview'}</h2>
                  <p className={styles.detailText}>{renderRichText(project.summary)}</p>
                </section>

                {project.incidentFlow?.length ? (
                  <section className={styles.detailSection}>
                    <h2 className={styles.detailSectionTitle}>{project.flowTitle || 'Process'}</h2>
                    <div className={styles.projectFlowGrid}>
                      {project.incidentFlow.map((step) => (
                        <article key={step.title} className={styles.projectFlowCard}>
                          <p className={styles.projectFlowTitle}>{step.title}</p>
                          <p className={styles.projectFlowText}>{renderRichText(step.text)}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                ) : null}

                {project.deepDive?.length ? (
                  <section className={styles.detailSection}>
                    <h2 className={styles.detailSectionTitle}>{project.deepDiveTitle || 'Details'}</h2>
                    <ul className={styles.detailBullets}>
                      {project.deepDive.map((item) => (
                        <li key={item}>{renderRichText(item)}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}

                <section className={styles.detailSection}>
                  <div className={styles.projectScreenshotHeader}>
                    <div>
                      <h2 className={styles.detailSectionTitle}>Featured Screens</h2>
                      <p className={styles.detailText}>{project.screenshotsIntro || 'Selected screenshots and supporting context.'}</p>
                    </div>
                  </div>
                  <div className={styles.projectScreenshotGrid}>
                    {project.screenshots.map((shot) => (
                      <figure
                        key={shot.title}
                        className={`${styles.projectScreenshotCard} ${shot.portrait ? styles.projectScreenshotPortrait : ''}`.trim()}
                      >
                        {shot.portrait ? (
                          <div className={styles.projectScreenshotStage}>
                            <img src={shot.src} alt={shot.alt} className={styles.projectScreenshotPhone} />
                          </div>
                        ) : (
                          <img src={shot.src} alt={shot.alt} className={styles.projectScreenshotImage} />
                        )}
                        <figcaption className={styles.projectScreenshotCaption}>
                          <p className={styles.projectScreenshotEyebrow}>{shot.eyebrow}</p>
                          <h3 className={styles.projectScreenshotTitle}>{shot.title}</h3>
                          <p className={styles.projectScreenshotText}>{shot.caption}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              </div>

              <aside className={styles.detailSidebar}>
                <div className={styles.detailImageCard}>
                  <img
                    src={project.detailImage?.src || project.image}
                    alt={project.detailImage?.alt || `${project.name} preview`}
                    className={`${styles.detailImage} ${project.detailImage ? styles.detailImageNatural : styles.detailImageContain}`}
                  />
                </div>

                <div className={styles.detailSidebarCard}>
                  <p className={styles.projectSidebarLabel}>Stack</p>
                  <div className={styles.detailSkills}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.detailSkillTag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.detailSidebarCard}>
                  <p className={styles.projectSidebarLabel}>{project.sidebarNarrativeTitle || 'Why it matters'}</p>
                  <p className={styles.detailSidebarText}>{project.sidebarNarrative || 'This project combines technical depth with a clearer explanation of why the work matters.'}</p>
                </div>

                <div className={styles.detailSidebarCard}>
                  <p className={styles.projectSidebarLabel}>{project.sidebarTraitsTitle || 'Key traits'}</p>
                  <ul className={styles.detailBullets}>
                    {project.sidebarFacts.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                {project.configLinks?.length ? (
                  <div className={styles.detailSidebarCard}>
                    <p className={styles.projectSidebarLabel}>Configurations</p>
                    <div className={styles.projectConfigLinks}>
                      {project.configLinks.map((item) => (
                        <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className={styles.projectConfigLink}>
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </aside>
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [detailRoute, setDetailRoute] = useState(getDetailRoute)
  const shouldReduceMotion = useReducedMotion()
  const kickerText = useScramble('$ whoami', { duration: 1100, skip: !!shouldReduceMotion })
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.2,
  })
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), [])
  const activeSection = useActiveSection(sectionIds)
  const contactLinks = contactMethods.filter((item) => ['email', 'linkedin', 'github', 'discord'].includes(item.id))
  const activeExperienceDetail = detailRoute
    ? EXPERIENCE.find((job) => `${EXPERIENCE_ROUTE_PREFIX}${job.slug}` === detailRoute)
    : null
  const activeProjectDetail = detailRoute
    ? PROJECTS.find((project) => project.slug && `${PROJECT_ROUTE_PREFIX}${project.slug}` === detailRoute)
    : null
  const activeResume = detailRoute === 'resume'
  const activeWriteup = detailRoute === BUG_WRITEUP_PATH
  const activeSliceDemo = detailRoute === SLICE_DEMO_PATH

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onRouteChange = () => {
      const route = getDetailRoute()
      // Links shared before pages had real addresses look like /portfolio/#/projects/<slug>.
      if (route && window.location.hash.startsWith('#/')) window.history.replaceState(null, '', routeHref(route))
      setDetailRoute(route)
    }
    onRouteChange()
    window.addEventListener('hashchange', onRouteChange)
    window.addEventListener('popstate', onRouteChange)
    return () => {
      window.removeEventListener('hashchange', onRouteChange)
      window.removeEventListener('popstate', onRouteChange)
    }
  }, [])

  const handleDetailNav = useCallback((href) => (e) => {
    if (!isPlainClick(e)) return
    e.preventDefault()
    window.history.pushState(null, '', href)
    setDetailRoute(getDetailRoute())
  }, [])

  useEffect(() => {
    if (!activeExperienceDetail && !activeProjectDetail && !activeResume && !activeWriteup && !activeSliceDemo) return
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [activeExperienceDetail, activeProjectDetail, activeResume, activeWriteup, activeSliceDemo])

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    if (window.location.hash.startsWith('#experience-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  const onDetailPage = Boolean(activeExperienceDetail || activeProjectDetail || activeResume || activeWriteup || activeSliceDemo)
  useEffect(() => {
    document.title = metaForRoute(onDetailPage ? detailRoute : '').title
  }, [detailRoute, onDetailPage])

  const wasOnDetailPage = useRef(onDetailPage)
  useEffect(() => {
    const returning = wasOnDetailPage.current && !onDetailPage
    wasOnDetailPage.current = onDetailPage
    if (!returning) return undefined
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id.startsWith('/')) return undefined
    let frame = 0
    const started = performance.now()
    // The portfolio mounts after the detail page's exit transition, so wait for the target to exist.
    const seek = () => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: target.tagName === 'ARTICLE' ? 'center' : 'start' })
        // The return target is one-off; a reload after this should start at the top.
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
        return
      }
      if (performance.now() - started < 2000) frame = requestAnimationFrame(seek)
    }
    frame = requestAnimationFrame(seek)
    return () => cancelAnimationFrame(frame)
  }, [onDetailPage])

  const [activeJob, setActiveJob] = useState(0)
  const timelineItemRefs = useRef([])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const focusLine = window.innerHeight * 0.42
      let best = 0
      let bestDistance = Infinity
      timelineItemRefs.current.forEach((el, i) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const distance = rect.top <= focusLine && rect.bottom >= focusLine ? 0 : Math.min(Math.abs(rect.top - focusLine), Math.abs(rect.bottom - focusLine))
        if (distance < bestDistance) {
          bestDistance = distance
          best = i
        }
      })
      setActiveJob(best)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [activeExperienceDetail, activeProjectDetail])

  const scrollToJob = useCallback((index) => {
    timelineItemRefs.current[index]?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'center' })
  }, [shouldReduceMotion])

  const pageTransition = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.22, ease: 'easeInOut' } }

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence mode="wait">
        {activeExperienceDetail ? (
          <motion.div key={`exp-${activeExperienceDetail.slug}`} {...pageTransition} style={{ minHeight: '100vh' }}>
            <ExperienceDetailPage job={activeExperienceDetail} />
          </motion.div>
        ) : activeProjectDetail ? (
          <motion.div key={`proj-${activeProjectDetail.slug}`} {...pageTransition} style={{ minHeight: '100vh' }}>
            <ProjectDetailPage project={activeProjectDetail} />
          </motion.div>
        ) : activeResume ? (
          <motion.div key="resume" {...pageTransition} style={{ minHeight: '100vh' }}>
            <ResumePage
              base={BASE}
              pdfUrl={RESUME_URL}
              linkedinUrl={LINKEDIN_URL}
              emailUrl={EMAIL_URL}
              onBack={internalNav(BASE)}
            />
          </motion.div>
        ) : activeWriteup ? (
          <motion.div key="bug-writeup" {...pageTransition} style={{ minHeight: '100vh' }}>
            <BugWriteupPage
              backHref={routeHref('projects/5g-network-slicing')}
              onBack={internalNav(routeHref('projects/5g-network-slicing'))}
              homeHref={BASE}
              onHome={internalNav(BASE)}
              resumeHref={RESUME_PAGE_HREF}
              onResume={internalNav(RESUME_PAGE_HREF)}
            />
          </motion.div>
        ) : activeSliceDemo ? (
          <motion.div key="slice-demo" {...pageTransition} style={{ minHeight: '100vh' }}>
            <Suspense fallback={null}>
              <SliceFloodPage
                projectHref={routeHref('projects/5g-network-slicing')}
                onProject={internalNav(routeHref('projects/5g-network-slicing'))}
                homeHref={BASE}
                onHome={internalNav(BASE)}
                resumeHref={RESUME_PAGE_HREF}
                onResume={internalNav(RESUME_PAGE_HREF)}
              />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div key="main" {...pageTransition}>
      <div className={styles.pageShell}>
        <motion.div className={styles.progressBar} style={{ scaleX: progress }} />

        <header className={`${styles.navWrap} ${scrolled ? styles.navWrapScrolled : ''}`}>
          <div className={styles.container}>
            <div className={styles.nav}>
              <a href="#top" className={styles.brand} aria-label="Back to top">
                <LogoMark />
              </a>

              <nav className={styles.desktopNav} aria-label="Primary">
                {NAV_ITEMS.map((item) => (
                  item.id === 'experience' || item.id === 'projects' ? (
                    <div key={item.id} className={styles.navDropdown}>
                      <a
                        href={`#${item.id}`}
                        className={`${styles.navLink} ${activeSection === item.id ? styles.navLinkActive : ''}`}
                        aria-haspopup="menu"
                      >
                        <span className={styles.navLinkInner}>
                          {item.label}
                          <span className={styles.navCaret} aria-hidden="true">
                            +
                          </span>
                        </span>
                      </a>
                      <div className={styles.navDropdownMenu}>
                        {getNavDropdownLinks(item.id).map((link) => (
                          <a key={link.href} href={link.href} className={styles.navDropdownLink}>
                            {link.shortLabel}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`${styles.navLink} ${activeSection === item.id ? styles.navLinkActive : ''}`}
                    >
                      {item.label}
                    </a>
                  )
                ))}
                <a href={RESUME_PAGE_HREF} className={styles.navLink} onClick={handleDetailNav(RESUME_PAGE_HREF)}>
                  Resume
                </a>
              </nav>

              <div className={styles.navSocials}>
                <a href={LINKEDIN_URL} className={styles.navSocialLink} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" className={styles.navSocialIcon} aria-hidden="true">
                    <path fill="currentColor" d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3Zm6.86 5.5H8.86V20h3.25v-5.7c0-1.5.28-2.95 2.15-2.95 1.84 0 1.86 1.72 1.86 3.05V20h3.26v-6.27c0-3.08-.66-5.45-4.26-5.45-1.73 0-2.88.95-3.35 1.85h-.05V8.5Z" />
                  </svg>
                </a>
                <a href="https://github.com/dkabduli" className={styles.navSocialLink} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" className={styles.navSocialIcon} aria-hidden="true">
                    <path fill="currentColor" d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.1 3.3 9.42 7.87 10.94.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.17-3.2.7-3.87-1.54-3.87-1.54-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.09 1.77 1.19 1.77 1.19 1.03 1.78 2.71 1.27 3.37.97.1-.75.4-1.27.72-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.19 1.18a10.9 10.9 0 0 1 5.8 0c2.22-1.49 3.18-1.18 3.18-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.41-5.26 5.69.41.36.78 1.08.78 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.68.8.56A11.54 11.54 0 0 0 23.5 12.03C23.5 5.66 18.35.5 12 .5Z" />
                  </svg>
                </a>
              </div>

              <button
                type="button"
                className={styles.menuButton}
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
              >
                Menu
              </button>
            </div>
          </div>

          <motion.div
            id="mobile-nav"
            className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ''}`}
            initial={false}
            animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
          >
            {NAV_ITEMS.map((item) => (
              item.id === 'experience' || item.id === 'projects' ? (
                <div key={item.id} className={styles.mobileNavGroup}>
                  <a href={`#${item.id}`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                  <div className={styles.mobileNavSubmenu}>
                    {getNavDropdownLinks(item.id).map((link) => (
                      <a key={link.href} href={link.href} className={styles.mobileNavSubLink} onClick={(e) => { handleDetailNav(link.href)(e); setMenuOpen(false) }}>
                        {link.shortLabel}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a key={item.id} href={`#${item.id}`} className={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              )
            ))}
            <a href={RESUME_PAGE_HREF} className={styles.mobileNavLink} onClick={(e) => { handleDetailNav(RESUME_PAGE_HREF)(e); setMenuOpen(false) }}>
              Resume
            </a>
          </motion.div>
        </header>

        <main id="top">
          <section className={`${styles.hero} ${mounted ? styles.heroMounted : ''}`}>
            <div className={styles.container}>
              <div className={styles.heroGrid}>
                <div className={styles.heroCopy}>
                  <motion.p
                    className={styles.heroKicker}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0 }}
                  >
                    {kickerText}
                  </motion.p>
                  <motion.h1
                    className={styles.heroTitle}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.05 }}
                  >
                    <span className={styles.heroTitleLine}>Abdul Rehman</span>
                    <span className={styles.heroTitleLine}>Baseem</span>
                  </motion.h1>
                  <motion.p
                    className={styles.heroMeta}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.15 }}
                  >
                    <span className={styles.heroMetaLine}>Infrastructure &amp; NetDevOps</span>
                    <span className={styles.heroMetaLine}>Founding Developer at 4Ummah · <span className={styles.noWrap}>Carleton B.IT. '27</span></span>
                  </motion.p>
                  <motion.p
                    className={styles.heroLocation}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.2 }}
                  >
                    Ottawa, ON
                  </motion.p>
                  <motion.p
                    className={styles.heroAvailability}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.22 }}
                  >
                    Open to new grad infrastructure and NetDevOps roles, from May 2027
                  </motion.p>
                  <motion.p
                    className={styles.heroProof}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.24 }}
                  >
                    Found and submitted a fix for a bug in free5GC, an open-source 5G core.{' '}
                    <a href={BUG_WRITEUP_HREF} onClick={handleDetailNav(BUG_WRITEUP_HREF)}>
                      Read how →
                    </a>
                  </motion.p>
                  <motion.p
                    className={styles.heroBody}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.28 }}
                  >
                    Founding software developer at 4Ummah, after three co-op terms at Shared Services Canada building production systems: a full-stack intake platform (Next.js/PostgreSQL), Ansible-based provisioning, Zabbix CI/CD pipelines and mailbox-to-ticket automation, all under federal change control.
                  </motion.p>
                  <motion.div
                    className={styles.heroStrengths}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.38 }}
                  >
                    {KEY_STRENGTHS.map((item) => (
                      <span key={item} className={styles.heroStrengthTag}>
                        {item}
                      </span>
                    ))}
                  </motion.div>
                  <motion.div
                    className={styles.heroActions}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.6, delay: 0.44 }}
                  >
                    <a href={RESUME_PAGE_HREF} className={styles.primaryButton} onClick={handleDetailNav(RESUME_PAGE_HREF)}>
                      View Resume
                    </a>
                    <a href={LINKEDIN_URL} className={styles.secondaryLink} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                    <a href={EMAIL_URL} className={styles.secondaryLink}>
                      Contact
                    </a>
                    <a href="#projects" className={styles.secondaryLink}>
                      View Projects →
                    </a>
                  </motion.div>
                </div>

                <div className={styles.heroArt}>
                  <div className={styles.heroStage}>
                    <TopologyGraphic />
                    <span className={styles.heroWatermark}>ARB</span>
                    <HeroPhotoNodes />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Section id="about" label="// 00 — ABOUT">
            <div className={styles.aboutStatsRow}>
              <div className={styles.aboutPortraitFrame}>
                <img
                  src={`${BASE}images/about-face.webp`}
                  alt="Portrait of Abdul Rehman Baseem"
                  className={styles.aboutPortrait}
                  loading="lazy"
                />
              </div>
              <div className={styles.aboutRightCol}>
                <div className={styles.aboutInfoRow}>
                  <div className={styles.aboutInfoItem}>
                    <img src={`${BASE}images/carleton-logo.svg`} alt="Carleton University" className={styles.carletonLogo} />
                    <p className={styles.aboutInfoSub}>B.IT. Network Technology · April 2027</p>
                    <div className={styles.aboutInfoTags}>
                      <span className={styles.aboutInfoTag}>General In-Course Scholarship</span>
                      <span className={styles.aboutInfoTag}>English · Urdu</span>
                    </div>
                  </div>
                  <div className={styles.aboutInfoItem}>
                    <img src={`${BASE}images/goc-logo.png`} alt="Government of Canada" className={styles.gocLogo} />
                    <p className={styles.aboutInfoSub}>Security Clearance · Valid until April 2035</p>
                    <div className={styles.aboutInfoTags}>
                      <span className={styles.aboutInfoTag}>Secret level</span>
                      <span className={styles.aboutInfoTag}>Issued April 2025</span>
                    </div>
                  </div>
                </div>
                <div className={styles.statsGrid}>
                  {QUICK_STATS.map((stat) => (
                    <AnimatedStat key={stat.label} value={stat.value} label={stat.label} />
                  ))}
                </div>
              </div>
              <p className={styles.aboutBio}>
                Fourth-year B.IT. Network Technology student at Carleton University (joint with Algonquin College). I completed three consecutive co-op terms at Shared Services Canada across enterprise LAN operations, NetDevOps pipelines, infrastructure automation and full-stack application delivery, all on production systems under federal change-control and security baseline requirements. I'm now the founding software developer at 4Ummah, building a directory of Muslim-built products and jobs on Next.js and Supabase. Outside of work, I build things end to end: VisionCompanion, an AI walking companion that announces street hazards to blind and low-vision pedestrians, and BlackBoxNet, a multi-vendor network replay platform that applies real incident-investigation methodology to lab environments.
              </p>
            </div>
          </Section>

          <Section id="experience" label="// 01 — EXPERIENCE">
            <div className={styles.experienceLayout}>
              <div className={styles.timeline}>
                {EXPERIENCE.map((job, index) => (
                  <article
                    key={job.title}
                    id={`experience-${job.slug}`}
                    ref={(el) => {
                      timelineItemRefs.current[index] = el
                    }}
                    className={`${styles.timelineItem} ${index === activeJob ? styles.timelineItemActive : ''}`.trim()}
                  >
                    <span className={styles.timelineDot} aria-hidden="true" />
                    <div className={styles.timelineCard}>
                      <div className={styles.timelineMetaRow}>
                        <p className={styles.timelinePeriod}>{job.period}</p>
                        <span className={styles.timelineLayer}>
                          L{EXPERIENCE.length - index} · {job.layer}
                        </span>
                      </div>
                      <h2 className={styles.timelineTitle}>{job.title}</h2>
                      <div className={styles.timelineCompanyRow}>
                        <p className={styles.timelineCompany}>{job.company}</p>
                        <PlaceholderLogo src={job.logo} />
                      </div>
                      {job.highlights.length ? (
                        <ul className={styles.timelineBullets}>
                          {job.highlights.map((bullet) => (
                            <li key={bullet}>{renderRichText(bullet)}</li>
                          ))}
                        </ul>
                      ) : null}
                      {hasExperienceDetails(job) ? (
                        <a href={routeHref(`${EXPERIENCE_ROUTE_PREFIX}${job.slug}`)} className={styles.caseStudyLink} onClick={handleDetailNav(routeHref(`${EXPERIENCE_ROUTE_PREFIX}${job.slug}`))}>
                          Read more →
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
              <CareerStack jobs={EXPERIENCE} activeIndex={activeJob} onSelect={scrollToJob} />
            </div>

            <a href={RESUME_PAGE_HREF} className={styles.resumeLink} onClick={handleDetailNav(RESUME_PAGE_HREF)}>
              View full resume →
            </a>
          </Section>

          <Section id="projects" label="// 02 — PROJECTS">
            <ProjectCarousel
              items={PROJECTS}
              getKey={(project) => project.slug}
              getLabel={(project) => project.name}
              renderItem={(project) => (
                <motion.article
                  key={project.name}
                  className={styles.projectCard}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.2, ease: 'easeOut' }}
                >
                  <div className={styles.projectMedia}>
                    <div className={styles.projectMediaHeader}>
                      {project.featured ? <span className={styles.featuredBadge}>FEATURED</span> : null}
                      {project.status ? <span className={styles.statusBadge}>{project.status}</span> : null}
                    </div>
                    <div className={styles.projectImageFrame}>
                      <ProjectImage project={project} />
                    </div>
                  </div>
                  <div className={styles.projectBody}>
                    <div className={styles.projectMeta}>
                      <div className={styles.projectTags}>
                        {project.tags.map((tag) => (
                          <span key={tag} className={styles.projectTag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className={styles.projectYear}>{project.year}</p>
                    </div>
                    <h2 className={styles.projectTitle}>{project.name}</h2>
                    <p className={styles.projectDescription}>{project.blurb}</p>
                    <p className={styles.projectOutcome}>{project.result}</p>
                    {project.github || project.external || project.slug ? (
                      <div className={styles.projectLinks}>
                        {project.github ? (
                          <a href={project.github} target="_blank" rel="noreferrer">
                            GitHub
                          </a>
                        ) : null}
                        {project.external ? (
                          <a href={project.external} target="_blank" rel="noreferrer">
                            {project.externalLabel || 'Live demo'}
                          </a>
                        ) : null}
                        {project.tryHref ? (
                          <a href={project.tryHref} onClick={handleDetailNav(project.tryHref)}>
                            Try the demo
                          </a>
                        ) : null}
                        {project.demo ? (
                          <a href={project.demo} target="_blank" rel="noreferrer">
                            Watch demo
                          </a>
                        ) : null}
                        {project.slug ? (
                          <a href={routeHref(`${PROJECT_ROUTE_PREFIX}${project.slug}`)} onClick={handleDetailNav(routeHref(`${PROJECT_ROUTE_PREFIX}${project.slug}`))}>
                            Case study →
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              )}
            />
            <GithubActivity />
          </Section>

          <Section id="extracurriculars" label="// 03 — EXTRACURRICULARS">
            <div className={styles.extraGrid}>
              {EXTRACURRICULARS.map((item) => (
                <a key={item.org} href={item.href} className={styles.extraCard} target="_blank" rel="noreferrer" aria-label={`${item.role} at ${item.org}, ${item.period}. Opens ${item.org} website`}>
                  <span className={styles.extraLogo}>
                    <img src={item.logo} alt="" loading="lazy" />
                  </span>
                  <span className={styles.extraRole}>{item.role}</span>
                  <span className={styles.extraPeriod}>{item.period}</span>
                  <span className={styles.extraArrow} aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </Section>

          <Section id="skills" label="// 04 — SKILLS">
            <SkillsToolbox skills={SKILLS} />
          </Section>

          <Section id="contact" label="// 05 — CONTACT">
            <div className={styles.contactInfo}>
              <p className={styles.contactIntro}>
                <span className={styles.contactIntroLine}>Seeking new grad roles in network engineering, NetDevOps and infrastructure.</span>
                <span className={styles.contactIntroLine}>Graduating April 2027, available from May.</span>
              </p>
              <div className={styles.contactLinks}>
                {contactLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href || undefined}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className={styles.contactLink}
                  >
                    <span className={styles.contactIcon} aria-hidden="true">
                      <ContactMethodIcon id={item.id} />
                    </span>
                    <span>
                      <strong>{item.label}</strong>
                      <span>
                        {item.id === 'email' && item.value.includes('@') ? (
                          <>
                            {item.value.split('@')[0]}@<wbr />
                            {item.value.split('@').slice(1).join('@')}
                          </>
                        ) : (
                          item.value
                        )}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
              <a href={RESUME_URL} className={styles.primaryButton} download="Abdul_Rehman_Resume.pdf">
                Download Resume
              </a>
            </div>
          </Section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.container}>
            <p>© 2026 Abdul Rehman Baseem · Built with React + Vite</p>
          </div>
        </footer>
      </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  )
}
