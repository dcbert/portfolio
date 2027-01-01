/**
 * Single source of truth for davidebert.it.
 *
 * The React sections, the JSON-LD, the <title>/meta tags, the sitemap and llms.txt
 * are all built from this file (see scripts/profile-plugin.js). Facts here must match the
 * public CV (public/Davide_Bert_CV_public.pdf). Update the PDF and this file in the same PR.
 *
 * Keep this file free of browser/Vite-only imports: vite.config.js imports it in Node.
 */

export const profile = {
  site: {
    url: 'https://davidebert.it',
    name: 'Davide Bert',
    headline: 'Senior Full-Stack Software Engineer — Cloud-Native Platforms',
    motto: 'I learn how things work by building them.',
    // First paragraph under the headline. Also the meta description base for the og/twitter text.
    summary:
      'I build and run web platforms end to end: React and TypeScript front ends, C#/.NET and Python/Django back ends, SQL databases, and Kubernetes on Google Cloud. At ewo, a lighting manufacturer in Italy, I moved a product configurator from Windows IIS to Kubernetes. Before that I worked on Röchling Automotive’s smart-factory platform across 22 plants, first as a specialist and then as team leader.',
    metaDescription:
      'Senior full-stack engineer in Italy (CET): React, C#/.NET, Python/Django, Kubernetes on Google Cloud. Configurator project open 4 s → 0.9 s. Smart-factory platform across 22 plants.',
    socialDescription:
      'Senior full-stack engineer: React, C#/.NET, Python/Django, Kubernetes on Google Cloud. Smart-factory platform across 22 plants.',
    keywords:
      'Davide Bert, Senior Full-Stack Software Engineer, .NET, React, TypeScript, Kubernetes, Django, PostgreSQL',
    location: 'Trento, Italy (CET)',
    education: 'Five-year IT technical diploma (Italy) · Software Engineer since 2018.',
    experienceSince: 2018,
    languages: ['it', 'en'],
    // Shown in the hero and at the start of the contact text. Change it here to change both.
    availability: 'Open to interesting conversations and selected projects.',
    contactLine: 'Tell me what you’re building, what’s stuck, and your timeline.',
    // Sitemap <lastmod> of the homepage. Update it when the homepage content changes.
    dateModified: '2027-01-01',
    portrait: '/me.jpg',
    portraitWebp: '/me.webp',
    ogImage: '/og.png',
  },

  links: {
    email: 'dc.bert@outlook.com',
    linkedin: 'https://www.linkedin.com/in/davide-bert/',
    github: 'https://github.com/dcbert',
    x: 'https://x.com/bertdev',
  },

  /** Public CV download. Set enabled to false to hide every CV link on the site. */
  cv: {
    enabled: true,
    path: '/Davide_Bert_CV_public.pdf',
    downloadName: 'Davide_Bert_CV.pdf',
    label: 'Download CV (PDF)',
    // GoatCounter event name for CV clicks (see analytics below).
    eventPath: 'cv-download',
  },

  /**
   * Cookieless analytics (GoatCounter), no cookie banner needed.
   * Fill in ONE value to switch it on: the site code you chose at signup, e.g. 'davidebert'
   * (the part before .goatcounter.com). Leave it empty and no analytics script is loaded.
   * It can also be set with the VITE_GOATCOUNTER_CODE environment variable at build time.
   */
  analytics: {
    goatcounterCode: '',
  },

  experience: [
    {
      when: 'Oct 2025 — now',
      title: 'Senior Software Developer',
      company: 'ewo',
      industry: 'lighting manufacturer',
      place: 'Cortaccia (BZ)',
      bullets: [
        'Primary engineer on the product configurator in an 8-person digital department: refactored it into .NET + React 19 and moved it from Windows VMs/IIS to Kubernetes on Google Cloud with Pulumi. Opening a project went from 4 s to 0.9 s.',
        'Cut a production endpoint’s median from 685 to 92 ms and raised test coverage from 61% to 84%.',
        'Led the .NET 8 → .NET 10 upgrade and owned production support for the configurator, resolving incidents and blockers.',
        'I use AI coding agents for implementation and first review. I set the scope, review and merge every change, and validate it in production.',
      ],
    },
    {
      when: 'Sep 2022 — Sep 2025',
      title: 'Team Leader, Smart Factory Applications',
      company: 'Röchling Automotive',
      industry: 'automotive supplier',
      place: 'Laives (BZ)',
      bullets: [
        'Led the 4-person application team on the central smart-factory platform (IIoT: industrial internet of things) for 22 plants / 400+ lines: production by shift, maintenance, KPIs, Andon (shop-floor status boards).',
        'The platform was the plants’ system of record for maintenance and scrap declaration. Stack: Django REST Framework, Vue.js, PostgreSQL.',
        'From Jun 2024 also led the infrastructure team (DBA, Linux servers) alongside the application team.',
      ],
    },
    {
      when: 'Aug 2020 — Aug 2022',
      title: 'Specialist, Smart Factory Applications',
      company: 'Röchling Automotive',
      industry: 'automotive supplier',
      place: 'Laives (BZ)',
      bullets: [
        'Built and ran features on the central smart-factory platform: Django REST Framework, Vue.js and PostgreSQL, on a ~300 GB database growing ~10 GB/month.',
      ],
    },
    {
      when: 'Feb 2018 — Jul 2020',
      title: 'Software Developer (intern, then Junior .NET developer)',
      company: 'FERCAM',
      industry: 'logistics',
      place: 'Bolzano',
      bullets: [
        'Worked with .NET and SQL Server on Azure.',
        'Built shared frontend components and backend helpers for a reusable data grid with dynamic filters and sorting.',
      ],
    },
  ],

  /** Featured project (full-width block). */
  flagship: {
    name: 'MinerSentinel',
    pitch:
      'What is each of these miners actually doing? Every vendor answers differently. MinerSentinel translates them all into one fleet, on your own box.',
    summary:
      'Self-hosted monitor for mixed home Bitcoin ASIC fleets (Bitaxe, Avalon, NMAxe, NerdNOS). One registry, canonical units, alerts, controls. Published on the Umbrel App Store.',
    facts: [
      ['One registry', 'Bitaxe, Avalon, NMAxe, NerdNOS in one device list'],
      ['One set of units', 'GH/s, W, °C, J/TH, whatever the vendor sends'],
      ['Alerts', 'Telegram, Discord, ntfy, Gotify or a webhook'],
      ['Controls', 'Reboot, fans, frequency and voltage presets, LAN discovery'],
      ['Solo odds', 'Pool best shares, energy cost, probability of a block'],
      ['In use', '5,700+ Docker Hub pulls per service image'],
    ],
    badge: 'Published on the Umbrel App Store',
    repo: 'https://github.com/dcbert/miner-sentinel',
    repoLabel: 'dcbert/miner-sentinel',
    umbrel: 'https://apps.umbrel.com/app/miner-sentinel',
    dockerDocs: 'https://dcbert.github.io/miner-sentinel/getting-started/docker',
  },

  /** BRT Orchestrator: short teaser on the homepage, full case study on its own page. */
  brt: {
    name: 'BRT Orchestrator',
    pitch:
      'The agent says it is done. What did it decide without you? BRT runs Claude agents on your issues and tickets. Your tests check each change and, by default, no pull request opens before you approve it.',
    status: 'Public beta · Made for Linux · Claude only · Apache-2.0',
    hook: 'All 41 tests passed. A customer could still pay twice.',
    steps: [
      ['Ticket', 'Retry failed payments automatically'],
      ['Tests', '41 of 41 pass'],
      [
        'Review',
        'After one fix, a second session still finds 1 blocker: a replaced order can be charged',
      ],
      ['BRT', 'Stops and asks a person'],
    ],
    note: 'One recorded run, in a shop made for the example, with a fake payment provider. In another run of the same ticket, the review missed this danger.',
    cta: 'The decisions behind BRT',
    summary:
      'Self-hosted web app that runs Claude agents on issues and tickets. Your tests check each change and, by default, no pull request opens before you approve it. Public beta, made for Linux, Claude only, Apache-2.0.',
    repo: 'https://github.com/dcbert/brt-orchestrator',
    repoLabel: 'dcbert/brt-orchestrator',
    docs: 'https://dcbert.github.io/brt-orchestrator/',
  },

  /** Other projects, shown as an index list. */
  projects: [
    {
      name: 'prime-directive-workflow',
      question: 'Can one set of rules keep coding agents consistent across repos?',
      line: 'AGENTS.md, subagents, skills and a commit hook for Claude Code, Codex, opencode, Grok Build and Hermes Agent in multi-repo workspaces. MIT, with CI and releases.',
      tags: 'Bash · AGENTS.md · Git hooks',
      href: 'https://github.com/dcbert/prime-directive-workflow',
    },
    {
      name: 'RaccBuddy',
      question: 'Can an AI remember people without the cloud?',
      line: 'A local companion with long-term memory and proactive nudges, on Telegram and WhatsApp.',
      tags: 'LangGraph · pgvector · Ollama',
      href: 'https://github.com/raccbuddy-labs/raccbuddy',
    },
    {
      name: 'zed-dotnet-debugger',
      question: 'Can I debug .NET in Zed?',
      line: 'Debug C#, F# and VB.NET in Zed with netcoredbg over DAP. CI passes and a live Zed debug session was verified. Archived: my submission to the Zed extension registry was closed, so it is a read-only reference and not maintained.',
      tags: 'Rust · WASM · DAP · netcoredbg',
      href: 'https://github.com/dcbert/zed-dotnet-debugger',
      archived: true,
    },
  ],

  /** Merged contributions to other people's projects. */
  openSource: [
    {
      repo: 'jcass77/django-apscheduler',
      ref: '#167',
      line: 'Duplicate-key fix for PostgreSQL job updates: select_for_update on update and delete (2022)',
      href: 'https://github.com/jcass77/django-apscheduler/pull/167',
    },
    {
      repo: 'Comfy-Org/ComfyUI',
      ref: '#16608',
      line: 'Clamp Qwen Image 2.1 fp16 activations in place (2026)',
      href: 'https://github.com/Comfy-Org/ComfyUI/pull/16608',
    },
    {
      repo: 'getumbrel/umbrel-apps',
      ref: '6 merged PRs',
      line: 'MinerSentinel app submission and version updates (2026)',
      href: 'https://github.com/getumbrel/umbrel-apps/pulls?q=is%3Apr+is%3Amerged+author%3Adcbert+miner-sentinel',
    },
    {
      repo: 'xai-org/xai-sdk-python',
      ref: '#101',
      line: 'Docs fix: the default API request timeout is 27 min, not 15 (2026)',
      href: 'https://github.com/xai-org/xai-sdk-python/pull/101',
    },
  ],

  /** Short write-ups. The homepage shows the paid ones (`paid: true`). Facts come from the public CV only. */
  caseStudies: [
    {
      id: 'ewo',
      paid: true,
      title: 'Product configurator modernization',
      context: 'ewo, lighting manufacturer · Italy · Senior Software Developer · Oct 2025 — now',
      problem:
        'The configurator started as an early prototype that had outgrown its hosting and ran on Windows VMs/IIS.',
      approach:
        'As primary engineer in an 8-person digital department, I refactored it into .NET + React 19 and moved it to Kubernetes on Google Cloud, with the infrastructure written as code in Pulumi (Python). I designed a product-code model across configurator, database, ERP export and PDFs, and a relational catalog. Validated with golden-walk regression tests (recorded real configurations, replayed and compared).',
      result:
        'Opening a project: 4 s → 0.9 s. A production endpoint’s median: 685 → 92 ms (20-path A/B, identical results). An index query: 1,100 → 44 ms. 279 golden-walk tests, 0 differences. Test coverage 61% → 84%.',
      stack: [
        'C#',
        '.NET',
        'React 19',
        'TypeScript',
        'MySQL',
        'Kubernetes',
        'Google Cloud',
        'Pulumi',
        'GitLab CI',
      ],
      links: [
        {
          label: 'How I moved the configurator to Kubernetes',
          href: '/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
        },
      ],
    },
    {
      id: 'roechling',
      paid: true,
      title: 'Central smart-factory (IIoT) platform',
      context:
        'Röchling Automotive, automotive supplier · Italy · Specialist, then Team Leader · Aug 2020 — Sep 2025',
      problem:
        'Production by shift, maintenance, KPIs from line to world level and Andon (shop-floor status boards), across many plants, on one platform.',
      approach:
        'IIoT here means industrial internet of things: machines, line stations and plant systems sharing one data model. I worked on the central platform in Django REST Framework, PostgreSQL and Vue.js, first as a specialist, then as team leader of a 4-person application team. From Jun 2024 I also led the infrastructure team.',
      result:
        '22 plants and 400+ production lines on one system, the plants’ system of record for maintenance and scrap declaration, on a ~300 GB database growing ~10 GB/month from machine-to-machine data.',
      stack: ['Django', 'PostgreSQL', 'Vue.js', 'Linux'],
      links: [
        {
          label: 'How the 22-plant smart-factory platform is built',
          href: '/writing/smart-factory-iiot-django-postgresql',
        },
      ],
    },
    {
      id: 'minersentinel',
      title: 'MinerSentinel: self-hosted ASIC fleet monitor',
      context: 'Open source · side project',
      problem: 'Every miner vendor exposes its data differently.',
      approach:
        'One device registry and canonical units across Bitaxe, Avalon, NMAxe and NerdNOS, with alerts (Telegram, Discord, ntfy, Gotify, webhook) and device controls.',
      result: 'Published on the Umbrel App Store. 5,700+ Docker Hub pulls per service image.',
      stack: ['Django', 'React', 'PostgreSQL', 'Docker'],
      links: [
        { label: 'MinerSentinel project page', href: '/projects/minersentinel' },
        { label: 'dcbert/miner-sentinel', href: 'https://github.com/dcbert/miner-sentinel' },
        { label: 'Umbrel App Store', href: 'https://apps.umbrel.com/app/miner-sentinel' },
      ],
    },
  ],

  /** What visitors can bring to me. Each item links to the work that backs it up. */
  services: [
    {
      title: 'Moving .NET apps off Windows servers',
      body: 'From Windows VMs and IIS to Linux containers on Kubernetes, with the infrastructure written as code.',
      proof: 'How I moved a product configurator',
      href: '/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
    },
    {
      title: 'Finding and fixing slow endpoints and queries',
      body: 'I measure first, then fix the query or the schema. One index query went from 1,100 to 44 ms.',
      proof: 'The before-and-after results',
      href: '/writing/iis-dotnet-to-kubernetes-gcp-pulumi#iis-results',
    },
    {
      title: 'Building factory-floor platforms',
      body: 'Production, maintenance and KPIs on one system, from a single line to 22 plants.',
      proof: 'How the smart-factory platform is built',
      href: '/writing/smart-factory-iiot-django-postgresql',
    },
    {
      title: 'Using AI coding agents well',
      body: 'Shared rules and commit hooks, your own tests before and after each change, and a person reviewing the result.',
      proof: 'The decisions behind BRT Orchestrator',
      href: '/projects/brt-orchestrator',
    },
  ],

  /** One-line footer mention. */
  offTheClock: [
    {
      name: 'Doge Astronaut',
      blurb: 'my digital artwork, delivered to the Moon in 2025',
      href: 'https://dogeonthemoon.com',
    },
  ],

  /** Working principles shown on the homepage and the /about page. */
  principles: [
    {
      title: 'Counts are copied, never invented.',
      body: 'If the source says 412, the screen says 412. Units get normalized, numbers do not get massaged.',
    },
    {
      title: 'Self-hosted by default.',
      body: 'The cloud is an option you switch on, not the place your data has to live.',
    },
    {
      title: 'Say what it isn’t.',
      body: 'A tool that is honest about its limits gets trusted with everything else.',
    },
  ],

  /**
   * Extra project named on /about. The GitHub repository is linked; no tender counts
   * are recorded here.
   */
  aboutProjects: [
    {
      name: 'AppaltiWatch',
      line: 'A civic side project that reads open ANAC data on Italian public tenders and puts them on a review list for citizens. The source repository is currently private.',
    },
  ],

  about: {
    path: '/about',
    dateModified: '2027-01-01',
    title: 'Davide Bert — Software Engineer | Full-Stack & Cloud-Native',
    metaDescription:
      'I am a senior full-stack software engineer in Trento, Italy. I build cloud-native web platforms with React, .NET, Django, PostgreSQL, and Kubernetes.',
    h1: 'Davide Bert — Software Engineer',
    subtitle: 'Senior Full-Stack Software Engineer — Cloud-Native Platforms · Trento, Italy',
    portraitAlt: 'Davide Bert, Senior Full-Stack Software Engineer in Trento, Italy',
    disambiguatingDescription:
      'Italian full-stack software engineer in Trento specializing in cloud-native platforms, .NET, React, Python/Django, PostgreSQL, and Kubernetes on Google Cloud (not the 19th-century photographer).',
  },

  /**
   * Pre-rendered inner pages. `ogImage` is made from scripts/og-card.html. Titles, descriptions, H1s and JSON-LD are generated from here
   * (see scripts/render.js). Body copy lives in src/pages/.
   */
  pages: {
    writing: {
      id: 'writing',
      html: 'writing.html',
      path: '/writing',
      distDir: 'writing',
      title: 'Writing — Davide Bert',
      metaDescription:
        'Architecture notes on moving a .NET configurator from IIS to Kubernetes, on a 22-plant smart-factory platform, and on the decisions behind BRT Orchestrator.',
      h1: 'Writing',
      schema: 'CollectionPage',
      datePublished: '2026-12-23',
      dateModified: '2027-01-01',
    },
    projects: {
      id: 'projects',
      html: 'projects.html',
      path: '/projects',
      distDir: 'projects',
      title: 'Projects — Davide Bert',
      metaDescription:
        'Open-source projects by Davide Bert: MinerSentinel, a monitor for home Bitcoin miners, and BRT Orchestrator, a control plane for AI coding agents.',
      h1: 'Projects',
      schema: 'CollectionPage',
      datePublished: '2026-12-23',
      dateModified: '2027-01-01',
    },
    iis: {
      id: 'iis',
      ogImage: '/og-iis.png',
      html: 'iis.html',
      path: '/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
      distDir: 'writing/iis-dotnet-to-kubernetes-gcp-pulumi',
      title: 'Migrating Windows IIS & .NET to Kubernetes on GCP with Pulumi',
      metaDescription:
        'How I refactored a Windows IIS/.NET configurator into .NET + React 19 on Google Cloud Kubernetes with Pulumi, cutting project open times from 4s to 0.9s.',
      h1: 'Moving a Windows IIS / .NET Platform to Kubernetes on GCP with Pulumi',
      schema: 'TechArticle',
      datePublished: '2026-12-23',
      dateModified: '2026-12-26',
    },
    iiot: {
      id: 'iiot',
      ogImage: '/og-iiot.png',
      html: 'iiot.html',
      path: '/writing/smart-factory-iiot-django-postgresql',
      distDir: 'writing/smart-factory-iiot-django-postgresql',
      title: 'Smart Factory IIoT Architecture: 22 Plants on Django & PostgreSQL',
      metaDescription:
        'How a 22-plant, 400+ line smart-factory platform ran on Django REST Framework, Vue.js, and PostgreSQL, first as specialist work and then as team-lead work.',
      h1: 'A 22-Plant Smart-Factory Platform with Django, Vue.js, and PostgreSQL',
      schema: 'TechArticle',
      datePublished: '2026-12-23',
      dateModified: '2026-12-26',
    },
    brt: {
      id: 'brt',
      ogImage: '/og-brt.png',
      html: 'brt-orchestrator.html',
      path: '/projects/brt-orchestrator',
      distDir: 'projects/brt-orchestrator',
      title: 'BRT Orchestrator: Engineering Case Study — Davide Bert',
      metaDescription:
        'Four engineering decisions behind BRT Orchestrator, a self-hosted web app where tests check the work of an AI agent and a person decides. Public beta.',
      h1: 'BRT Orchestrator: who decides that an AI agent is done?',
      schema: 'TechArticle',
      software: {
        name: 'BRT Orchestrator',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Linux',
        license: 'https://www.apache.org/licenses/LICENSE-2.0',
        url: 'https://dcbert.github.io/brt-orchestrator/',
        sameAs: 'https://github.com/dcbert/brt-orchestrator',
      },
      datePublished: '2027-01-01',
      dateModified: '2027-01-01',
    },
    minersentinel: {
      id: 'minersentinel',
      ogImage: '/og-minersentinel.png',
      html: 'minersentinel.html',
      path: '/projects/minersentinel',
      distDir: 'projects/minersentinel',
      title: 'MinerSentinel: Self-Hosted Bitaxe & Avalon Monitor for Umbrel',
      metaDescription:
        'Monitor Bitaxe, Avalon, NMAxe, and NerdNOS miners in one self-hosted Umbrel or Docker dashboard with alerts, controls, and solo odds. MIT licensed.',
      h1: 'MinerSentinel: Self-Hosted Monitoring for Mixed Home Bitcoin ASIC Fleets',
      schema: 'SoftwareApplication',
      software: {
        name: 'MinerSentinel',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Docker, Umbrel',
        license: 'https://opensource.org/licenses/MIT',
        codeRepository: 'https://github.com/dcbert/miner-sentinel',
        downloadUrl: 'https://apps.umbrel.com/app/miner-sentinel',
      },
      datePublished: '2026-12-23',
      dateModified: '2027-01-01',
    },
  },
}

/** Helpers shared by the React app and the Node build plugin. */
export const roleLine = (e) => `${e.company}, ${e.industry} · Italy · ${e.place}`

export const locationLine = () => profile.site.location

export const cvUrl = () => (profile.cv.enabled ? profile.cv.path : null)

const GOATCOUNTER_CODE = /^[a-z0-9][a-z0-9-]{0,62}$/

/** Returns a validated GoatCounter code, or '' when unset/invalid. */
export function goatcounterCode(envValue = '') {
  const code = (profile.analytics.goatcounterCode || envValue || '').trim().toLowerCase()
  return GOATCOUNTER_CODE.test(code) ? code : ''
}
