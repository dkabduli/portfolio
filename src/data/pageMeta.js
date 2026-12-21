// Title, description and preview image for every page. Read by the app (document.title), by
// vite.config.js (writes one HTML file per page) and by scripts/og_images.mjs (draws the images).
// After adding a page here, run `npm run og:images`.

export const SITE_URL = 'https://dkabduli.github.io/portfolio/'
export const BUG_WRITEUP_PATH = 'writeups/free5gc-5qi-bug'
export const SLICE_DEMO_PATH = 'demos/5g-slice-flood'

const SUFFIX = ' | Abdul Rehman Baseem'

export const PAGES = [
  {
    path: '',
    og: 'home',
    title: 'Abdul Rehman Baseem | Infrastructure & NetDevOps Portfolio',
    description:
      'Founding developer at 4Ummah. B.IT. Network Technology, Class of 2027, with 3 co-op terms at Shared Services Canada and an active Secret clearance. Seeking new grad infrastructure and NetDevOps roles.',
    card: { heading: 'Abdul Rehman Baseem', label: 'Infrastructure & NetDevOps', text: 'Founding Developer at 4Ummah. Three co-op terms at Shared Services Canada. Carleton B.IT. 2027.', image: 'profile-hero.webp' },
  },
  {
    path: BUG_WRITEUP_PATH,
    og: 'free5gc-bug',
    type: 'article',
    title: `How we found a bug in free5GC${SUFFIX}`,
    description:
      'One changed number took down a 5G session. Nine values were missing from a list in free5GC, an open-source 5G core. What broke, how it was traced, and the fix.',
    card: { heading: 'How we found a bug in free5GC', label: 'Write-up', text: 'One changed number took down a 5G session. What broke, how it was traced, and the fix.', image: 'capstone-3d-map.webp' },
  },
  {
    path: SLICE_DEMO_PATH,
    og: '5g-slice-flood',
    title: `Flood the 5G slice${SUFFIX}`,
    description:
      'An interactive demo built from real measurements. Flood a shared 5G link, change how it queues traffic, and watch safety pings drop from 54.6 ms to 0.52 ms.',
    card: { heading: 'Flood the 5G slice', label: 'Interactive demo', text: 'Flood a shared link, change the queue, and watch real safety pings go from 54.6 ms to 0.52 ms.', image: 'slice-flood-chart.webp', contain: true },
  },
  {
    path: 'projects',
    og: 'projects',
    title: `Projects${SUFFIX}`,
    description:
      'Six projects: a 5G network slicing capstone, a network outage replay tool, an AI accessibility app, a client online shop, an embedded red-light camera and a Cisco routing lab.',
    card: { heading: 'Projects', label: 'Portfolio', text: 'A 5G capstone, a network outage replay tool, an accessibility app, a client shop and two labs.', image: 'slice-flood-chart.webp', contain: true },
  },
  {
    path: 'projects/5g-network-slicing',
    og: '5g-network-slicing',
    title: `5G Network Slicing Capstone${SUFFIX}`,
    description:
      'Three isolated 5G slices on one shared link. Safety-slice median latency under a flood fell from 56.8 ms to 0.52 ms. Built with Free5GC, UERANSIM and Containerlab.',
    card: { heading: '5G Network Slicing Capstone', label: 'Project', text: 'Three isolated 5G slices on one shared link. Latency under a flood: 56.8 ms down to 0.52 ms.', image: 'capstone-3d-map.webp' },
  },
  {
    path: 'projects/visioncompanion',
    og: 'visioncompanion',
    title: `VisionCompanion${SUFFIX}`,
    description: 'An AI walking companion that announces street hazards to blind and low-vision pedestrians.',
    card: { heading: 'VisionCompanion', label: 'Project', text: 'An AI walking companion that announces street hazards to blind and low-vision pedestrians.', image: 'visioncompanion-near-me.webp' },
  },
  {
    path: 'projects/shop-elsewhere-arnprior',
    og: 'shop-elsewhere-arnprior',
    title: `Shop Elsewhere Arnprior${SUFFIX}`,
    description: 'Freelance e-commerce site for a small Arnprior business selling native plants and organic sourdough.',
    card: { heading: 'Shop Elsewhere Arnprior', label: 'Client project', text: 'An e-commerce site for a small business selling native plants and organic sourdough.', image: 'shop-elsewhere-home.webp' },
  },
  {
    path: 'projects/blackboxnet',
    og: 'blackboxnet',
    title: `BlackBoxNet${SUFFIX}`,
    description: 'A network incident replay platform with 12 outage scenarios across Cisco, Juniper and Nokia.',
    card: { heading: 'BlackBoxNet', label: 'Project', text: 'Replays network incidents: 12 outage scenarios across Cisco, Juniper and Nokia.', image: 'blackboxnet-dashboard.webp' },
  },
  {
    path: 'projects/redlight-sentinel',
    og: 'redlight-sentinel',
    title: `RedLight Sentinel${SUFFIX}`,
    description: 'A red-light camera on a bare-metal Arduino Uno, written at the register level with no Arduino library calls.',
    card: { heading: 'RedLight Sentinel', label: 'Project', text: 'A red-light camera on a bare-metal Arduino Uno, with no Arduino library calls.', image: 'redlight-circuit.webp' },
  },
  {
    path: 'projects/ipv6-eigrp-network',
    og: 'ipv6-eigrp-network',
    title: `IPv6 EIGRP Network${SUFFIX}`,
    description: 'An IPv6 EIGRP lab on a multi-router Cisco topology: passive interfaces, summarization and authentication, checked at every step.',
    card: { heading: 'IPv6 EIGRP Network', label: 'Lab', text: 'EIGRP for IPv6 on a multi-router Cisco topology, checked at every step.', image: 'ipv6-network.webp' },
  },
  {
    path: 'experience/4ummah-software-developer',
    og: '4ummah',
    title: `Founding Software Developer at 4Ummah${SUFFIX}`,
    description: 'Building a directory of Muslim-built products, jobs and events on Next.js and Supabase, live at 4ummah.co.',
    card: { heading: 'Founding Software Developer at 4Ummah', label: 'Experience', text: 'A directory of Muslim-built products, jobs and events, live at 4ummah.co.', image: '4ummah-home.webp' },
  },
  {
    path: 'experience/infrastructure-dev-intern',
    og: 'infrastructure-dev-intern',
    title: `Infrastructure Dev Intern at Shared Services Canada${SUFFIX}`,
    description: 'Replaced a spreadsheet intake process with a production Next.js and PostgreSQL platform, and automated ticket intake across 10+ service areas.',
    card: { heading: 'Infrastructure Dev Intern', label: 'Shared Services Canada', text: 'A production intake platform on Next.js and PostgreSQL, and ticket automation across 10+ service areas.', image: 'ssc-logo.webp', contain: true },
  },
  {
    path: 'experience/netdevops-intern',
    og: 'netdevops-intern',
    title: `NetDevOps Intern at Shared Services Canada${SUFFIX}`,
    description: 'Cut certificate provisioning from 20-30 minutes to under 2 with Ansible, and gated GitLab CI/CD on Zabbix health checks.',
    card: { heading: 'NetDevOps Intern', label: 'Shared Services Canada', text: 'Certificate provisioning cut from 20-30 minutes to under 2 with Ansible.', image: 'aap-logo.webp', contain: true },
  },
  {
    path: 'experience/lan-operations-technician',
    og: 'lan-operations-technician',
    title: `LAN Operations Technician at Shared Services Canada${SUFFIX}`,
    description: 'Brought 50+ Juniper switches into security baseline compliance with scripted firmware upgrades.',
    card: { heading: 'LAN Operations Technician', label: 'Shared Services Canada', text: '50+ Juniper switches brought into compliance with scripted firmware upgrades.', image: 'lan-switch-upgrade.webp' },
  },
  {
    path: 'resume',
    og: 'home',
    title: `Resume${SUFFIX}`,
    description: 'One-page resume: infrastructure, NetDevOps and full-stack work at 4Ummah and Shared Services Canada.',
  },
]

export function metaForRoute(route) {
  return PAGES.find((page) => page.path === (route || '')) || PAGES[0]
}
