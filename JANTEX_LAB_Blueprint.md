# JAN TEX LAB — App Blueprint (complete specification)
Version of the reference build: 1.7.1 · Owner/creator shown in the app: Kamran Zahoor · Updated 6 December 2026

<div dir="rtl">

**استعمال کا طریقہ (کام جاری رکھنے کے لیے):** نئی چیٹ کھولیں۔ پہلے `index.html` (آخری ورژن) فائل کی صورت میں اٹیچ کریں، پھر اس پوری فائل کا متن پیسٹ کریں۔ اس طرح نئی چیٹ ایپ دوبارہ نہیں بنائے گی، صرف چھوٹی تبدیلیاں کرے گی، اور آپ کی حد جلدی پوری نہیں ہو گی۔

**اگر ایپ ہی ختم ہو گئی ہو:** صرف یہ فائل پیسٹ کریں۔ نیچے ایک لائن لکھیں: "اس بلیو پرنٹ کے مطابق پوری ایپ بناؤ، پہلے سوالات پوچھو اگر کوئی بات واضح نہ ہو، پھر ایک ہی index.html بناؤ، اسے ٹیسٹ کرو، اور بتاؤ کیا ٹیسٹ ہوا۔"
نیچے یہ لکھیں: "یہ موجودہ ایپ ہے، اس بلیو پرنٹ سے مقابلہ کرو، جو کمی ہو وہ ٹھیک کرو، پرانا ڈیٹا اور کام نہ توڑو۔"

</div>

---
## HANDOFF — READ THIS FIRST (how to continue in a new chat without wasting the owner's usage limit)
**Two ways this file is used**
- **A. Continue (preferred, cheap):** the owner attaches the latest `index.html` (version in the title above) as a FILE and pastes this document. Do NOT rebuild the app. Make small, exact patches to the attached file.
- **B. Rebuild:** only if no `index.html` exists. Build from this spec in one pass, then test.

