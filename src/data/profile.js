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
    portrait: '/me.jpg',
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
      name: 'RaccBuddy',
      question: 'Can an AI remember people without the cloud?',
      line: 'A local companion with long-term memory and proactive nudges, on Telegram and WhatsApp.',
      tags: 'LangGraph · pgvector · Ollama',
      href: 'https://github.com/raccbuddy-labs/raccbuddy',
    },
    {
      name: 'Soryn',
      question: 'What is the GPU actually waiting on?',
      line: 'A terminal UI that reads NVML and tells you whether to tune the software or buy hardware.',
      tags: 'Python · NVML · VRAM · PCIe',
      href: 'https://github.com/dcbert/soryn',
    },
    {
      name: 'HyprGrok',
      question: 'Can an AI see my focused window without me pasting it in?',
      line: 'A glass panel for Hyprland that hands your focused window to Grok Build.',
      tags: 'Python · QML · Hyprland',
      href: 'https://github.com/dcbert/hyprgrok',
    },
    {
      name: 'NebulaProxy',
      question: 'How do I reach my homelab from anywhere without opening it to everyone?',
      line: 'One dashboard for self-hosted apps, reachable only through the VPN.',
      tags: 'FastAPI · React · Docker · Tailscale',
      href: 'https://github.com/dcbert/NebulaProxy',
    },
  ],

  /** Shown as a one-line footer mention. */
  offTheClock: [
    {
      name: 'Doge Astronaut',
      blurb: 'digital artwork delivered to the Moon',
      href: 'https://dogeonthemoon.com',
    },
  ],

  /** Still has its own section in P0; moves into offTheClock in the next PR. */
  fly: {
    name: 'Il Plebiscito della Mosca',
    subtitle: 'The Fly’s Plebiscite',
    blurb:
      'Eight fruit flies vote on real Italian parliamentary motions, using a 2,781-neuron cut of a public connectome. The fly never reads the bill.',
    liveUrl: 'https://dcbert.github.io/plebiscito-della-mosca/',
    repoUrl: 'https://github.com/dcbert/plebiscito-della-mosca',
    repoLabel: 'dcbert/plebiscito-della-mosca',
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
