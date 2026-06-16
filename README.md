# FIFA 2026 World Cup — Google Calendar

A Google Calendar focused on teams with high search interest in Taiwan during the 2026 FIFA World Cup: South Korea, Japan, France, Argentina, Portugal, and England. Also includes knockout stage placeholder events from the Round of 32 through the Final.

---

## Option A: Subscribe to the Public Calendar (Recommended)

No setup required. Click the link and the calendar appears in your Google Calendar.

**[Add to Google Calendar](https://calendar.google.com/calendar/r?cid=8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b@group.calendar.google.com)**

**View in browser:**
https://calendar.google.com/calendar/embed?src=8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b%40group.calendar.google.com&ctz=Asia%2FTaipei

**Add to Apple Calendar / other apps (iCal URL):**
```
https://calendar.google.com/calendar/ical/8a3f1fc864206f9c1b3e1ab359b4f103fe5c35f458c16ecbd4e5e73c5acd9b7b%40group.calendar.google.com/public/basic.ics
```

> Knockout stage matchups show as placeholders until group stage results are confirmed. The calendar will be updated as results come in.

---

## Option B: Deploy to Your Own Calendar

Use this if you want to import the matches into a calendar you own and manage yourself.

### Requirements

- A Google account
- A Google Calendar you own (with its Calendar ID)
- Access to [Google Apps Script](https://script.google.com)

### Steps

1. Open [Google Apps Script](https://script.google.com) and create a new project.
2. Paste the full contents of `add_fifa_matches_to_calendar.gs`.
3. At the top of the file, replace `YOUR_CALENDAR_ID_HERE` with your Google Calendar ID.
   - To find your Calendar ID: open [Google Calendar](https://calendar.google.com) → select the calendar → Settings → scroll to "Integrate calendar" → copy the Calendar ID (looks like `xxx@group.calendar.google.com`).
4. Run the functions in this order:
   - `addFIFAMatches()` — adds 18 group stage matches
   - `addKnockoutPlaceholders()` — adds 26 knockout stage placeholder events
   - `addOpeningMatch()` — adds the opening match (Mexico vs. South Africa)
5. Confirm the events appear in your calendar, then delete or disable the script to prevent duplicate entries.

### Configuration

| Item | Where | What to change |
|---|---|---|
| `CALENDAR_ID` | Top of file, line 16 | Replace with your Google Calendar ID |

### Functions

| Function | What it does |
|---|---|
| `addFIFAMatches()` | Adds 18 group stage matches for 6 teams |
| `addKnockoutPlaceholders()` | Adds 26 knockout stage placeholder events (Round of 32 through Final) |
| `addOpeningMatch()` | Adds the opening match separately |
| `resetFIFAMatches()` | Deletes old events (pre-emoji version) and re-adds group stage matches |
| `deleteOldFIFAMatches()` | Deletes old events without emoji from the calendar |

---

## What's Included

**Group stage — 18 matches across 6 teams:**

| Team | Group | Google Trends interest in Taiwan |
|---|---|---|
| South Korea | A | Son Heung-min, strong Asian following |
| Japan | F | Nearby, consistently high interest |
| France | I | Mbappé, title contender |
| Argentina | J | Messi, highest search volume in Taiwan |
| Portugal | K | Ronaldo |
| England | L | Premier League fan base |

**Knockout stage — 26 placeholder events:** Round of 32 (16), Round of 16 (8), Quarterfinals (4), Semifinals (2), Third-place match (1), Final (1)

---

## Limitations

- Does not cover all 48 group stage matches — only the 6 teams listed above.
- Knockout stage titles are placeholders (e.g., "⚽ 32強 第1場") until group stage ends.
- The script does not auto-update. Run `resetFIFAMatches()` manually if you need to reflect schedule changes.

---

## License

MIT License — see [LICENSE](LICENSE).
