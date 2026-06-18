# AGENTS.md

This file provides context for AI assistants working in this repository.
`CLAUDE.md` and `GEMINI.md` are symlinks pointing here.

---

## What this project is

A Google Apps Script that populates Google Calendar with 2026 FIFA World Cup matches — group stage for 6 teams with high search interest in Taiwan (South Korea, Japan, France, Argentina, Portugal, England) plus knockout stage placeholder events.

---

## Repository structure

```
add_fifa_matches_to_calendar.gs    Main script — paste into Google Apps Script
README.md                          English guide
README.zh-TW.md                    Traditional Chinese guide
README.zh-CN.md                    Simplified Chinese guide
AGENTS.md                          This file (source of truth)
CLAUDE.md                          Symlink → AGENTS.md (Claude Code)
GEMINI.md                          Symlink → AGENTS.md (Antigravity IDE)
llms.txt                           LLM-friendly project summary
LICENSE                            MIT
```

---

## Key facts for AI assistants

- **No deployment system** — user pastes the .gs file into Google Apps Script manually; no clasp, no CI
- **One configuration item** — `CALENDAR_ID` constant at the top of the .gs file (line 16); user replaces `YOUR_CALENDAR_ID_HERE` with their own Calendar ID
- **No credentials in this repo** — the script runs under the user's own Google account in GAS; no API keys needed
- **Run order matters** — `addFIFAMatches()` first, then `addKnockoutPlaceholders()`, then `addOpeningMatch()`

---

## Functions in the .gs file

| Function | What it does |
|---|---|
| `addFIFAMatches()` | Adds 18 group stage matches for 6 teams |
| `addKnockoutPlaceholders()` | Adds 26 knockout stage placeholder events |
| `addOpeningMatch()` | Adds the opening match (Mexico vs. South Africa) |
| `resetFIFAMatches()` | Deletes old events and re-adds group stage matches |
| `deleteOldFIFAMatches()` | Deletes old events (no-emoji version) without re-adding |

---

## Common tasks for AI assistants

- **Update match schedule**: Edit the events array inside `addFIFAMatches()` — each entry has `title`, `start`, `end`, and `description`
- **Add a team**: Add its group stage matches to the array; follow the existing format
- **Fix duplicate events**: User should run `resetFIFAMatches()` to delete old events and re-add fresh ones
- **Update knockout placeholders**: Edit the array in `addKnockoutPlaceholders()` once group stage results are known

---

## Security notes

- Do not add any API keys or credentials to the .gs file
- The `CALENDAR_ID` value the user inserts is their own Google Calendar ID — not a secret, but treat it as personal data and do not log or expose it
