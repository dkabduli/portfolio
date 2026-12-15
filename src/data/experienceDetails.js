// The longer write-ups shown under "The details" on each experience page.
export const EXPERIENCE_DETAILS = {
  '4ummah-software-developer': [
    {
      title: 'The organisation side, end to end',
      text: 'Organisations are how companies get onto 4Ummah, so this flow had to work from the first form to a published job. I built the whole path, then hardened it through review.',
      bullets: [
        'Registration that asks who is registering, requires agreement to the community guidelines, and checks the website and **LinkedIn** page.',
        'A tabbed **admin review queue**, plus takedown and reinstatement for verified organisations. A takedown also takes their jobs down.',
        'A reapply path for declined organisations, so a rejection is not a dead end.',
        'Organisation-level **job publishing**, company profile fields, and a public company page.',
      ],
    },
    {
      title: 'Bringing in real listings',
      text: 'A directory is only useful once it has real content. I built importers so listings come from the source instead of being typed in by hand.',
      bullets: [
        'Job postings pulled from company **applicant tracking systems** and matched to verified organisations, with only published roles shown.',
        'Product listings, logos and screenshots filled from the **App Store**, querying the right storefront for each app.',
        'Fetching that refuses a redirect onto a private host before following it, so the importer cannot be pointed at internal services.',
      ],
    },
    {
      title: 'Events and jobs people can browse',
      text: 'Once listings were in, people needed to find the right one.',
      bullets: [
        'Events filtered in the **database** instead of the browser, and grouped by how soon they happen.',
        "Event cards that show the time in the **viewer's own time zone**, including for repeating events.",
        'A venue picker on the event form, with a way to request a venue that is not listed yet.',
        'Jobs filtered by **experience level**. Roles with no listed level stay visible until someone filters by level.',
      ],
    },
    {
      title: 'Accounts and admin tools',
      text: 'I completed the account lifecycle and filled gaps around the edges of the site.',
      bullets: [
        '**Password recovery**, **email confirmation** and route **middleware**.',
        'A fix for public company pages that returned a **500 error** to signed-out visitors.',
        'An earlier redesign of the home, events and organisation pages, and admin tools for featuring listings.',
      ],
    },
    {
      title: 'Search visibility',
      text: 'The site is server-rendered because most visitors will arrive from search. I added the pieces that let search engines understand it.',
      bullets: [
        '**Structured data** for jobs, products, events and companies.',
        'A **sitemap** and **robots** rules behind an indexing switch, keeping suspended organisations and cancelled events out of the sitemap.',
        'Listing ids accepted as permalinks and redirected to their readable address.',
      ],
    },
    {
      title: 'Security and how we work',
      text: 'I audited the session, route and **Postgres Row Level Security** boundaries and revoked access nobody needed. I work with four other developers on **Next.js** and **Supabase**. Work is planned in **Jira** sprints, every change is a pull request reviewed by the lead developer, and applied database migrations are never edited.',
    },
  ],
  'infrastructure-dev-intern': [
    {
      title: 'The intake platform',
      text: 'A full-stack replacement for the **Excel** process behind Commercial Wireless Services requests, built with **Next.js 15**, **React 19**, **Prisma**, **PostgreSQL 16** and **Docker**.',
      bullets: [
        'Sign-in through **Microsoft Entra SAML SSO**, with **4 global roles** and **5 request-level roles** checked again at the API.',
        'Client links protected by passwords, expiry and encrypted invites, with saved progress.',
        'One request can cover several buildings, each with its own coverage areas, cabling assessment and files.',
        'Field-level change history, and full-text search across every request.',
        '**48 automated test cases** across unit and end-to-end coverage.',
      ],
    },
    {
      title: 'The next release: GC WiFi Deployment',
      text: 'After launch, the app grew into the platform used to intake, review and track enterprise Wi-Fi deployments. I led that release.',
      bullets: [
        'A **bilingual English and French** experience across dashboards, forms, client links and settings.',
        'Owners, due dates and **SLA** visibility, with queues for my work, unassigned, upcoming and overdue requests.',
        'Floor-by-floor coverage intake with floor plans and photos, and exports packaged with **checksums**.',
        'An accessibility pass covering keyboard use, focus, reduced motion and **dark mode**.',
      ],
    },
    {
      title: 'Email to ticket',
      text: 'A scheduled **Python** service reads a shared **Microsoft 365** mailbox through **Microsoft Graph** and creates **Taiga** tickets, replacing manual triage.',
      bullets: [
        'Clear matches go straight to an owner. Anything ambiguous goes to a shared queue, with daily **Teams** reminders.',
        'Duplicate checks on two message IDs, so scanning the mailbox again never creates a second ticket.',
        'A dry-run mode that is on by default, and **25 automated tests**.',
        'A separate **n8n** workflow routes intake across **10+ service areas**, checked against **25+ production-ready tickets**.',
      ],
    },
    {
      title: 'Moving n8n and DocuSeal',
      text: 'I moved both platforms to a new server: **7 active workflows** and every DocuSeal record. I rebuilt the **Docker** stack, restored the databases, synced the files and compared row counts before switching over. Deployment recovery went from **20 to 30 minutes** to **under 10**.',
    },
    {
      title: 'Workload reporting',
      text: 'A **Python** pipeline cleans large **Clarity** exports, runs on **Ansible Automation Platform**, and publishes **Power BI**-ready data to **SharePoint**. **SHA-256** read-back checks confirm every upload.',
    },
    {
      title: 'Releases and recovery',
      text: 'I traced production failures across **Podman** containers, **Prisma** migrations and **PostgreSQL** readiness, then turned the fixes into deployment and rollback runbooks. Every release went through federal change control, with documented testing and service-owner sign-off.',
    },
  ],
  'netdevops-intern': [
    {
      title: 'Zabbix in the pipeline',
      text: 'Zabbix was already sending alerts, but nothing in the pipeline acted on them. I wired its health checks into **GitLab CI** gates across **dev, staging and prod**, so a degraded device could block a deployment before it reached the next stage. Host groups map to pipeline variables, so one job template works everywhere.',
    },
    {
      title: 'Certificates and Linux patching',
      text: 'I replaced a manual **OpenSSL** process with **Ansible** across **5 roles**, then extended the same structure to checking servers after patching.',
      bullets: [
        'One run creates the OpenSSL config, private key and certificate request in the **TLS Protect and Azure** format.',
        'Health checks for **14 documented Linux servers** across two sites.',
        'Playbooks reach **GitLab** through a jump host, so files get to the right project without manual transfer.',
      ],
    },
    {
      title: 'Playbook cleanup',
      text: 'I audited the playbook library that network operations used every day, refactored **20+ Ansible playbooks** and automated **15 monitoring jobs**. That removed **30%** of redundant steps.',
    },
    {
      title: 'GitLab account audit',
      text: 'I wrote a **REST API** script that covered every account in the organization and gave platform admins a prioritized list of **132 inactive accounts**. We agreed on timing so active teams were not disrupted.',
    },
    {
      title: 'Ansible Forms assessment',
      text: 'I assessed **Ansible Forms** as a self-service front end for other teams. The result was a phased plan, starting with read-only health checks, that senior engineers approved.',
    },
  ],
  'lan-operations-technician': [
    {
      title: 'Firmware upgrades',
      text: 'The switches were **Juniper EX-4300** models spread across National Capital Region sites, and they needed newer firmware to meet the **security baseline**.',
      bullets: [
        '**Linux shell scripts** pushed the firmware in batches, checked the installed version and logged the status of each device.',
        'Upgrades ran in approved maintenance windows, with rollback steps ready.',
        'The logs gave the security team an audit trail for baseline sign-off and **CVE** fixes.',
      ],
    },
    {
      title: 'Site documentation',
      text: 'I designed **Visio** topology diagrams and put subnet tables, physical layouts and device lists for **10+ sites** in one indexed place. Field technicians formally adopted them as the single source of truth, and calls during incidents were resolved about **40%** faster.',
    },
    {
      title: 'Working with other teams',
      text: 'I worked with field technicians and the operations center during live incidents, and with security on the timelines for fixing vulnerabilities.',
    },
  ],
}
