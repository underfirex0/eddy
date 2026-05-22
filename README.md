# EDICOM PILOT — Transformation Command Center

AI-powered transformation operating system for Edicom & Télécontact group.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS + CSS custom properties (design tokens)
- **Fonts**: Syne + DM Sans + DM Mono (Google Fonts via link)
- **Deployment**: Vercel

## Pages

| Route | Description |
|-------|-------------|
| `/dashboard` | Executive Dashboard — KPIs, alerts, AI signals |
| `/impact` | Business Impact — Revenue, ROI, efficiency metrics |
| `/roadmap` | Transformation Roadmap — 4 phases, milestones |
| `/systems` | Systems Registry — 7 operational systems |
| `/systems/[id]` | System Detail — Full operational view per system |
| `/map` | Connection Map — SVG node graph with data flows |
| `/dataflow` | Data Flow — Canvas particle animation |
| `/ai-intelligence` | AI Intelligence — Cross-system correlations |
| `/monitoring` | Ops Monitoring — Blockers, dependencies, team |
| `/data` | Data Intelligence — Enrichment pipeline, zones |
| `/team` | Team & Ownership — Members, accountability matrix |
| `/reports` | Weekly Reports — Auto-generated executive summaries |

## Deploy to Vercel

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit: EDICOM PILOT v1"
git remote add origin https://github.com/YOUR_USERNAME/edicom-pilot.git
git push -u origin main

# 2. Go to vercel.com → New Project → Import from GitHub
# 3. Framework: Next.js (auto-detected)
# 4. No environment variables needed
# 5. Deploy!
```

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Features

- ✅ Full dark/light mode with smooth transitions
- ✅ 7 complete system detail pages
- ✅ Interactive SVG connection map
- ✅ Canvas particle data flow animation  
- ✅ Live activity feed (auto-updates every 7s)
- ✅ AI Copilot panel with contextual responses
- ✅ Executive weekly reports with export
- ✅ Team ownership matrix
- ✅ Geographic data coverage
- ✅ Fully typed TypeScript throughout
