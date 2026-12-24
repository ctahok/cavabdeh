# cavabdeh — AI frontline for UK phone lines

Single-page marketing site for **cavabdeh**, an autonomous front office / AI telephony
platform for UK businesses. Reconstructed as a Next.js 15 (App Router) application with
Tailwind CSS 3.4.

## Stack

- Next.js 15.5 (App Router, React 19)
- TypeScript (strict)
- Tailwind CSS 3.4

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## What's on the page

| Section | Anchor | Interactivity |
| --- | --- | --- |
| Status bar + admin entry | — | Opens the Admin Infrastructure Panel |
| Hero + proof stats | — | Static |
| Live call simulator | `#simulator` | Four switchable call transcripts |
| Unified comms (voice / WhatsApp / SMS) | `#channels` | Static |
| Industry workflows | `#industries` | Static |
| Business impact calculator | `#calculator` | Range slider drives missed-call + revenue math |
| Pricing | `#pricing` | Static plan cards |
| FAQ | `#faq` | Static Q&A |
| Footer | — | Admin entry, section links |

### Calculator model

```
missed calls / day = round(0.33 * callsPerDay)
monthly revenue    = round(0.33 * callsPerDay * 1800)
```

`1800` is the bundled average job value (£150) × conversion rate (40%) × 30 days.

### Admin Infrastructure Panel

Opened from the top bar, header ("Model Chooser"), simulator footer ("Configure prompt &
voice rules"), or site footer. Lets you edit the routing configuration:

1. Real-time voice turn-taking engine (provider + model)
2. Complex triage & escalation brain (provider + model)
3. Post-call CRM & summary processor (provider + model)
4. Telephony audio & latency tuners (TTS voice, STT engine, silence threshold)
5. Automatic multi-provider failover toggle

Saving flashes a confirmation banner, then closes the modal (1.2 s). The active voice
provider/model is reflected in the top status bar and the simulator header.

Configuration is client-side state only — this is a marketing site, no backend is wired.

## Project layout

```
app/
  layout.tsx           root layout + metadata
  page.tsx             renders <CavabdehApp />
  globals.css          Tailwind directives + dark base styles / scrollbar
components/
  CavabdehApp.tsx      owns admin modal, scenario, and model config state
  TopBar.tsx           status bar
  SiteHeader.tsx       sticky nav
  Hero.tsx             headline + stats
  SimulatorSection.tsx call transcript switcher
  ChannelsSection.tsx  voice / WhatsApp / SMS cards
  IndustriesSection.tsx industry grid
  RoiCalculator.tsx    missed-call revenue calculator
  PricingSection.tsx   Start / Growth / Scale plans
  FaqSection.tsx       FAQ list
  SiteFooter.tsx       footer
  AdminModal.tsx       AI provider & model chooser panel
lib/
  content.ts           stats, industries, pricing, FAQ copy
  scenarios.ts         call transcript scripts
  models.ts            providers, model catalogs, defaults
```

## Deploy

The repository is linked to Vercel (`cavabdeh` project) and pushes to `main` build with
the default Next.js preset — no environment variables required.

- Repository: <https://github.com/ctahok/cavabdeh>
- Production: <https://cavabdeh-c5ykfwd25-ijs-projects-3352ddef.vercel.app>

## Fidelity notes

This is a reconstruction of the deployed page from its served HTML/JS. The rendered DOM
matches the original element-for-element (338 elements, same classes and copy), and the
full-page screenshot is pixel-identical apart from the animated status dots. Interaction
state (scenario tabs, calculator math, admin modal save flow) mirrors the original.