**Efficiency rules for the AI (the owner's usage limit is real)**
1. Never print or paste the whole `index.html` (it is ~200 KB). Find code with `grep -o`, `sed -n 'a,bp'` or Python `s.index(...)`; read only the small part you need.
2. Change code with exact string replacements in a Python script that **asserts the anchor occurs exactly once** (`assert s.count(a)==1`), then writes the file. Keep each patch small. Do not regenerate files.
3. After every change: extract the `<script>` body and run `node --check`; bump `const VERSION="x.y.z"` and append one line to the `CHANGELOG` array; update the embedded Urdu guide (`const GUIDE_HTML=` is a JSON string of the guide body, rebuilt from the guide text) when behaviour changes.
4. Test in headless Chromium at 390×844 over `http://localhost` (start `python3 -m http.server`; IndexedDB needs http; in the same shell command that uses a server, never run `pkill -f "http.server"` — it kills the shell). Mock `window.claude` (`use("sample")`, `use("downloads")`) for the Claude-hosted mode; for installed-app mode do not define `claude` and route `generativelanguage.googleapis.com`. Run the checklist in §12 for the area you touched plus a quick regression.
5. Deliver: update `/mnt/user-data/outputs/lab/index.html`, publish it to the artifact (same `url` so the link stays), copy it to `/mnt/user-data/outputs/github/index.html`, and present only the changed files. The owner updates the GitHub app by uploading only `index.html`.
6. Keep replies short, in Urdu script: summary of the owner's message → what you did → what you tested → what you could not verify → ≤1 question.

**State of the project (reference build 1.7.1)**
Version history: 0.1 register photo scan · 0.2 English UI + Lab Report form · 0.3 splash, search, status, share · 0.4 tick workflow, date styling · 0.5 job card scan, backup, PWA · 0.6 job card = 5 fields, update bar · 0.7 Today Reports, Singeing/Dyeing, auto Accounts · 0.8 samples, photo preview, PVB fix · 0.9 attendance/salary/PIN, details, CSV/share, saved photos · 1.0 indigo/gold design, delete confirm, back button · 1.1 layout copied from the owner's reference screenshot · 1.2 Gemini free key, chips 1–12, Yesterday, 8 s splash · 1.3 new home, received colors + report date fields, in-app Urdu guide · 1.4 auto Accounts for any old report, lot info order, Edit/Share/Delete, bigger text · 1.5 daily backup, per-date colours, key help · 1.6 date rules, duplicate removal, app lock, privacy · 1.6.1 old-data duplicate cleanup · 1.7.0 keyboards + date pickers, edit keeps lot open, Google retries/real errors, home sections, Accounts/All Lots lists, automatic lab reports, central sync backend, paste text, Pieces Received · **1.7.1 a date written next to the received colors = the report was made: lab report created for each such date (default results), lot ticked Report made, anything 2+ days old goes to Accounts (also for already saved data; `noBackfill` respects a manual untick).**

Code map of `index.html` (search for these names): `Settings`, `mk()` stores (`Lots, Reports, JobCards, Today, Dept, Staff, Att, Hol, Adj, Pcs`), `SyncC`+`mergeStates`, claude shim (`if(STANDALONE){…}` with `gem`, `gcheck`, `cla`), `Scan`/`JC` (photo reading, `askClaude`, prompts), `fixText/fixRows/dedupeRows/lotKey`, `parseRegisterText/parseJobText`, `fIn` (typed inputs), `dateColor/dateHead/groupDates`, `lotInfo/lotTile/jcTile/repTile`, `sheet/askDo/guard/guardAI`, `go/back/HIST/FOCUS/renderHeader/render`, `views={…}` (dash, register, scan, reports, report, search, jobcards, jobscan, settings, today, dept, pcs, paste, att, more, lot, lotedit, jcpage, accounts, alllots, guide, cards, health), `autoAccounts/applyRecvDates/backfillFromRegister/syncReports/housekeeping`, `BK/snapshot/autoBackup/maybeRemind`, `monthCalc` (salary), `dailyText`, `TESTS/DEFAULT_RES`, `GUIDE_HTML`, `VERSION/CHANGELOG`.
Hosting reference: Claude artifact `https://claude.ai/artifact/UWysCLBwSLh68iy3crafiH` (update it by publishing with this url); GitHub Pages repo `jantex-lab` (files in §11).

**Open items / things only the owner can verify**
- The owner has not yet confirmed on the real phone: handwriting accuracy of the register/job-card reading, Gemini free-tier availability in the owner's country, and the Cloudflare backend setup (tested only with a local simulated Worker).
- Question still open: the 7th test row "Color Fastness" was added so the 7 requested default results exist; the printed form has 6 tests, test 1 is printed as "Light Fastness to Perspiration" — confirm the names.
- Not built: Master Cards, per-shade received tracking, two-halves scanning of a page, photo-quality warning, PDF management report.
- If the owner reports a bug, reproduce it with a small headless test first, fix with a minimal patch, add the case to the regression list.

**Owner's working style (follow it)**
Writes Urdu/Hindi/Roman Urdu, often by dictation; wants things done, not only discussed; wants proactive advice; dislikes repeated uploads and limits being wasted; wants every list to show full details (not only counts), bold/large text, capital-letter keyboards, per-date colours, Edit/Share/Delete on every card, CSV + Share everywhere, and never any data loss. An AI cannot remember between chats — everything important must live in the app, the Urdu guide and this file.

**Starter message the owner can send together with this file**
"Continue the JAN TEX LAB project. The attached index.html is the current app and this file is the blueprint and handoff. Do not rebuild it. First summarise in Urdu what you understood (5 lines), then tell me what you will change, then make small safe patches, test them, and give me the updated index.html."

---
## 0. INSTRUCTIONS TO THE AI THAT READS THIS
You are building (or repairing) a mobile-first textile-lab application for a real lab. The owner is not a programmer, writes in Urdu/Hindi/Roman Urdu and expects:
1. **Do the work, do not only ask.** Ask at most a few short questions, only when something truly blocks you. Give your own professional advice and add improvements that clearly help (say what you added).
2. **Summarise** the owner's message in 3–5 lines first, then build. Tell the owner what changed and what you could NOT verify. Never claim something works unless you tested it.
3. **Never lose data.** Preserve saved data on every update. Every destructive action needs an in-app confirm dialog (browser `confirm()`/`alert()` are blocked in some hosts and silently fail).
4. **Chat replies to the owner must be in Urdu script** (not Hindi/Devanagari). The **app UI is English**. Keep Urdu text away from English words inside the same sentence (bidi mixing breaks readability): put English terms on their own line or inside `<bdi dir="ltr">`.
5. Keep the app simple, fast and mobile-friendly. Test on a 390×844 viewport.
6. Be honest about limits (API quotas, privacy, no background tasks, what a hosted page may not do).

## 1. What the app is
A single-file web app (`index.html`: HTML + CSS + vanilla JS, no framework, no build step) that replaces the paper registers of a textile testing lab:
- Register of **lots** (lot no., name, total colors, received colors with report-making dates, quality) with report status Register → Lab → Accounts.
- **Today / Yesterday Reports** (fast entry, auto lab reports), **Lab Reports** (form LAB Form-01), **Job Cards**, **Singeing & Dyeing pieces**, **Pieces Received** (Jet / Jigger / Finish), **Attendance, Staff, Salary**.
- **Photo scanning** of the handwritten register and job card with an AI, **paste-text import**, search, CSV/share/WhatsApp everywhere, daily auto backup, installable offline PWA, optional central backend for sync.

Hosting forms of the SAME file: (a) a Claude-hosted artifact page, (b) GitHub Pages as an installable PWA. Detect the host: `STANDALONE = typeof claude === "undefined"`. In (b) a small shim provides `claude.use("sample"|"downloads"|"gcheck")`.

## 2. Hard platform facts (learned the hard way — respect them)
- A Claude-hosted page **cannot call outside services** (CSP), has no `confirm()/alert()/prompt()/print()`, and its photo reading (`sample`) spends the **viewer's own Claude usage** (it can say "limit reached"). Its data (localStorage/IndexedDB) is separate from the GitHub app's data. Therefore it cannot sync with other platforms; data moves only by Backup → Restore (merge).
- The GitHub app and a Chrome tab on the same origin share storage on Android; iOS home-screen apps do not.
- A static PWA cannot run in the background: "daily backup" means "once per day when the app opens".
- Never put an API key in the code. Keys live in the phone's storage, or (better) in the user's own backend.
- Inside a `<script>` string, the text `</style>` or `</script>` can break replacements/parsing — avoid it or escape it.
- Hand-written register photos are hard. Give the owner fallbacks: retries, other models, paste-text, manual entry, review screen.

## 3. Data model (localStorage keys; every record has `id` and `updatedAt`)
Dates are strings `dd-mm-yy` (e.g. `14-10-26`) except attendance (`yyyy-mm-dd`) and receipt dates (`d/m`, e.g. `3/10`).
- `tlab.lots.v1` **Lot**: `{id, regDate, lotNo, lotName, totalColors, received:[{count,date:"d/m"}], quality, remarks, status:"pending"|"lab"|"accounts", statusLog:[{s,date,at,auto}], stageDates:{lab,accounts}, autoAcc, noAuto, noBackfill, photoId}`; `id=(regDate+"_"+lotNo)` with non `[A-Za-z0-9_-]` replaced by `-`. `lab` date = **report made on**; `accounts` date = **sent to Accounts on**.
- `tlab.reports.v1` **Lab report**: `{id=(date+"_"+lotNo), date, lotNo, item, quality, tests:{t1..t7:{res:"OK|WARN|FAIL|",remarks,x}}, approvedBy, auto, lockInfo}`.
- `tlab.jobcards.v1` **Job card** (only 5 things kept): `{id, regDate, lotNo, itemName, quality, colors, photoId}`.
- `tlab.today.v1` **Today entry**: `{id, date, dm:"d/m", lotId, lotNo, lotName, quality, pieces(=samples received), colorsAdded}`.
- `tlab.dept.v1` Singeing/Dyeing: `{id,date,dept:"Singeing"|"Dyeing",name,pieces}`.
- `tlab.pcs.v1` Pieces received: `{id,date,dept:"Jet"|"Jigger"|"Finish",pieces}`.
- `tlab.staff.v1` `{id,name,dept,salary,active}`; `tlab.att.v1` `{id:"sid@yyyy-mm-dd",sid,d,c}`; `tlab.hol.v1` `{id:d,d,name}`; `tlab.adj.v1` `{id:"sid@yyyy-mm",sid,ym,bonus,advance}`.
- `tlab.settings.v1` (never synced): autoDays(2), freeAbs(1), customSt[], autoBackup, lastBackup, lastBackupAt, dlRemind, lastDl, provider(gemini|backend|claude), gKey, gModel, apiKey, model, syncUrl, syncToken, autoSync, lastSync, syncError, pinHash, lockApp, fixes(text rules), readTier(quick|default|complex), lastSamples, lastPcsN, lastPcsDept, lastDept, lastPcs, dedupeV, dedupeMsg.
- `tlab.tomb.v1` tombstones `{storeName:{id:deletedAtMs}}` (store name = "lots","reports","jobcards","today","dept","staff","att","hol","adj","pcs").
- IndexedDB `tlab-photos` (store `p`: scanned photos as JPEG blobs, key = photoId) and `tlab-backups` (store `s`: JSON snapshots).
- Store wrapper `mk(key)`: `all()`, `raw(a)`, `write(a)` (stamps `updatedAt` on changed records and writes tombstones for removed ids, then triggers sync), `upsert(rows,idf)`, `remove(id)`.

## 4. Business rules (decided by the owner — do not change silently)
**Register scanning**
1. **Register date** = the date written in the **middle at the top** of the page, e.g. `Register Date 14-10-26 (WEDNESDAY)`. A date written mid-page (e.g. `15-10-26 (THURSDAY)`) starts a new section for all rows below it. Empty date → carry forward the previous row's date. Dates normalised to `dd-mm-yy`.
2. Row columns in order: Lot Number | Lot Name | Total Colors | Received Colors | Date | Report | Quality. **Received colors** = number(s) right after total. The **Date** next to it = **report making date** (never the register date).
3. Several names joined with `+` (e.g. lot `J-4481+32+33`, names `ACTIVESON + MONFAVIO + PALM ANGLE`): received `3+3+3` = one count per name, in order, all sharing ONE date. A single name with `4+4+1` = colors arrived on different dates → one item per date.
4. Quality text rules: `PUB` is always `PVB`; `40%PUB`/`40%` before letters means `40/1` → `40/1 PVB`. Owner can add more rules (Settings → Text corrections, `wrong = right` per line). Names, lot numbers and quality are stored in CAPITALS.
5. **Duplicates**: same lot no. + name + quality (letters/digits only, case-insensitive) = duplicate. Keep one (the one with more information); inside a scan batch drop the others; if it already exists with a different register date, skip it ("duplicates skipped"); same register date = update. On first open of a new version old data is de-duplicated once (safety snapshot first); Settings has "Find and remove duplicates" (also job cards by lot no.+item+quality; Today entries are re-linked to the kept lot).
6. After scanning the user always sees a review screen with: register-date box + "Apply to all rows" (date picker), editable fields per row, received-colors editor (count + report date picker), remove row, "Save to register". Photo can be opened large (zoom) with the extracted data below.
7. **A date written next to the received colors means the report was made.** On save (and for already saved data at app start, and after editing a lot) a lot with dated receipts and status pending becomes **Report made** (`lab`) with `stageDates.lab` = latest receipt date (year from the register date). A lab report is created for **every distinct receipt date** of the lot (id date+lotNo, default results of rule 11, `auto:true`); a lot with no date is untouched. A manual untick of Report made sets `noBackfill` so it is never re-ticked automatically. Untouched auto reports disappear if the receipt date/Today entry that justified them is removed; reports the owner saved (`auto:false`) are never removed.

**Report workflow (Register → Lab → Accounts)**
8. Lot page shows tick rows: Registered (always), Report made (+date), Sent to Accounts (+date). Ticking saves immediately; unticking goes back one step; ticking Accounts also ticks Report made.
9. **Auto Accounts rule** (runs through `housekeeping()` at app start, when the tab becomes visible, after a register save and after a lot edit): any lot in status `lab` whose report-making date is **2 or more days older than today** (setting `autoDays`, 0 = off) becomes `accounts`; accounts date = lab date + autoDays; log entry has `auto:true`. Runs on startup, on tab visible, and right after a register save. If the owner manually moves a lot back to `lab`, set `noAuto` so it is not moved again. Adding the lot to Today Reports again clears `noAuto`, sets status `lab` and `stageDates.lab` = that entry's date (new round).
10. **Today Reports**: tabs Today | Yesterday. Choose samples with chips **1–12** or enter any number; type a report name / lot no. and tap a suggestion (or tap one of the "waiting for report" chips) → entry saved immediately. Samples also add to the lot's received colors (`{count, date:"d/m" of the entry}`); +/- buttons adjust both. Removing the entry reverses the colors. Entries not in the register are allowed (name only).
11. **Automatic Lab Report** for every Today entry that has a lot: report id `(date+"_"+lotNo)`, `auto:true`, item = lot name, quality = lot quality, tests default: Pilling WARN, Rubbing(Crocking) WARN, Light Fastness WARN, Washing WARN, Color Fastness WARN, Perspiration OK, GSM OK (see DEFAULT_RES below). When the lot's name/quality changes, reports update unless `lockInfo` (the owner changed item/quality in the report). A report the owner saved manually gets `auto:false`. Removing the Today entry removes an untouched auto report. Existing reports are never deleted by syncing.
12. Lab report form (LAB Form-01): header Item, Quality, Date, LOT#; 7 tests each with OK/WARN/FAIL buttons + remarks; Pilling has "cycles", GSM has "GSM value"; legend `OK (5~3-4), WARN (3~2-3), FAIL (2~1)`; Approved by; export a printable HTML file; share text (item, quality, date first).

**Staff / salary** (salary data is PIN-protected)
13. Day rate = monthly salary ÷ **30**. **One free absence per month** (setting `freeAbs`); every absence after that cuts one day. Half day, leave: no cut. **Sunday is automatically off**; marking `OT` on a Sunday adds **one extra day** of pay. Holidays are entered by date + name by the owner. Custom statuses can be added (code, name, days cut, extra days paid). Unmarked days count as present. Net = salary − cut + overtime + bonus − advance (rounded). "Mark everyone present" button for a day.
14. PIN (4–8 digits, SHA-256 salted hash) locks the Salary tab and salary fields; optional "ask PIN every time the app opens" lock screen.

**Other**
15. Singeing & Dyeing quick entry: department toggle, name (capitals) with recent-name chips, pieces chips **1–4** + own number, date chips Today/Yesterday/Other (date picker); list by date with +/- and delete.
16. Pieces Received: department Jet | Jigger | Finish, pieces chips 5,10,20,30,50,100 + own number, date chips; stat cards for the shown date; **"See a date"** picker shows only that date; every date has its own colour band with per-department totals.
17. **One colour per date** everywhere dates group things (register, job cards, lab reports, search, today, dept, pieces): `DPAL[floor(dayNumber) % 12]`; colored heading band and colored tile/border so scrolling shows where one date ends.
18. Delete / remove always asks first (in-app dialog "Please confirm" with Cancel / Yes). Delete-all asks twice and saves a safety copy first.

## 5. Screens and navigation
- **Home** (white page): title `WELCOME TO JAN TEX LAB APP` (capitals), small `Created by Kamran Zahoor`, round logo (opens Settings), **search box** (global, multi-word AND, highlights matches; searches lots, job cards, lab reports, today, singeing/dyeing; also status words). Then: two big cards **Today Reports** and **Yesterday Reports** (counts); two outlined cards **Scan Register**, **Scan Job Card**; 4-card section grid **All Lots, Today's Reports, Accounts, Registered Lots** (counts; each opens its complete up-to-date list); navy tiles: Lot Register, Job Cards, Lab Reports, Singeing & Dyeing, Attendance, Pieces Received, Paste Text, New Lab Report; "Overview" stat cards (clickable filters); "Share daily summary"; table of lots with pending colors (tap a row → opens that lot).
- **Inner pages**: sticky indigo header band with back arrow, page title and a search icon (opens the search bar below the band). Browser back button also works in the installed app (history API). Back from search returns to the previous page.
- **Bottom bar (4 items)**: Home, Today, Register, More. Active item = filled indigo pill. Desktop (≥821px) shows a left sidebar with all sections instead.
- **More**: Job Cards, Lab Reports, Singeing & Dyeing, Attendance, Pieces Received, Paste Text, Scan Register, Scan Job Card, New Lab Report, All Lots, Accounts, How the App Works (Urdu guide), Master Cards (placeholder), Settings, System Check.
- **Lot Register**: lots grouped by register date (newest first, coloured date bands), filter chips All / Colors pending / Not made / In Lab / Accounts, tiles in 2 columns. **Lot tile order (everywhere, big & bold, capitals)**: NAME, lot no., Quality, Total colors, Received colors (when and how many; for multi-name lots "NAME: n colors" + one "Report date"), Pending colors (gold) or "All colors received"; then "Registered dd-mm-yy", "Report made dd-mm-yy", **View Detail**, and three buttons **Edit / Share / Delete**. Job card and lab-report tiles have the same three buttons.
- **Lot page** (summary card + Report Progress ticks + Colors dots + Lab Report & Job Card info + 3 stat boxes + big button "Make/Open Lab Report" + Edit, View photo, Share, WhatsApp, Delete). **Edit lot page**: all fields + received editor + "Report made on". **After saving an edit the SAME lot page stays open with new data; Back returns to the list with that lot scrolled into view and highlighted.**
- **Accounts**: all lots with status accounts, grouped by "sent to Accounts" date. **All Lots**: register lots plus lots that exist only on job cards.
- **Settings** cards: About/Install/Check for updates; Photo reading (provider); Central data sync; Privacy note; Duplicate lots; Daily backup (snapshots list: Restore / File); Backup & restore (merge); Attendance rules; Salary PIN (+lock app); Text corrections; Tools; Delete all data.
- **Welcome (splash) screen**: shows exactly **8 seconds**, animated swatch fan, "WELCOME TO / JAN TEX LAB / Textile Testing App", creator chip, motivational line (rotates daily), version, progress bar, **Skip ›** button.

## 6. Keyboards and inputs (must be automatic)
- Lot number: text, `inputmode=text`, `autocapitalize=characters`, `lang=en`; allowed chars `A–Z 0–9 + - / . _ space`; typed text is forced to CAPITALS.
- Names, item names, quality: English only (strip anything outside ASCII 0x20–0x7E), forced CAPITALS. Remarks/search stay normal.
- Total colors, received colors, pieces, samples: `type=number`, `inputmode=numeric`, `min=0`.
- Every date: `<input type="date">` (value converted to/from `dd-mm-yy`; receipt dates use the register date's year and are stored as `d/m`).
- Type sizes are large (base 16.5px; lot name 22px bold; lot no. 19px bold; quality/total 16.5px bold).

## 7. Photo reading and text import
Image preparation: decode (createImageBitmap, fallback `<img>`), rotate if the user tapped Rotate, scale so the longest side ≤ 1800 px, white background, JPEG 0.85; if decoding fails and the file is a small jpeg/png/webp send it unchanged; otherwise show a clear message.
Providers (Settings → Photo reading):
- Claude-hosted page: `sample(prompt,{images:[blob],modelTier:readTier})` (tier Fast/Standard/Best, default Standard). Map `rate_limited` + `usage_limit` to a clear message; the call spends the viewer's own Claude limit.
- Installed app: **Gemini free key** (aistudio.google.com/apikey) → `POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`, header `x-goog-api-key`, body `{contents:[{parts:[{inline_data:{mime_type,data},...},{text}]}],generationConfig:{temperature:0,responseMimeType:"application/json"}}`. Default model `gemini-flash-latest`. **Retry** 503/500/429-without-quota 3 times with 1.5 s, 3 s, 4.5 s waits, on 404/429/500/503 list models and try up to 3 more Flash models (non-lite first, higher version first); remember the model that worked. **Show the real Google status and message** (e.g. "Google 403: API key not valid"), with hints for 429/503/403/400/404. Settings has "Save and check key" (lists models and runs a one-word test, shows a report sheet) and "Paste copied key and check".
- **My backend** (key hidden): same Gemini calls routed via `POST {backend}/ai` `{action:"generate"|"models", model, body}` with `Authorization: Bearer APP_TOKEN` (see §10).
- **Claude API key** (paid) → `https://api.anthropic.com/v1/messages` with header `anthropic-dangerous-direct-browser-access: true`.
- With no key the app shows a step-by-step sheet (open AI Studio, create key, paste) — never a silent failure.
All reading errors open a sheet with the full message and the advice "wait a minute and try again".
Post-processing of rows: normalise dates, carry forward missing register dates, uppercase, apply text corrections (`fixText`: `40%PUB`→`40/1 PVB`, `PUB`→`PVB`, user rules), then de-duplicate.

**Register prompt (verbatim):**
```
This is a photo of one handwritten textile-lab register page (English, possibly rotated). READ THESE RULES CAREFULLY. 1) REGISTER DATE: the date of the page is written in the MIDDLE at the top, like "Register Date 14-10-26 (WEDNESDAY)". A date written in the middle of the page, like "15-10-26 (THURSDAY)", starts a new section: every row below it, until the next such date, has that register date. regDate must come ONLY from these headings, written as dd-mm-yy. 2) ROW COLUMNS in order: Lot Number, Lot Name, Total Colors, Received Colors, Date, Report, Quality. Total Colors is the first number. The number or numbers after it are Received Colors. The Date written next to the received colors (like 3/10 or 24/11) is NOT the register date: it is the REPORT MAKING date of those received colors; put it in the date of each received item. 3) Some rows merge several lot names with + (e.g. lot J-4481+32+33 named ACTIVESON + MONFAVIO + PALM ANGLE). For such a row, received like "3+3+3" gives the colors of each name in the same order and they share ONE date: return one received item per name, all with that same date. For a row with a single name, received like "4+4+1" means colors came on different dates: return one received item per date. 4) Small notes (Dark, Light, MTO, w.o.b) go to remarks. Return ONLY a JSON array, no markdown. Each item: {"regDate":"dd-mm-yy","lotNo":"","lotName":"","totalColors":0,"received":[{"count":0,"date":"as written e.g. 3/10"}],"quality":"as written","remarks":""}. Copy text exactly as written; use "" if unreadable; never invent. In quality the count is written like 40/1 (never 40%) and the blend letters are PVB (never PUB), for example 40/1 PVB or 50/1 PVB x 100/1 Polyester.
```
**Job-card prompt (verbatim; keep only these 5 fields):**
```
This is a photo of a textile dyeing JOB CARD (printed form with handwritten entries, possibly rotated, with fabric swatches pinned along one side). Return ONLY one JSON object, no markdown, with exactly these fields: regDate = the date written with a pen at the very top of the card, outside the printed table (example 13-11-26); itemName = the ITEM NAME; lotNo = the LOT NO (example A-2826); quality = the QUALITY text; colors = the number of pinned fabric swatches, counting one per color or shade column. Ignore every other field on the card. In quality the count is written like 40/1 (never 40%) and the blend letters are PVB (never PUB). Copy text exactly as written, use "" or 0 when unreadable, never invent.
```
**Paste Text** (no photo): tabs Register | Job card; textarea; register date box; "Read text (no key needed)" = local rule parser; "Read with AI" = same rules sent as text. Local parser: a line with a full date and no lot no. sets the current register date; lot no. regex `[A-Z]{1,3}-\d{2,5}(\+\d{1,5})*` or `[A-Z]{1,3}\d{3,5}(\+...)`; name = letters up to the first number (text in parentheses → remarks); first integer = total colors; then received parts `3+3`; then up to 4 date tokens (a token like `30/1` followed by letters is NOT a date, it is part of the quality); the remainder is quality. Result goes to the same review screen.

## 8. Design system
- Palette: indigo `#2F3E9E` (brand/header), gold `#F2B544` (accent, pending), slate navy tile `#1F2F46`, page `#E9EEF6`, panel `#FFFFFF`, ink `#0F1B2D`, mute `#5B6676`, line `#E1E5EB`; statuses ok `#0B6B45/#DDF3E8`, warn `#8A5300/#FCEBCB`, fail `#A12626/#FBDADA`, info `#124A8A/#DCEBFB`. Dark mode via `prefers-color-scheme` with the same variable names (brand becomes `#9AA8FF`, bg `#0D1224`, panel `#151C33`). Font Inter (+ Noto Naskh Arabic only for the Urdu guide).
- Date colours `DPAL=["#2F3E9E","#0E7C86","#1E7A4F","#9B2C6B","#B3541E","#6D3FB5","#A82C3A","#1F5FA8","#6B7A1F","#7A2E7E","#8A6A1E","#2B6B6B"]` (all work with white text).
- Cards radius 14–18px, soft shadows; buttons 44px+ high with gradient indigo; tiles navy with white line icons; pills for status; segmented controls; chips ≥44px tap targets; bottom sheets for details/confirm; colored `sec dh dcol` date bands; flash ring on the lot just edited.
- Safe-area insets respected; viewport `viewport-fit=cover`; sticky header and sticky search; no horizontal scroll (grids use `minmax(0,1fr)`).
- Accessibility: labels/aria-labels on every input and icon button, focus ring `#F2B544`, contrast ≥ 4.5:1.

## 9. Sharing, export, backup, privacy
- Every list has **CSV** (UTF-8 BOM), **Share** (Web Share with a CSV file, fallback text/clipboard) and **WhatsApp** (`wa.me` link with text; names in `*bold*`). Home "Share daily summary" lists today's reports, Singeing/Dyeing pieces, pieces received (Jet/Jigger/Finish) and attendance counts.
- **Daily backup**: on first open each day (and when the tab becomes visible) save a JSON snapshot into IndexedDB (`auto_YYYY-MM-DD`, keep 14; `manual_*`, `pre_*` safety copies keep 6). A safety copy is taken before delete-all, restore and duplicate cleanup. Settings lists snapshots with Restore (confirm) and File. Optional daily reminder bar "Save today's backup file?".
- Backup file `{app,version,at,lots,reports,jobcards,today,dept,staff,att,hol,adj,pcs}`; Restore **merges** by id (newer `updatedAt` wins). Photos are not in backups.
- Privacy statement shown in Settings: data stays on the phone; GitHub holds only code; only the chosen photo goes to the chosen AI service; keys never leave the phone (or live on the owner's backend).

## 10. Optional central backend (Cloudflare Worker) — real sync + hidden key
All devices (browser tab, installed app, other phones) share one database through the owner's own free Worker; the Gemini key can live there too.
Client (`SyncC`): enabled when `syncUrl`+`syncToken` set and `autoSync!==false`; POST `{backend}/sync` with the whole local state `{stores:{...},tomb:{...}}` and `Authorization: Bearer token`; the response is the merged state and replaces local data **only if different** (re-render only when no input is focused/editor open). Triggers: 3 s after any write, on open, when the tab becomes visible, every 90 s. Merge rule per id: newest `updatedAt` wins; a tombstone newer than the record deletes it; a record newer than its tombstone resurrects. Tombstones are keyed by the **store name** ("lots", not the storage key).
Merge function (identical in app and worker):
```js
function mergeStates(a,b){const out={stores:{},tomb:{}},names=new Set([...Object.keys(a.stores||{}),...Object.keys(b.stores||{}),...Object.keys(a.tomb||{}),...Object.keys(b.tomb||{})]);
 names.forEach(n=>{const m={},tm={};[a,b].forEach(x=>{Object.entries((x.tomb||{})[n]||{}).forEach(([id,ts])=>{if(!tm[id]||tm[id]<ts)tm[id]=ts});((x.stores||{})[n]||[]).forEach(r=>{if(!r||!r.id)return;const c=m[r.id];if(!c||(r.updatedAt||0)>(c.updatedAt||0))m[r.id]=r})});
  Object.keys(tm).forEach(id=>{if(m[id]&&(m[id].updatedAt||0)>tm[id])delete tm[id];else delete m[id]});out.stores[n]=Object.values(m);out.tomb[n]=tm});return out}
```
Worker (`worker.js`, paste into Cloudflare → Workers → Edit code; bind a KV namespace named `DB`; secrets `APP_TOKEN` (password) and optional `GEMINI_KEY`):
```js
// JAN TEX LAB backend (Cloudflare Worker).
// 1) /sync : one central database for all phones, browsers and the installed app.
// 2) /ai   : forwards photo-reading requests to Google Gemini. Your Gemini key stays here, never in the app.
// Settings to add in Cloudflare: secret APP_TOKEN (your password), secret GEMINI_KEY (optional), KV binding named DB.
const CORS={"access-control-allow-origin":"*","access-control-allow-headers":"authorization,content-type","access-control-allow-methods":"GET,POST,OPTIONS"};
const json=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{...CORS,"content-type":"application/json"}});
function mergeStates(a,b){const out={stores:{},tomb:{}},names=new Set([...Object.keys(a.stores||{}),...Object.keys(b.stores||{}),...Object.keys(a.tomb||{}),...Object.keys(b.tomb||{})]);
 names.forEach(n=>{const m={},tm={};[a,b].forEach(x=>{Object.entries((x.tomb||{})[n]||{}).forEach(([id,ts])=>{if(!tm[id]||tm[id]<ts)tm[id]=ts});((x.stores||{})[n]||[]).forEach(r=>{if(!r||!r.id)return;const c=m[r.id];if(!c||(r.updatedAt||0)>(c.updatedAt||0))m[r.id]=r})});
  Object.keys(tm).forEach(id=>{if(m[id]&&(m[id].updatedAt||0)>tm[id])delete tm[id];else delete m[id]});out.stores[n]=Object.values(m);out.tomb[n]=tm});return out}
export default{async fetch(req,env){
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:CORS});
 const p=new URL(req.url).pathname.replace(/\/+$/,"");
 if(p===""||p==="/health")return json({ok:true,name:"jantex-lab-backend",sync:!!env.DB,ai:!!env.GEMINI_KEY});
 if((req.headers.get("authorization")||"")!=="Bearer "+env.APP_TOKEN||!env.APP_TOKEN)return json({error:"Wrong or missing backend password"},401);
 if(p==="/sync"){if(!env.DB)return json({error:"KV namespace DB is not connected to this worker"},500);
  let cur={stores:{},tomb:{}};try{cur=JSON.parse(await env.DB.get("state")||"{}")}catch(e){}if(!cur.stores)cur={stores:{},tomb:{}};
  let inc={stores:{},tomb:{}};if(req.method==="POST"){try{inc=await req.json()}catch(e){return json({error:"Bad data"},400)}}
  const m=mergeStates(cur,inc);await env.DB.put("state",JSON.stringify(m));return json(m)}
 if(p==="/ai"&&req.method==="POST"){if(!env.GEMINI_KEY)return json({error:{message:"GEMINI_KEY is not set in the backend"}},500);
  let q;try{q=await req.json()}catch(e){return json({error:"Bad data"},400)}
  const G="https://generativelanguage.googleapis.com/v1beta/";
  const r=q.action==="models"?await fetch(G+"models?pageSize=200",{headers:{"x-goog-api-key":env.GEMINI_KEY}}):await fetch(G+"models/"+encodeURIComponent(q.model)+":generateContent",{method:"POST",headers:{"content-type":"application/json","x-goog-api-key":env.GEMINI_KEY},body:JSON.stringify(q.body)});
  return new Response(await r.text(),{status:r.status,headers:{...CORS,"content-type":"application/json"}})}
 return json({error:"Not found"},404)}};
```

## 11. PWA / GitHub Pages
Files in the repo root: `index.html`, `manifest.webmanifest`, `sw.js`, `favicon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `.nojekyll`, `README.md`, `worker.js`, Urdu guide. Pages: Settings → Pages → main / root.
- Icons: indigo→teal gradient, five-colour swatch fan, gold "JT", caption "JAN TEX LAB"; maskable variant with safe padding.
- **Updates**: the owner uploads only `index.html`; the app fetches `./index.html?v=…` (no-store), compares `const VERSION`, and shows a bar "New version X is ready — Update now". The service worker is never changed.
manifest.webmanifest:
```json
{
  "name": "JAN TEX LAB",
  "short_name": "JAN TEX LAB",
  "description": "Textile lab register, job cards and lab reports",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#101B3C",
  "theme_color": "#101B3C",
  "icons": [
    {"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
    {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
    {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}
  ],
  "shortcuts": [
    {"name": "Search", "url": "./index.html?go=search"},
    {"name": "Scan register page", "url": "./index.html?go=scan"},
    {"name": "Scan job card", "url": "./index.html?go=jobscan"},
    {"name": "New lab report", "url": "./index.html?go=report"}
  ]
}
```
sw.js:
```js
// JAN TEX LAB service worker. You never need to change this file when the app is updated.
const V="texlab-shell-v1";
const CORE=["./","./index.html","./manifest.webmanifest","./favicon.svg","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==="navigate"){
      // online: always get the newest index.html and keep a copy; offline: use the saved copy
      e.respondWith(fetch(u.href,{cache:"no-cache"}).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put("./index.html",c));return x}).catch(()=>caches.match("./index.html")));
      return;
    }
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x})));
    return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x}).catch(()=>m);return m||f}));
  }
});
```
Register the service worker only on `http(s)` origins; ignore failures. `?go=scan|jobscan|report|search` deep links from manifest shortcuts.

## 12. Test checklist (all of these passed on the reference build — re-run them)
Use a headless browser (Playwright/Chromium) at 390×844, serve files over http (IndexedDB needs it), mock `claude.use("sample")`, route `generativelanguage.googleapis.com` and a local copy of the worker.
1. Register scan → review → save (quality fix, date rules, duplicate removal, Apply-to-all, receipts editor, photo saved, lot auto-Report-made, auto-Accounts when old).
2. Job card scan → 5 fields → save, optional "add to register".
3. Typed inputs: attributes (capitals, numeric, date pickers) and forced capitals; Urdu letters rejected in English fields.
4. Edit lot → same lot page stays; back → list with highlight; reports update after lot edit.
5. Home: 4 sections open correct lists (All Lots, Today, Accounts, Registered); Yesterday card.
6. Today Reports: add by tap, +/- , remove; auto lab report with default results; Yesterday tab dates.
7. Auto-Accounts: old lab lot moves (date = lab+2), today's stays, no-date stays, manual revert stays.
8. Paste Text parser (date headings, multi-name 4+4, single-name 4+4+1 with 3 dates, `30/1 PVB` quality not read as date).
9. Pieces Received: save per department/date, date filter, totals, backup/summary include it.
10. Attendance/salary example: 30000 salary, 3 absences, 1 OT Sunday → cut 2000, add 1000 → 29000; PIN lock; Sunday text; holiday.
11. Delete dialogs (cancel keeps, confirm deletes) for lot, job card, report, today, dept, staff, delete-all (two steps) and back-button history.
12. Backup: daily snapshot, second call same day does nothing, next day creates, restore, safety copy before delete-all, reminder bar download.
13. Gemini: 503 twice then success, 404 model fallback, 403 shows real message, backend provider path, key-check report.
14. Sync with three simulated devices: create, edit, delete (no zombies), concurrent creates converge, automatic background sync.
15. Installed-app mode without any key shows the help sheet; Claude-hosted mode shows the usage-limit message.
16. Dated receipts: report 5 and exactly 2 days old → Accounts (accounts date = report date + 2); yesterday → stays Lab; split lot uses the latest date; two names sharing a date → one report; no date → untouched; manual untick survives restart; one lab report per distinct date with default results; running twice creates no duplicates; edited report kept; scan-save toast says how many reports were created and lots sent to Accounts.

## 13. Known limits and good next steps
- Real-time multi-user data needs the owner's backend (§10); the Claude-hosted copy cannot sync.
- Not built yet: **Master Cards** module (ADMANI-style card: customer, item name, Sr.no, lot no., card date, warp/weft count & blend, reed, pick, width, lot length, numbered shade swatches, remarks, approved by — stored separately from lots, linked by lot no.), per-color (shade by shade) received tracking, scanning one page in two halves for dense handwriting, photo-quality warning before sending.
- Handwriting accuracy is never 100%: always keep the review screen.
- Possible additions the owner may like: weekly/monthly management report PDF, low-stock/pending-colors reminders, per-user logins (needs a real backend).
