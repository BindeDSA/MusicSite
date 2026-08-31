# Subroutines Ecosystem Guide: Barry The Binary Platform

A comprehensive overview of all automated and on-demand maintenance, diagnostic, and enhancement subroutines for the project.

---

## 1. Subroutine Overview & Directory Map

Located in `scripts/subroutines/`:

```
scripts/subroutines/
├── subroutine_upgrade.js         # Syncs new music from local folders to assets/audio/
├── subroutine_debug.js           # Deep diagnostic scanner for audio, images, and DOM
├── subroutine_monitor.js         # End-to-end health cycle runner
└── subroutine_suggest_idea.js    # Evaluates and prioritizes website expansion ideas
```

---

## 2. Subroutine Catalog & Usage

### A. Subroutine: Suggest Best Idea (`subroutine_suggest_idea.js`)
- **Purpose**: Evaluates all modular enhancement documents in `ideas/` based on artistic impact, lyrical technicality alignment (entendres, cadence switches, rhyme schemes), and technical feasibility.
- **Run Command**: `node scripts/subroutines/subroutine_suggest_idea.js`
- **Output**: Scored ranking and top actionable implementation recommendation.

### B. Subroutine: Upgrade & Catalog Sync (`subroutine_upgrade.js`)
- **Purpose**: Scans user directories for newly added `.m4a`, `.mp3`, or `.wav` recordings, imports them into `assets/audio/`, and ensures data model sync.
- **Run Command**: `node scripts/subroutines/subroutine_upgrade.js`

### C. Subroutine: Deep Debug & Diagnostics (`subroutine_debug.js`)
- **Purpose**: Audits audio file resolution, valid image paths, JavaScript syntax, and browser accessibility hooks.
- **Run Command**: `node scripts/subroutines/subroutine_debug.js`

### D. Subroutine: Real-Time Site Monitor (`subroutine_monitor.js`)
- **Purpose**: Executes the upgrade and debug cycles sequentially and logs a timestamped health status report.
- **Run Command**: `node scripts/subroutines/subroutine_monitor.js`
