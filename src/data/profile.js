/**
 * Single source of truth for davidebert.it.
 *
 * The React sections, the JSON-LD, the <title>/meta tags, the <noscript> block and llms.txt
 * are all built from this file (see scripts/profile-plugin.js). Facts here must match the
 * public CV (public/Davide_Bert_CV_public.pdf). Update the PDF and this file in the same PR.
 *
 * Keep this file free of browser/Vite-only imports: vite.config.js imports it in Node.
 */

export const profile = {
  site: {
    url: 'https://www.davidebert.it',
    name: 'Davide Bert',
    headline: 'Senior Full-Stack Software Engineer — Cloud-Native Platforms',
    motto: 'I learn how things work by building them.',
    // First paragraph under the headline. Also the meta description base for the og/twitter text.
    summary:
      'I build and run web platforms end to end: C#/.NET and React front ends, Python/Django back ends, PostgreSQL, and Kubernetes on Google Cloud. At ewo I moved a product configurator from Windows VMs/IIS to Kubernetes; before that I led a 4-person team on Röchling Automotive’s IIoT platform across 22 plants.',
    metaDescription:
      'Senior full-stack engineer in Italy (CET): C#/.NET, React, Python/Django, Kubernetes on Google Cloud. Former team lead on an IIoT platform across 22 plants. Open to remote roles with EU / US companies and US relocation.',
    socialDescription:
      'Senior full-stack engineer: C#/.NET, React, Python/Django, Kubernetes on Google Cloud. Former team lead on an IIoT platform across 22 plants.',
    keywords:
      'Davide Bert, Senior Full-Stack Software Engineer, .NET, React, Kubernetes, Django, PostgreSQL',
    location: 'Trento, Italy (CET)',
    availability: ['Open to remote roles (EU/US overlap)', 'Open to US relocation'],
    experienceSince: 2018,
    languages: ['it', 'en'],
    contactLine: 'Open to senior full-stack roles: remote (EU/US overlap) or US relocation.',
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
      place: 'Cortaccia (BZ)',
      bullets: [
        'Refactored the product configurator into .NET + React 19 (opening a project: 4 s → 0.9 s); as primary engineer moved it from Windows VMs/IIS to Kubernetes on Google Cloud.',
        'Cut a production endpoint’s median from 685 to 92 ms (20-path A/B, identical results) and an index query from 1,100 to 44 ms.',
        'Designed a product-code model and a relational catalog (113 tables), validated by 279 golden-walk tests, 0 differences; raised test coverage 61% → 84%.',
      ],
    },
    {
      when: 'Aug 2020 — Sep 2025',
      title: 'Team Leader, Smart Factory Applications',
      company: 'Röchling Automotive',
      place: 'Laives (BZ)',
      bullets: [
        'Built and ran the central smart-factory (IIoT) platform for 22 plants / 400+ lines: production by shift, maintenance, KPIs, Andon.',
        'Django / PostgreSQL / Vue.js on a ~300 GB database growing ~10 GB/month.',
        'Led a 4-person team (technical decisions, sprint planning, hiring); then took over infrastructure (DBA, Linux servers).',
      ],
    },
    {
      when: 'Feb 2018 — Jul 2020',
      title: 'Software Developer (intern, then Junior .NET developer)',
      company: 'FERCAM',
      place: 'Bolzano',
      bullets: [],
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
    ],
    badge: 'Published on the Umbrel App Store',
    repo: 'https://github.com/dcbert/miner-sentinel',
    repoLabel: 'dcbert/miner-sentinel',
    umbrel: 'https://apps.umbrel.com/app/miner-sentinel',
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
      ref: '5 merged PRs',
      line: 'MinerSentinel app submission and version updates (2026)',
      href: 'https://github.com/getumbrel/umbrel-apps/tree/master/miner-sentinel',
    },
    {
      repo: 'xai-org/xai-sdk-python',
      ref: '#101',
      line: 'Docs fix: the default API request timeout is 27 min, not 15 (2026)',
      href: 'https://github.com/xai-org/xai-sdk-python/pull/101',
    },
  ],

  /** Three short write-ups. Facts come from the public CV only. */
  caseStudies: [
    {
      id: 'ewo',
      title: 'Product configurator modernization',
      context: 'ewo · Senior Software Developer · Oct 2025 — now',
      problem:
        'The configurator started as a prototype built by non-developers and ran on Windows VMs/IIS.',
      approach:
        'Refactored it into .NET + React 19 and moved it to Kubernetes on Google Cloud, with the infrastructure written as code (Pulumi). Designed a product-code model across configurator, database, ERP export and PDFs, and a relational catalog. Validated with golden-walk regression tests.',
      result:
        'Opening a project: 4 s → 0.9 s. A production endpoint’s median: 685 → 92 ms (20-path A/B, identical results). An index query: 1,100 → 44 ms. 279 golden-walk tests, 0 differences. Test coverage 61% → 84%.',
      stack: [
        'C#',
        '.NET',
        'React 19',
        'MySQL',
        'Kubernetes',
        'Google Cloud',
        'Pulumi',
        'GitLab CI',
      ],
      links: [
        {
          label: 'Read the architecture case study',
          href: '/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
        },
      ],
    },
    {
      id: 'roechling',
      title: 'Central smart-factory (IIoT) platform',
      context: 'Röchling Automotive · Team Leader · Aug 2020 — Sep 2025',
      problem:
        'Production by shift, maintenance, KPIs from line to world level and Andon, across many plants, on one platform.',
      approach:
        'Built and ran the central platform in Django, PostgreSQL and Vue.js. Led a 4-person team (technical decisions, sprint planning, hiring), then took over infrastructure: DBA and Linux servers.',
      result:
        '22 plants and 400+ production lines on one system, on a ~300 GB database growing ~10 GB/month from machine-to-machine data.',
      stack: ['Django', 'PostgreSQL', 'Vue.js', 'Linux'],
      links: [
        {
          label: 'Read the architecture case study',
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
      result: 'Published on the Umbrel App Store. 4,700+ Docker Hub pulls per service image.',
      stack: ['Django', 'React', 'PostgreSQL', 'Docker'],
      links: [
        { label: 'MinerSentinel project page', href: '/projects/minersentinel' },
        { label: 'dcbert/miner-sentinel', href: 'https://github.com/dcbert/miner-sentinel' },
        { label: 'Umbrel App Store', href: 'https://apps.umbrel.com/app/miner-sentinel' },
      ],
    },
  ],

  /** One-line footer mention. */
  offTheClock: [
    {
      name: 'Il Plebiscito della Mosca',
      blurb: 'satire: fruit flies vote on Italian parliamentary motions',
      href: 'https://dcbert.github.io/plebiscito-della-mosca/',
      repo: 'https://github.com/dcbert/plebiscito-della-mosca',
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
   * Extra project named on /about. No public repo URL is listed on the site, and no
   * tender counts are recorded here, so the about page names the project without a link
   * or invented metrics.
   */
  aboutProjects: [
    {
      name: 'AppaltiWatch',
      line: 'A civic side project that reads open ANAC data on Italian public tenders and puts them on a review list for citizens.',
    },
  ],

  about: {
    path: '/about',
    title: 'Davide Bert — Software Engineer | Full-Stack & Cloud-Native',
    metaDescription:
      'Davide Bert is a senior full-stack software engineer in Trento, Italy building cloud-native web platforms with React, .NET, Django, PostgreSQL, and Kubernetes.',
    h1: 'Davide Bert — Software Engineer',
    subtitle: 'Senior Full-Stack Software Engineer — Cloud-Native Platforms · Trento, Italy',
    portraitAlt: 'Davide Bert, Senior Full-Stack Software Engineer in Trento, Italy',
    disambiguatingDescription:
      'Italian full-stack software engineer in Trento specializing in cloud-native platforms, .NET, React, Python/Django, PostgreSQL, and Kubernetes on Google Cloud (not the 19th-century photographer).',
  },

  /**
   * Pre-rendered inner pages. Titles, descriptions, H1s and JSON-LD are generated from here
   * (see scripts/render.js). Body copy lives in src/pages/.
   */
  pages: {
    iis: {
      id: 'iis',
      html: 'iis.html',
      path: '/writing/iis-dotnet-to-kubernetes-gcp-pulumi',
      distDir: 'writing/iis-dotnet-to-kubernetes-gcp-pulumi',
      title: 'Migrating Windows IIS & .NET to Kubernetes on GCP with Pulumi',
      metaDescription:
        'How I refactored a legacy Windows IIS/.NET configurator into .NET + React 19 on Google Cloud Kubernetes with Pulumi—cutting open times from 4s to 0.9s.',
      h1: 'Moving a Legacy Windows IIS / .NET Platform to Kubernetes on GCP with Pulumi',
      schema: 'TechArticle',
      datePublished: '2026-12-23',
    },
    iiot: {
      id: 'iiot',
      html: 'iiot.html',
      path: '/writing/smart-factory-iiot-django-postgresql',
      distDir: 'writing/smart-factory-iiot-django-postgresql',
      title: 'Smart Factory IIoT Architecture: 22 Plants on Django & PostgreSQL',
      metaDescription:
        'Reference architecture for a 22-plant, 400+ line smart-factory IIoT platform built with Django REST Framework, Vue.js, and a ~300 GB PostgreSQL database.',
      h1: 'Architecting a 22-Plant Smart-Factory IIoT Platform with Django, Vue.js, and PostgreSQL',
      schema: 'TechArticle',
      datePublished: '2026-12-23',
    },
    minersentinel: {
      id: 'minersentinel',
      html: 'minersentinel.html',
      path: '/projects/minersentinel',
      distDir: 'projects/minersentinel',
      title: 'MinerSentinel: Self-Hosted Bitaxe & Avalon Monitor for Umbrel',
      metaDescription:
        'Monitor Bitaxe, Avalon, NMAxe, and NerdNOS miners in one self-hosted Umbrel or Docker dashboard with alerts, controls, and solo odds. MIT, no cloud.',
      h1: 'MinerSentinel: Self-Hosted Monitoring for Mixed Home Bitcoin ASIC Fleets',
      schema: 'SoftwareApplication',
      datePublished: '2026-12-23',
    },
  },
}

/** Helpers shared by the React app and the Node build plugin. */
export const roleLine = (e) => `${e.company} · ${e.place}`

export const availabilityLine = () =>
  [profile.site.location, ...profile.site.availability].join(' · ')

export const cvUrl = () => (profile.cv.enabled ? profile.cv.path : null)

const GOATCOUNTER_CODE = /^[a-z0-9][a-z0-9-]{0,62}$/

/** Returns a validated GoatCounter code, or '' when unset/invalid. */
export function goatcounterCode(envValue = '') {
  const code = (profile.analytics.goatcounterCode || envValue || '').trim().toLowerCase()
  return GOATCOUNTER_CODE.test(code) ? code : ''
}
