# Company Data Narrative Construction

**User:** shanawaz (shanawaz.sk.1312@gmail.com)  
**Created:** 12/29/2026 16:33:40  
**Updated:** 12/29/2026 16:51:41  
**Exported:** 12/29/2026 18:25:18  
**Link:** [https://gemini.google.com/app/245ca891e99c1333](https://gemini.google.com/app/245ca891e99c1333)  

## User:

> 12/29/2026 16:33:40

- filings.json (application/json)

i have a  project where i need to turn this company's json filings into a clean web page that tells their story in a minute. i attached the json file . first read through it carefully and explain the data and tell me if you spot any weird glitches or errors  in the data.

## Gemini:

> 12/29/2026 16:33:40 · Neon

> **Analyzed company filings and identified seven data quality issues.**
>
> Reading filings.json to explain your company data
>
> Spotting anomalies across Tarangini Packaging records to flag data inconsistencies
>
> Normalizing units across your filing records to calculate financial trends
>
> Flagging impossible loan dates across your filings to prevent timeline errors
>
> Tracing missing annual returns across your company records to isolate structural reporting gaps
>
> Structuring your corporate financial data to build the final company summary

The file contains **19 corporate filings** (spanning July 2016 to October 2025) for a fictional Indian company, **Tarangini Packaging Private Limited**. Together, they tell a classic 9-year growth story: a bootstrapped startup that raised early capital, hit a rough patch around 2019–20 alongside a leadership change, and then scaled past ₹11 crore in revenue with steady ~8–9% profit margins.

### What the Data Covers

The filings fall into four categories:
* **Founding & Governance:** Incorporated on 11 July 2016 (`S1001`) with ₹1 lakh in share capital and two founding directors, **Meera Joshi** and **Arvind Rao**. On 2 December 2020, Arvind Rao stepped down (`S1130`) and **Farah Khan** joined the board (`S1131`).
* **Capital & Debt:** Raised **₹45 lakh** via a share allotment of 15,000 shares in February 2019 (`S1077`, implying ₹300/share), and registered a **₹1.20 crore** loan from Sample Bank in January 2020 (`S1102`), which also has a repayment filing (`S1190`).
* **Shareholders:** Annual returns show **2 shareholders** in FY 2016–17 and FY 2017–18, growing to **5 shareholders** by FY 2022–23 (`S1205`).
* **Financial Performance:** Annual `Accounts` filings track revenue and profit from FY 2016–17 through FY 2024–25. Once normalized to a single unit (and accounting for the glitches below), revenue grows roughly **61x**, from ₹18.4 lakh to ₹11.25 crore.

| Financial Year | Revenue (₹ Lakhs) | Profit (₹ Lakhs) | Margin | Source Unit / Notes |
| :--- | ---: | ---: | ---: | :--- |
| **2016–17** | 18.4 | -3.1 | -16.8% | Filed in `rupees` |
| **2017–18** | 96.4 | 4.1 | 4.3% | Filed in `lakhs` |
| **2018–19** | 214.7 | 18.2 | 8.5% | Duplicate entry (`S1081`) |
| **2019–20** | 198.3 | -22.6 | -11.4% | Filed late (Jan 2021) |
| **2020–21** | | | | **Missing from dataset** |
| **2021–22** | 412.9 | 29.8 | 7.2% | Revised (`S1171`); original was 402.9 / 31.5 |
| **2022–23** | 638.0 | 54.0 | 8.5% | Filed in `crores` (6.38 / 0.54) |
| **2023–24** | 891.0* | 77.0* | 8.6% | *Raw data says `lakhs` (8.91 / 0.77) — likely `crores` |
| **2024–25** | 1,124.6 | 102.3 | 9.1% | Filed in `lakhs` |

### Glitches, Errors & Traps to Clean Before Building the Page

1. **Mislabeled unit in FY 2023–24 (`S1239`) — 100x distortion:** Revenue is listed as `8.91` and profit as `0.77` with `"unit": "lakhs"`. Sitting right between ₹6.38 crore (FY 2022–23) and ₹11.25 crore (FY 2024–25)—with an almost identical 8.6% profit margin—those numbers are almost certainly in **crores** (₹891 lakh revenue, ₹77 lakh profit). Plotting it raw would show a fake 98.6% revenue crash followed by a 126x rebound.
2. **Impossible loan repayment date (`S1190`):** The ₹1.20 crore loan from Sample Bank is registered on `2020-01-20` (`S1102`), but the `"Loan repaid"` filing (`S1190`) is dated `2019-06-30`—nearly seven months *before* the loan was taken. Tellingly, the filing ID `S1190` sits sequentially between `S1171` (Dec 2022) and `S1204` (Oct 2023), suggesting a year typo (likely `2023-06-30`).
3. **Duplicate filing with an inconsistent date format (`S1081`):** FY 2018–19 `Accounts` appears twice back-to-back with the exact same ID, revenue (`214.7`), and profit (`18.2`). The first copy formats the date as `DD/MM/YYYY` (`"29/10/2019"`), while the second—and every other record in the file—uses ISO `YYYY-MM-DD` (`"2019-10-29"`). This needs deduplication and date normalization so it doesn't double-count or break sorting.
4. **Missing financial year (FY 2020–21):** There is no `Accounts` filing between `2019-20` and `2021-22`. On a chart, connecting those two points directly would visually hide the missing year, so the gap should be explicitly shown or annotated.
5. **Original + revised filing for FY 2021–22 (`S1166` and `S1171`):** Both the original October 2022 accounts (₹402.9L revenue, ₹31.5L profit) and the December 2022 `"Revised"` accounts (₹412.9L revenue, ₹29.8L profit) are present. Not an error, but the web page should use `S1171` as the official figure rather than plotting or summing both.
6. **Mixed currency units across the file:** `Accounts` filings switch between `"rupees"`, `"lakhs"`, and `"crores"`, while non-account filings (`capital_inr`, `raised_inr`, `amount_inr`) are all in raw rupees. Everything should be converted to a single display unit (₹ Crore or ₹ Lakh).
7. **Minor structural quirks:**
   * **Out-of-order array entries:** `S1129` (filed `2021-01-12`) appears before `S1130` and `S1131` (filed `2020-12-02`), so the timeline should sort by parsed date rather than JSON array order.
   * **Sparse annual returns:** Only 3 of the 9 years have `Annual return` filings (`2016-17`, `2017-18`, `2022-23`), so you can note that shareholders grew from 2 to 5 by 2022–23, but not pinpoint the exact year new shareholders came on board.

When you're ready to build the web page, let me know how you'd like to handle the two judgment calls—whether to **auto-correct FY 2023–24 to crores** (with a small data-note badge) and whether to **flag the loan repayment date as an anomaly** or omit the repayment date on the timeline.

## User:

> 12/29/2026 16:34:47

ok before we build the webpage, tell me how we should handle each of these issues so we dont show wrong info on screen(website)

## Gemini:

> 12/29/2026 16:34:47 · Neon

> **Outlined validation and error-handling strategies for financial data.**
>
> Reviewing your notes to address website data accuracy concerns
>
> Structuring your financial data issues to prevent misleading on-screen UI reporting

To keep the 1-minute story clean without showing misleading numbers, split the fixes into **safe automatic cleanups** (handled in code) and **transparent UI flags** (where the source data itself is broken, so we never silently invent a "corrected" fact).

### 1. Safe Automatic Cleanups (Fix in Code)
* **Duplicate `S1081` & `DD/MM/YYYY` date format:** Parse both `YYYY-MM-DD` and `DD/MM/YYYY` into standard ISO dates (`2019-10-29`), then deduplicate records with identical `id` and financial values. Render FY 2018–19 once.
* **Mixed currency units (`rupees`, `lakhs`, `crores`, `*_inr`):** Normalize every monetary value to **INR first**, then display the entire chart in one consistent unit—**₹ Lakhs** works best here because early-year profits (`₹4.1L`, `-₹3.1L`) stay readable without shrinking to `₹0.04 Cr`, while headline KPI cards can show `₹11.25 Cr` for punch.
* **Revised FY 2021–22 accounts (`S1166` vs. `S1171`):** Use only the revised filing (`S1171`: ₹412.9L revenue, ₹29.8L profit) in the chart and totals. Add a subtle tooltip note on that bar: *"Revised Dec 2022 (original: ₹402.9L rev / ₹31.5L profit)."*
* **Out-of-order array entries (`S1129` vs. `S1130`/`S1131`):** Always sort timeline events by parsed `filed` date rather than JSON array order, so the Dec 2020 director change appears before the Jan 2021 accounts filing.

### 2. Source Data Gaps & Errors (Flag Visually, Don't Guess)
* **Missing FY 2020–21:** Keep `2020–21` on the chart's X-axis so the timeline scale stays honest, leave that slot empty (break the line rather than connecting `2019–20` straight to `2021–22`), and label it `"Not filed"` or `"Data missing"`.
* **Mislabeled unit in FY 2023–24 (`S1239`):** Never plot raw `₹8.91L`—that creates a fake 98.6% crash. At the same time, don't silently overwrite it as fact. The cleanest approach is to **exclude it from headline growth/CAGR math** and show `2023–24` on the chart as a **dashed/striped bar or hollow marker** at the likely crore scale (`₹891L` / `₹77L`) with an unmistakable badge and tooltip: *"Unit error in source filing: listed as lakhs (`8.91`), likely crores."* (If you prefer strict zero-assumption reporting, leave `2023–24` unplotted as a flagged `"Unit error"` gap instead.)
* **Impossible loan repayment date (`S1190`):** Never place `"Loan repaid (Jun 2019)"` on the timeline before `"Loan registered (Jan 2020)"`, and don't guess a new year like `2023`. Show the **Jan 2020 loan registration (₹1.20 Cr)** on the timeline, and attach a small status pill to it: *"Repayment filed (`S1190`), but source date (`2019-06-30`) predates registration."*
* **Sparse annual returns (shareholders):** Report only what's verified—*"2 shareholders in FY17–18, 5 by FY22–23"*—without claiming the jump happened during the 2019 share allotment.

### 3. Keep the Page Clean with a "Data Notes" Footer
Put a compact, collapsible **"Data Quality & Cleaning Notes"** panel at the bottom of the page summarizing the exact rules applied (1 duplicate removed, 1 revised filing used, 1 missing year, and 2 flagged source errors). That way, someone skimming gets a crisp 60-second story, while anyone inspecting the numbers sees every anomaly accounted for.

For **FY 2023–24 (`S1239`)**, would you rather show it as a **flagged dashed bar at the likely crore scale** (keeps the visual growth curve intact with a clear warning) or **leave it unplotted as a flagged error gap**? Once you pick, we can build the page.

## User:

> 12/29/2026 16:37:08

for missing year leave the gap, don't use  python with react it is too complex because i am hosting this directly on github pages so use only html, css  and javascript. before that display the structure

## Gemini:

> 12/29/2026 16:37:08 · Neon

> **Designed a GitHub Pages static website folder structure.**
>
> Plotting FY 2020-21 on the axis to leave an empty gap
>
> Drafting your static GitHub Pages file structure for Tarangini Packaging

Here is the static **HTML + CSS + JavaScript** structure designed to deploy straight to **GitHub Pages** with zero build steps or frameworks.

### 1. Repository / File Structure
* `index.html` — Semantic page layout (header, KPI strip, chart container, timeline, collapsible data-notes footer).
* `styles.css` — Clean responsive styling, typography, card grid, timeline layout, and distinct visual states for missing/flagged data.
* `app.js` — Fetches `filings.json`, runs the cleaning pipeline (date parsing, deduplication, unit conversion, revision handling, anomaly detection), and renders the KPI cards, interactive SVG chart, timeline, and data-notes panel.
* `filings.json` — Your original untouched JSON file (kept raw so the cleaning logic stays transparent and easy to audit).

### 2. Page Layout (The 60-Second Story Flow)

1. **Header & Story Hook**
   * Company title (**Tarangini Packaging Private Limited**), active span (`2016–2025`), and a small pill noting the dataset is fictional.
   * A 1–2 sentence executive summary of the 9-year arc (bootstrapped in 2016 → capital raise & 2019–20 dip → board refresh → scaled past ₹11 Cr revenue with ~9% margins).

2. **Headline KPI Strip (4 Cards)**
   * **Latest Revenue:** ₹11.25 Cr (FY 2024–25)
   * **Latest Profit:** ₹1.02 Cr (`9.1%` net margin)
   * **Capital & Debt:** ₹45L equity raised (2019) · ₹1.20 Cr bank loan (2020)
   * **Governance & Ownership:** 2 directors (Meera Joshi, Farah Khan) · 5 shareholders (as of FY 2022–23)

3. **Financial Growth Chart (Pure JS + SVG)**
   * Grouped/dual visual showing **Revenue** and **Profit** from FY 2016–17 to FY 2024–25 in one consistent unit (**₹ Lakhs**, with a simple `₹ Lakhs / ₹ Crores` toggle).
   * **FY 2020–21:** Left as an explicit empty gap on the X-axis labeled `"No filing"`.
   * **FY 2021–22:** Plots the revised filing (`S1171`) with a tooltip note referencing the superseded original (`S1166`).
   * **FY 2023–24 (`S1239`):** Rendered as a visually distinct dashed/striped bar with a warning icon and hover tooltip explaining the raw `"lakhs"` vs. `"crores"` unit error (excluded from any automated CAGR/average math).
   * Interactive hover tooltips showing exact figures, profit margin, filing ID, and filing date.

4. **Chronological Milestones Timeline**
   * Sorted strictly by parsed filing date (fixing the `S1129` vs. `S1130`/`S1131` array order).
   * Highlights the 6 key inflection points: Incorporation (Jul 2016), Share Allotment (Feb 2019), Bank Loan Registered (Jan 2020 — with an attached warning pill noting `S1190`'s pre-registration repayment date `2019-06-30`), Board Change (Dec 2020), Shareholder Snapshot (FY 2022–23), and ₹11 Cr Scale-Up (FY 2024–25).

5. **Collapsible "Data Quality & Cleaning Notes" Footer**
   * Collapsed by default so the main story stays clean and readable in a minute.
   * Expands on click to list every automated cleanup (`S1081` duplicate + date format fix, `S1166` → `S1171` revision, unit normalization) and flagged source anomaly (`2020–21` missing year, `S1239` unit error, `S1190` loan date conflict).

### 3. JavaScript Data Pipeline (`app.js`)
1. `fetch('./filings.json')` loads the raw file (with a friendly error state if opened via `file://` without a local server).
2. **Parse & normalize** dates (`DD/MM/YYYY` → `YYYY-MM-DD`) and convert all money fields to raw INR.
3. **Deduplicate** identical `id` entries (`S1081`) and **supersede** original accounts when a `"Revised"` filing exists for the same FY (`S1166` → `S1171`).
4. **Detect anomalies** (`S1239` unit mismatch, `S1190` repayment predating registration, missing `2020–21` slot) and collect them into a `dataNotes` array for the footer.
5. **Render** the KPI cards, SVG chart, sorted timeline, and notes drawer.

Does this layout and file structure look good to you, or would you like to tweak anything (like leaving FY 2023–24 as an empty gap too, or changing the color theme) before I write the HTML, CSS, and JS files?

## User:

> 12/29/2026 16:38:00

display the architecture

## Gemini:

> 12/29/2026 16:38:00 · Neon

> **Visualized the system architecture and processing pipeline components.**
>
> Drafting your architecture overview for GitHub Pages
>
> Drafting architectural layers for your Mermaid flowchart

```mermaid
flowchart TD
    subgraph Host["GitHub Pages (Static Hosting)"]
        HTML["index.html (Page Shell)"]
        CSS["styles.css (Layout & Visual States)"]
        JS["app.js (Logic & SVG Renderer)"]
        JSON["filings.json (Raw Untouched Data)"]
    end

    JSON -->|"fetch('./filings.json')"| P1

    subgraph Pipeline["Cleaning & Validation Pipeline (app.js)"]
        P1["1. Date Parser (DD/MM/YYYY to ISO)"]
        P2["2. Deduplicator (Drop duplicate S1081)"]
        P3["3. Unit Normalizer (Convert all to INR)"]
        P4["4. Revision Resolver (S1171 replaces S1166)"]
        P5["5. Anomaly & Gap Detector (2020-21 gap, S1239, S1190)"]
        P1 --> P2 --> P3 --> P4 --> P5
    end

    P5 --> State

    subgraph State["Normalized In-Memory State"]
        S1["kpis (Latest Rev, Profit, Directors, Shareholders)"]
        S2["financials[] (FY17-FY25 with null gap & flags)"]
        S3["milestones[] (Date-sorted corporate events)"]
        S4["dataNotes[] (Audit log of fixes & warnings)"]
    end

    S1 --> UI1["KPI Cards Renderer"]
    S2 --> UI2["Interactive SVG Chart + Unit Toggle"]
    S3 --> UI3["Chronological Timeline Renderer"]
    S4 --> UI4["Collapsible Data Quality Drawer"]

    UI1 & UI2 & UI3 & UI4 --> DOM["Browser DOM (Rendered 60-Second Story)"]
    HTML --> DOM
    CSS --> DOM
```

### How the Architecture Works

1. **Static Hosting Layer (Zero Build Step)**
   GitHub Pages serves the 4 static files directly over HTTPS. Keeping `filings.json` untouched means anyone can inspect the raw source file alongside the live page, and updating the site later only requires replacing `filings.json`.

2. **Client-Side Cleaning Pipeline (`app.js`)**
   Runs once on page load before anything is drawn. Every messy edge case is isolated in pure JavaScript functions so the UI components never have to guess about raw units, duplicate IDs, or broken dates:
   * **Date & Dedupe:** Normalizes `29/10/2019` to `2019-10-29` and merges the duplicate `S1081` record.
   * **Unit Conversion:** Converts `rupees`, `lakhs`, `crores`, and `*_inr` fields into a single internal INR baseline, then formats on the fly when the user toggles between **₹ Lakhs** and **₹ Crores**.
   * **Revisions & Anomalies:** Marks `S1171` as active over `S1166`, inserts an explicit empty slot for missing **FY 2020–21**, flags **FY 2023–24 (`S1239`)** as a likely unit error, and attaches the **loan repayment date conflict (`S1190`)** to the Jan 2020 loan milestone instead of placing it in 2019.

3. **Decoupled State → UI Renderers**
   The pipeline outputs four small objects (`kpis`, `financials[]`, `milestones[]`, `dataNotes[]`). Four independent render functions turn those into semantic HTML and a lightweight **inline SVG chart** (with native mouse/touch tooltips and zero external charting libraries, so the page loads instantaneously and never breaks offline or from a CDN outage).

4. **Interactive Controls**
   * **Unit Switcher (`₹ Lakhs` / `₹ Crores`):** Re-renders only the chart axis, bars, and tooltips from the normalized INR state.
   * **Data Quality Drawer:** Uses a native HTML `<details>`/`<summary>` element so it stays accessible and collapsed by default without extra JavaScript overhead.

Ready for me to build the `index.html`, `styles.css`, and `app.js` files?

## User:

> 12/29/2026 16:41:28

Improve design & colors:
Make the UI look modern, clean, and colorful 
Make sure it stays responsive on both mobile and laptop screens

attach a Test JSON button :
- Make sure clicking Test / Load JSON actually opens the modal with working Upload .json, paste textarea, and, Empty State, Invalid JSON, and  for long  data.

## Gemini:

> 12/29/2026 16:41:28 · Neon

> **Built a responsive, modern interface with data-loading tools.**
>
> Building your webpage for the project
>
> Structuring your webpage layout with responsive styling for mobile devices
>
> Generating your HTML file for the story
>
> Styling your financial chart elements with custom CSS for GitHub Pages
>
> Rendering your interactive timeline milestones into the financial dashboard HTML
>
> Writing self-contained company filings story web page
>
> Running web app validation checks
>
> Loading your web app artifact file for verification
>
> Spotting design details in your Tarangini story page screenshot
>
> Displaying the interactive company filings web page

## Company Filings Story — 60-Second Visual Brief

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Company Filings Story — 60-Second Visual Brief</title>
  <style>
    :root {
      --bg: #f4f7fb;
      --surface: #ffffff;
      --surface-soft: #f8fafc;
      --border: #e2e8f0;
      --border-strong: #cbd5e1;
      --text: #0f172a;
      --text-muted: #475569;
      --text-subtle: #64748b;

      --indigo: #4f46e5;
      --indigo-dark: #3730a3;
      --indigo-soft: #eef2ff;
      --violet: #7c3aed;
      --violet-soft: #f5f3ff;
      --teal: #0d9488;
      --teal-soft: #f0fdfa;
      --emerald: #059669;
      --emerald-soft: #ecfdf5;
      --amber: #d97706;
      --amber-soft: #fffbeb;
      --amber-border: #fde68a;
      --rose: #e11d48;
      --rose-soft: #fff1f2;
      --rose-border: #fecdd3;
      --sky: #0284c7;
      --sky-soft: #f0f9ff;

      --radius-lg: 20px;
      --radius-md: 14px;
      --radius-sm: 10px;
      --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.05);
      --shadow-md: 0 10px 30px rgba(15, 23, 42, 0.08);
      --shadow-lg: 0 20px 50px rgba(15, 23, 42, 0.18);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(circle at 0% 0%, rgba(99, 102, 241, 0.10), transparent 36%),
        radial-gradient(circle at 100% 10%, rgba(13, 148, 136, 0.10), transparent 34%),
        var(--bg);
      color: var(--text);
      line-height: 1.55;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 1120px;
      margin: 0 auto;
      padding: 20px 18px 56px;
    }

    /* Top Nav Bar */
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
      flex-wrap: wrap;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--text);
    }

    .brand-mark {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--indigo), var(--teal));
      display: grid;
      place-items: center;
      color: #fff;
      font-weight: 800;
      font-size: 0.95rem;
      box-shadow: 0 6px 14px rgba(79, 70, 229, 0.25);
      flex-shrink: 0;
    }

    .topbar-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .dataset-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-muted);
      box-shadow: var(--shadow-sm);
    }

    .dataset-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--emerald);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: none;
      border-radius: 11px;
      padding: 10px 16px;
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.14s ease, box-shadow 0.14s ease, background 0.14s ease, border-color 0.14s ease;
      white-space: nowrap;
    }

    .btn:active {
      transform: translateY(1px);
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--indigo), var(--violet));
      color: #fff;
      box-shadow: 0 8px 18px rgba(79, 70, 229, 0.28);
    }

    .btn-primary:hover {
      box-shadow: 0 10px 22px rgba(79, 70, 229, 0.38);
      transform: translateY(-1px);
    }

    .btn-secondary {
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
    }

    .btn-secondary:hover {
      background: var(--surface-soft);
      border-color: var(--border-strong);
    }

    .btn-soft {
      background: var(--indigo-soft);
      color: var(--indigo-dark);
      border: 1px solid rgba(79, 70, 229, 0.18);
    }

    .btn-soft:hover {
      background: #e0e7ff;
    }

    /* Hero Banner */
    .hero {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius-lg);
      padding: 30px 28px;
      color: #fff;
      background: linear-gradient(125deg, #1e1b4b 0%, #3730a3 46%, #0f766e 100%);
      box-shadow: var(--shadow-md);
      margin-bottom: 22px;
    }

    .hero::before,
    .hero::after {
      content: "";
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }

    .hero::before {
      width: 300px;
      height: 300px;
      top: -110px;
      right: -70px;
      background: radial-gradient(circle, rgba(56, 189, 248, 0.28), transparent 70%);
    }

    .hero::after {
      width: 240px;
      height: 240px;
      bottom: -110px;
      left: 35%;
      background: radial-gradient(circle, rgba(167, 139, 250, 0.24), transparent 70%);
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .hero-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 600;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(6px);
    }

    .hero-badge.warn {
      background: rgba(251, 191, 36, 0.22);
      border-color: rgba(251, 191, 36, 0.45);
      color: #fef3c7;
    }

    .hero h1 {
      font-size: clamp(1.5rem, 3.2vw, 2.25rem);
      font-weight: 800;
      letter-spacing: -0.025em;
      line-height: 1.2;
      margin-bottom: 10px;
    }

    .hero-summary {
      max-width: 780px;
      font-size: 1rem;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.6;
    }

    /* KPI Grid */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 22px;
    }

    .kpi-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 18px;
      box-shadow: var(--shadow-sm);
      position: relative;
      overflow: hidden;
      transition: transform 0.16s ease, box-shadow 0.16s ease;
    }

    .kpi-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .kpi-card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
    }

    .kpi-card.indigo::before { background: linear-gradient(90deg, var(--indigo), #818cf8); }
    .kpi-card.emerald::before { background: linear-gradient(90deg, var(--emerald), #34d399); }
    .kpi-card.violet::before { background: linear-gradient(90deg, var(--violet), #c084fc); }
    .kpi-card.amber::before { background: linear-gradient(90deg, var(--amber), #fbbf24); }

    .kpi-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }

    .kpi-label {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-subtle);
    }

    .kpi-icon {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      font-size: 1rem;
      flex-shrink: 0;
    }

    .kpi-card.indigo .kpi-icon { background: var(--indigo-soft); color: var(--indigo); }
    .kpi-card.emerald .kpi-icon { background: var(--emerald-soft); color: var(--emerald); }
    .kpi-card.violet .kpi-icon { background: var(--violet-soft); color: var(--violet); }
    .kpi-card.amber .kpi-icon { background: var(--amber-soft); color: var(--amber); }

    .kpi-value {
      font-size: 1.55rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--text);
      margin-bottom: 4px;
      line-height: 1.2;
    }

    .kpi-sub {
      font-size: 0.82rem;
      color: var(--text-muted);
      line-height: 1.4;
    }

    /* Section Cards */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 22px;
      box-shadow: var(--shadow-sm);
      margin-bottom: 22px;
    }

    .section-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }

    .section-title {
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: -0.015em;
      color: var(--text);
    }

    .section-sub {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    /* Segmented Unit Toggle */
    .toggle-group {
      display: inline-flex;
      background: #f1f5f9;
      padding: 4px;
      border-radius: 11px;
      border: 1px solid var(--border);
      gap: 2px;
    }

    .toggle-btn {
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 7px 13px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .toggle-btn.active {
      background: var(--surface);
      color: var(--indigo);
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
    }

    /* Chart Legend */
    .chart-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin-bottom: 14px;
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .legend-item {
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }

    .legend-swatch {
      width: 12px;
      height: 12px;
      border-radius: 4px;
      display: inline-block;
    }

    .swatch-rev { background: linear-gradient(180deg, #6366f1, #4f46e5); }
    .swatch-prof { background: linear-gradient(180deg, #10b981, #059669); }
    .swatch-loss { background: linear-gradient(180deg, #fb7185, #e11d48); }
    .swatch-flag {
      background: repeating-linear-gradient(
        -45deg,
        #f59e0b,
        #f59e0b 3px,
        #fef3c7 3px,
        #fef3c7 6px
      );
      border: 1px solid #d97706;
    }
    .swatch-gap {
      background: #f8fafc;
      border: 1.5px dashed #94a3b8;
    }

    /* Chart Container & Tooltip */
    .chart-shell {
      position: relative;
      width: 100%;
    }

    .chart-scroll {
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      padding-bottom: 8px;
    }

    .chart-scroll::-webkit-scrollbar {
      height: 8px;
    }

    .chart-scroll::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 999px;
    }

    .chart-svg {
      display: block;
      height: 330px;
    }

    .chart-bar-group {
      cursor: pointer;
    }

    .chart-bar-group:hover .bar-hit-bg {
      fill: rgba(79, 70, 229, 0.05);
    }

    .chart-tooltip {
      position: fixed;
      z-index: 60;
      pointer-events: none;
      background: rgba(15, 23, 42, 0.96);
      color: #fff;
      padding: 12px 14px;
      border-radius: 12px;
      font-size: 0.8rem;
      line-height: 1.45;
      max-width: 280px;
      box-shadow: var(--shadow-lg);
      opacity: 0;
      transform: translateY(4px);
      transition: opacity 0.14s ease, transform 0.14s ease;
    }

    .chart-tooltip.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .tt-title {
      font-weight: 800;
      font-size: 0.86rem;
      margin-bottom: 6px;
      color: #e0e7ff;
    }

    .tt-row {
      display: flex;
      justify-content: space-between;
      gap: 14px;
      margin-bottom: 2px;
    }

    .tt-note {
      margin-top: 7px;
      padding-top: 6px;
      border-top: 1px solid rgba(255, 255, 255, 0.15);
      color: #fde68a;
      font-size: 0.76rem;
    }

    .scroll-hint {
      display: none;
      font-size: 0.76rem;
      color: var(--text-subtle);
      margin-top: 6px;
      text-align: right;
    }

    .scroll-hint.show {
      display: block;
    }

    /* Timeline */
    .timeline-list {
      position: relative;
      display: grid;
      gap: 14px;
      padding-left: 26px;
    }

    .timeline-list::before {
      content: "";
      position: absolute;
      left: 9px;
      top: 8px;
      bottom: 8px;
      width: 2px;
      background: linear-gradient(180deg, var(--indigo), var(--teal), var(--amber));
      border-radius: 999px;
      opacity: 0.35;
    }

    .timeline-item {
      position: relative;
      background: var(--surface-soft);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 14px 16px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .timeline-item:hover {
      background: #fff;
      border-color: var(--border-strong);
    }

    .timeline-dot {
      position: absolute;
      left: -23px;
      top: 18px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 3px solid #fff;
      box-shadow: 0 0 0 2px rgba(15, 23, 42, 0.08);
    }

    .dot-indigo { background: var(--indigo); }
    .dot-violet { background: var(--violet); }
    .dot-amber { background: var(--amber); }
    .dot-teal { background: var(--teal); }
    .dot-sky { background: var(--sky); }
    .dot-emerald { background: var(--emerald); }

    .tl-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 4px;
    }

    .tl-title {
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--text);
    }

    .tl-date {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-subtle);
      background: #fff;
      border: 1px solid var(--border);
      padding: 3px 9px;
      border-radius: 999px;
    }

    .tl-desc {
      font-size: 0.86rem;
      color: var(--text-muted);
    }

    .anomaly-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      padding: 6px 10px;
      border-radius: 9px;
      background: var(--amber-soft);
      border: 1px solid var(--amber-border);
      color: #92400e;
      font-size: 0.78rem;
      font-weight: 600;
    }

    .timeline-footer {
      margin-top: 14px;
      display: flex;
      justify-content: center;
    }

    /* Data Quality Drawer */
    .quality-drawer {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
    }

    .quality-drawer summary {
      list-style: none;
      cursor: pointer;
      padding: 18px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-weight: 700;
      font-size: 0.96rem;
      color: var(--text);
      user-select: none;
    }

    .quality-drawer summary::-webkit-details-marker {
      display: none;
    }

    .quality-summary-left {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .quality-pills {
      display: inline-flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .q-pill {
      font-size: 0.74rem;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
    }

    .q-pill.cleaned { background: var(--teal-soft); color: var(--teal); }
    .q-pill.gap { background: #f1f5f9; color: #475569; }
    .q-pill.anomaly { background: var(--amber-soft); color: #b45309; }

    .drawer-chevron {
      font-size: 0.85rem;
      color: var(--text-subtle);
      transition: transform 0.2s ease;
    }

    .quality-drawer[open] .drawer-chevron {
      transform: rotate(180deg);
    }

    .quality-body {
      padding: 0 22px 20px;
      border-top: 1px solid var(--border);
      display: grid;
      gap: 10px;
      padding-top: 16px;
    }

    .note-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 10px 12px;
      border-radius: var(--radius-sm);
      background: var(--surface-soft);
      border: 1px solid var(--border);
      font-size: 0.84rem;
      color: var(--text-muted);
    }

    .note-tag {
      flex-shrink: 0;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding: 3px 8px;
      border-radius: 6px;
      margin-top: 1px;
    }

    .note-tag.cleaned { background: var(--teal-soft); color: var(--teal); }
    .note-tag.revised { background: var(--indigo-soft); color: var(--indigo); }
    .note-tag.gap { background: #e2e8f0; color: #334155; }
    .note-tag.anomaly { background: var(--amber-soft); color: #b45309; }

    /* Empty State */
    .empty-state {
      background: var(--surface);
      border: 1.5px dashed var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 52px 24px;
      text-align: center;
      box-shadow: var(--shadow-sm);
      margin-bottom: 22px;
    }

    .empty-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 16px;
      border-radius: 18px;
      background: linear-gradient(135deg, var(--indigo-soft), var(--teal-soft));
      color: var(--indigo);
      display: grid;
      place-items: center;
      font-size: 1.8rem;
    }

    .empty-state h2 {
      font-size: 1.35rem;
      font-weight: 800;
      margin-bottom: 8px;
    }

    .empty-state p {
      max-width: 480px;
      margin: 0 auto 20px;
      color: var(--text-muted);
      font-size: 0.92rem;
    }

    .empty-actions {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(15, 23, 42, 0.58);
      backdrop-filter: blur(5px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .modal-backdrop.open {
      display: flex;
    }

    .modal {
      width: 100%;
      max-width: 680px;
      max-height: 90vh;
      overflow-y: auto;
      background: var(--surface);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      border: 1px solid var(--border);
      animation: modalIn 0.16s ease-out;
    }

    @keyframes modalIn {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 18px 22px;
      border-bottom: 1px solid var(--border);
      background: linear-gradient(90deg, var(--indigo-soft), var(--teal-soft));
    }

    .modal-head h2 {
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--text);
    }

    .modal-close {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #fff;
      color: var(--text-muted);
      font-size: 1.15rem;
      cursor: pointer;
      display: grid;
      place-items: center;
    }

    .modal-close:hover {
      background: var(--rose-soft);
      color: var(--rose);
      border-color: var(--rose-border);
    }

    .modal-body {
      padding: 20px 22px;
      display: grid;
      gap: 18px;
    }

    .modal-label {
      font-size: 0.8rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-subtle);
      margin-bottom: 8px;
      display: block;
    }

    .preset-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }

    .preset-btn {
      padding: 10px 10px;
      border-radius: 11px;
      border: 1px solid var(--border);
      background: var(--surface-soft);
      color: var(--text);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
      transition: all 0.14s ease;
    }

    .preset-btn:hover {
      transform: translateY(-1px);
      box-shadow: var(--shadow-sm);
    }

    .preset-btn.p-default { border-color: #c7d2fe; background: var(--indigo-soft); color: var(--indigo-dark); }
    .preset-btn.p-empty { border-color: #cbd5e1; background: #f1f5f9; color: #334155; }
    .preset-btn.p-invalid { border-color: var(--rose-border); background: var(--rose-soft); color: #be123c; }
    .preset-btn.p-long { border-color: #99f6e4; background: var(--teal-soft); color: #0f766e; }

    .dropzone {
      border: 2px dashed #a5b4fc;
      border-radius: var(--radius-md);
      background: #f8faff;
      padding: 18px;
      text-align: center;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .dropzone:hover,
    .dropzone.dragover {
      background: var(--indigo-soft);
      border-color: var(--indigo);
    }

    .dropzone p {
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--text);
      margin-bottom: 4px;
    }

    .dropzone span {
      font-size: 0.78rem;
      color: var(--text-subtle);
    }

    .json-textarea {
      width: 100%;
      min-height: 200px;
      padding: 12px 14px;
      border-radius: var(--radius-sm);
      border: 1.5px solid var(--border);
      background: #0f172a;
      color: #e2e8f0;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.8rem;
      line-height: 1.5;
      resize: vertical;
    }

    .json-textarea:focus {
      outline: none;
      border-color: var(--indigo);
      box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.16);
    }

    .modal-error {
      display: none;
      padding: 11px 14px;
      border-radius: var(--radius-sm);
      background: var(--rose-soft);
      border: 1px solid var(--rose-border);
      color: #9f1239;
      font-size: 0.83rem;
      font-weight: 600;
    }

    .modal-error.show {
      display: block;
    }

    .modal-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding-top: 4px;
    }

    .hidden {
      display: none !important;
    }

    /* Responsive Breakpoints */
    @media (max-width: 920px) {
      .kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .preset-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .container {
        padding: 14px 12px 44px;
      }
      .hero {
        padding: 22px 18px;
      }
      .kpi-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }
      .card {
        padding: 16px;
      }
      .topbar {
        gap: 8px;
      }
      .dataset-pill {
        display: none;
      }
      .modal-body,
      .modal-head {
        padding: 16px;
      }
      .modal-foot {
        flex-direction: column;
        align-items: stretch;
      }
      .modal-foot .btn {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">TP</div>
        <span>Filings Story</span>
      </div>
      <div class="topbar-actions">
        <span class="dataset-pill" id="activeDatasetPill">
          <span class="dataset-dot"></span>
          <span id="activeDatasetName">Tarangini Packaging (Default)</span>
        </span>
        <button type="button" class="btn btn-primary" id="openModalBtn">
          <span>&#9881;</span> Test / Load JSON
        </button>
      </div>
    </header>

    <!-- Main Dashboard Container -->
    <main id="dashboardView">
      <!-- Hero -->
      <section class="hero">
        <div class="hero-content">
          <div class="hero-badges" id="heroBadges"></div>
          <h1 id="companyName">Tarangini Packaging Private Limited</h1>
          <p class="hero-summary" id="storySummary"></p>
        </div>
      </section>

      <!-- KPI Strip -->
      <section class="kpi-grid" id="kpiGrid" aria-label="Key Financial Highlights"></section>

      <!-- Chart Section -->
      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Revenue &amp; Profit Trajectory</h2>
            <p class="section-sub" id="chartSubtitle">Normalized to a single currency unit with gaps and source anomalies preserved honestly.</p>
          </div>
          <div class="toggle-group" role="group" aria-label="Currency Unit Toggle">
            <button type="button" class="toggle-btn active" data-unit="lakhs" id="unitLakhsBtn">&#8377; Lakhs</button>
            <button type="button" class="toggle-btn" data-unit="crores" id="unitCroresBtn">&#8377; Crores</button>
          </div>
        </div>

        <div class="chart-legend">
          <span class="legend-item"><span class="legend-swatch swatch-rev"></span> Revenue</span>
          <span class="legend-item"><span class="legend-swatch swatch-prof"></span> Profit</span>
          <span class="legend-item"><span class="legend-swatch swatch-loss"></span> Net Loss</span>
          <span class="legend-item"><span class="legend-swatch swatch-flag"></span> Flagged Unit Error</span>
          <span class="legend-item"><span class="legend-swatch swatch-gap"></span> Missing Year Gap</span>
        </div>

        <div class="chart-shell">
          <div class="chart-scroll" id="chartScroll">
            <svg id="financialChart" class="chart-svg" role="img" aria-label="Revenue and profit bar chart"></svg>
          </div>
          <div class="scroll-hint" id="scrollHint">&#8592; Scroll horizontally to inspect all financial years &#8594;</div>
        </div>
      </section>

      <!-- Timeline Section -->
      <section class="card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Key Milestones</h2>
            <p class="section-sub">Sorted strictly by parsed filing date so corporate events stay in true chronological order.</p>
          </div>
        </div>
        <div class="timeline-list" id="timelineList"></div>
        <div class="timeline-footer hidden" id="timelineFooter">
          <button type="button" class="btn btn-soft" id="toggleTimelineBtn">Show all milestones</button>
        </div>
      </section>

      <!-- Data Quality Drawer -->
      <details class="quality-drawer" id="qualityDrawer">
        <summary>
          <div class="quality-summary-left">
            <span>Data Quality &amp; Cleaning Notes</span>
            <span class="quality-pills" id="qualityPills"></span>
          </div>
          <span class="drawer-chevron">&#9660;</span>
        </summary>
        <div class="quality-body" id="qualityBody"></div>
      </details>
    </main>

    <!-- Empty State View -->
    <section class="empty-state hidden" id="emptyStateView" aria-live="polite">
      <div class="empty-icon">&#128194;</div>
      <h2 id="emptyTitle">No Filings Found</h2>
      <p id="emptyDesc">This JSON file has an empty filings list, so there is no financial timeline to display yet. Upload another JSON file or switch back to the sample company.</p>
      <div class="empty-actions">
        <button type="button" class="btn btn-primary" id="emptyLoadDefaultBtn">Load Default Company</button>
        <button type="button" class="btn btn-secondary" id="emptyOpenModalBtn">Open Test / Load JSON</button>
      </div>
    </section>
  </div>

  <!-- Floating Tooltip -->
  <div class="chart-tooltip" id="chartTooltip" role="tooltip"></div>

  <!-- Test / Load JSON Modal -->
  <div class="modal-backdrop" id="jsonModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal">
      <div class="modal-head">
        <h2 id="modalTitle">Test / Load Company JSON</h2>
        <button type="button" class="modal-close" id="closeModalBtn" aria-label="Close modal">&times;</button>
      </div>
      <div class="modal-body">
        <div>
          <span class="modal-label">Quick Test Presets</span>
          <div class="preset-grid">
            <button type="button" class="preset-btn p-default" id="presetDefaultBtn">Default Data</button>
            <button type="button" class="preset-btn p-empty" id="presetEmptyBtn">Empty State</button>
            <button type="button" class="preset-btn p-invalid" id="presetInvalidBtn">Invalid JSON</button>
            <button type="button" class="preset-btn p-long" id="presetLongBtn">Long Data (20 Yrs)</button>
          </div>
        </div>

        <div>
          <span class="modal-label">Upload .json File</span>
          <div class="dropzone" id="fileDropzone" tabindex="0" role="button" aria-label="Upload JSON file">
            <p>Drop a <code>.json</code> file here or click to browse</p>
            <span>Runs 100% locally in your browser — nothing is uploaded to a server</span>
            <input type="file" id="jsonFileInput" accept=".json,application/json" class="hidden" />
          </div>
        </div>

        <div>
          <span class="modal-label">Paste or Edit JSON</span>
          <textarea id="jsonTextarea" class="json-textarea" spellcheck="false" placeholder='{"company": "Example Pvt Ltd", "filings": [...]}'></textarea>
        </div>

        <div class="modal-error" id="modalError" role="alert"></div>

        <div class="modal-foot">
          <button type="button" class="btn btn-secondary" id="resetDefaultBtn">Reset to Default</button>
          <button type="button" class="btn btn-primary" id="applyJsonBtn">Apply &amp; Render JSON</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    (function () {
      "use strict";

      /* =========================================================
         1. DEFAULT DATASET (Exact uploaded filings.json)
         ========================================================= */
      const DEFAULT_DATA = {
        note: "This company and every figure are made up.",
        company: "Tarangini Packaging Private Limited",
        filings: [
          { id: "S1001", form: "Incorporation", filed: "2016-07-11", financial_year: null, directors: ["Meera Joshi", "Arvind Rao"], capital_inr: 100000 },
          { id: "S1014", form: "Accounts", filed: "2017-10-28", financial_year: "2016-17", unit: "rupees", revenue: 1840000, profit: -310000 },
          { id: "S1015", form: "Annual return", filed: "2017-11-26", financial_year: "2016-17", shareholders: 2 },
          { id: "S1042", form: "Accounts", filed: "2018-10-30", financial_year: "2017-18", unit: "lakhs", revenue: 96.4, profit: 4.1 },
          { id: "S1043", form: "Annual return", filed: "2018-11-29", financial_year: "2017-18", shareholders: 2 },
          { id: "S1077", form: "Share allotment", filed: "2019-02-15", financial_year: null, shares: 15000, raised_inr: 4500000 },
          { id: "S1081", form: "Accounts", filed: "29/10/2019", financial_year: "2018-19", unit: "lakhs", revenue: 214.7, profit: 18.2 },
          { id: "S1081", form: "Accounts", filed: "2019-10-29", financial_year: "2018-19", unit: "lakhs", revenue: 214.7, profit: 18.2 },
          { id: "S1102", form: "Loan registered", filed: "2020-01-20", financial_year: null, lender: "Sample Bank", amount_inr: 12000000 },
          { id: "S1129", form: "Accounts", filed: "2021-01-12", financial_year: "2019-20", unit: "lakhs", revenue: 198.3, profit: -22.6 },
          { id: "S1130", form: "Director left", filed: "2020-12-02", financial_year: null, name: "Arvind Rao" },
          { id: "S1131", form: "Director joined", filed: "2020-12-02", financial_year: null, name: "Farah Khan" },
          { id: "S1166", form: "Accounts", filed: "2022-10-27", financial_year: "2021-22", unit: "lakhs", revenue: 402.9, profit: 31.5 },
          { id: "S1171", form: "Accounts", filed: "2022-12-15", financial_year: "2021-22", unit: "lakhs", revenue: 412.9, profit: 29.8, note: "Revised" },
          { id: "S1190", form: "Loan repaid", filed: "2019-06-30", financial_year: null, lender: "Sample Bank", amount_inr: 12000000 },
          { id: "S1204", form: "Accounts", filed: "2023-10-29", financial_year: "2022-23", unit: "crores", revenue: 6.38, profit: 0.54 },
          { id: "S1205", form: "Annual return", filed: "2023-11-28", financial_year: "2022-23", shareholders: 5 },
          { id: "S1239", form: "Accounts", filed: "2024-10-30", financial_year: "2023-24", unit: "lakhs", revenue: 8.91, profit: 0.77 },
          { id: "S1266", form: "Accounts", filed: "2025-10-30", financial_year: "2024-25", unit: "lakhs", revenue: 1124.6, profit: 102.3 }
        ]
      };

      const EMPTY_PRESET = {
        note: "Test preset: valid JSON with zero filings.",
        company: "Blank Slate Ventures Private Limited",
        filings: []
      };

      const INVALID_PRESET_TEXT = `{
  "company": "Broken Syntax Industries Pvt Ltd",
  "filings": [
    { "id": "E101", "form": "Incorporation", "filed": "2021-04-01",
    // Missing closing brace and trailing comma below!
    { "id": "E102", "form": "Accounts", "revenue": 420.5, }
  ]
}`;

      function buildLongDataPreset() {
        const filings = [
          { id: "L1001", form: "Incorporation", filed: "2006-05-14", financial_year: null, directors: ["Rohan Kulkarni", "Sneha Iyer"], capital_inr: 250000 }
        ];
        const revsLakhs = [
          22, 48, 84, 130, 178, 165, null, 260, 345, 430,
          520, 640, 780, 710, null, 980, 1290, 1640, 2050, 2480
        ];
        let idNum = 1010;
        for (let i = 0; i < 20; i++) {
          const y1 = 2006 + i;
          const y2 = String((y1 + 1) % 100).padStart(2, "0");
          const fy = `${y1}-${y2}`;
          const rev = revsLakhs[i];

          if (i === 3) {
            filings.push({ id: `L${idNum++}`, form: "Share allotment", filed: "2009-08-18", financial_year: null, shares: 20000, raised_inr: 6000000 });
          }
          if (i === 7) {
            filings.push({ id: `L${idNum++}`, form: "Loan registered", filed: "2013-02-11", financial_year: null, lender: "Deccan Commercial Bank", amount_inr: 18000000 });
          }
          if (i === 10) {
            filings.push({ id: `L${idNum++}`, form: "Director left", filed: "2016-09-05", financial_year: null, name: "Sneha Iyer" });
            filings.push({ id: `L${idNum++}`, form: "Director joined", filed: "2016-09-05", financial_year: null, name: "Vikram Menon" });
          }
          if (i === 14) {
            filings.push({ id: `L${idNum++}`, form: "Share allotment", filed: "2020-11-22", financial_year: null, shares: 50000, raised_inr: 32000000 });
          }
          if (i === 16) {
            filings.push({ id: `L${idNum++}`, form: "Loan repaid", filed: "2012-06-01", financial_year: null, lender: "Deccan Commercial Bank", amount_inr: 18000000 });
          }

          if (rev === null) continue;

          const profit = i === 0 || i === 5 || i === 13 ? +(rev * -0.09).toFixed(1) : +(rev * (0.065 + (i % 4) * 0.01)).toFixed(1);
          const filedDate = `${y1 + 1}-10-${String(20 + (i % 9)).padStart(2, "0")}`;

          if (i === 0) {
            filings.push({ id: `L${idNum++}`, form: "Accounts", filed: filedDate, financial_year: fy, unit: "rupees", revenue: rev * 100000, profit: profit * 100000 });
          } else if (i === 8) {
            const dupId = `L${idNum++}`;
            filings.push({ id: dupId, form: "Accounts", filed: `25/10/${y1 + 1}`, financial_year: fy, unit: "lakhs", revenue: rev, profit: profit });
            filings.push({ id: dupId, form: "Accounts", filed: `${y1 + 1}-10-25`, financial_year: fy, unit: "lakhs", revenue: rev, profit: profit });
          } else if (i === 12) {
            filings.push({ id: `L${idNum++}`, form: "Accounts", filed: `${y1 + 1}-10-21`, financial_year: fy, unit: "lakhs", revenue: rev - 14, profit: +(profit + 2.5).toFixed(1) });
            filings.push({ id: `L${idNum++}`, form: "Accounts", filed: `${y1 + 1}-12-10`, financial_year: fy, unit: "lakhs", revenue: rev, profit: profit, note: "Revised" });
          } else if (i === 17) {
            filings.push({ id: `L${idNum++}`, form: "Accounts", filed: filedDate, financial_year: fy, unit: "lakhs", revenue: +(rev / 100).toFixed(2), profit: +(profit / 100).toFixed(2) });
          } else if (i >= 15) {
            filings.push({ id: `L${idNum++}`, form: "Accounts", filed: filedDate, financial_year: fy, unit: "crores", revenue: +(rev / 100).toFixed(2), profit: +(profit / 100).toFixed(2) });
          } else {
            filings.push({ id: `L${idNum++}`, form: "Accounts", filed: filedDate, financial_year: fy, unit: "lakhs", revenue: rev, profit: profit });
          }

          if (i === 0 || i === 5 || i === 11 || i === 18) {
            const sh = i === 0 ? 2 : i === 5 ? 4 : i === 11 ? 7 : 12;
            filings.push({ id: `L${idNum++}`, form: "Annual return", filed: `${y1 + 1}-11-24`, financial_year: fy, shareholders: sh });
          }
        }

        return {
          note: "Long-data stress test: 20 financial years with gaps, duplicates, revisions, and anomalies.",
          company: "Narmada Precision Materials Private Limited",
          filings
        };
      }

      /* =========================================================
         2. APPLICATION STATE
         ========================================================= */
      let activeRawData = DEFAULT_DATA;
      let activeDatasetLabel = "Tarangini Packaging (Default)";
      let activeUnit = "lakhs"; // "lakhs" | "crores"
      let showAllMilestones = false;
      let currentModel = null;

      /* =========================================================
         3. CLEANING & VALIDATION PIPELINE
         ========================================================= */
      function parseDate(raw) {
        if (!raw || typeof raw !== "string") return { iso: null, fixed: false };
        const trimmed = raw.trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
          return { iso: trimmed, fixed: false };
        }
        const dmy = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
        if (dmy) {
          return { iso: `${dmy[3]}-${dmy[2]}-${dmy[1]}`, fixed: true, original: trimmed };
        }
        const parsed = new Date(trimmed);
        if (!Number.isNaN(parsed.getTime())) {
          return { iso: parsed.toISOString().slice(0, 10), fixed: true, original: trimmed };
        }
        return { iso: null, fixed: false };
      }

      function toINR(value, unit) {
        if (typeof value !== "number" || Number.isNaN(value)) return null;
        const u = String(unit || "rupees").toLowerCase();
        if (u === "crores" || u === "crore") return value * 1e7;
        if (u === "lakhs" || u === "lakh") return value * 1e5;
        return value;
      }

      function fyStartYear(fy) {
        if (!fy || typeof fy !== "string") return null;
        const m = fy.match(/^(\d{4})-/);
        return m ? parseInt(m[1], 10) : null;
      }

      function formatShortDate(iso) {
        if (!iso) return "Unknown date";
        const [y, m, d] = iso.split("-").map(Number);
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return `${d} ${months[(m || 1) - 1]} ${y}`;
      }

      function formatINR(inr, unitPref) {
        if (inr === null || inr === undefined || Number.isNaN(inr)) return "—";
        const sign = inr < 0 ? "-" : "";
        const abs = Math.abs(inr);
        if (unitPref === "crores") {
          return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
        }
        if (unitPref === "lakhs") {
          const val = abs / 1e5;
          return `${sign}₹${val >= 100 ? val.toFixed(1) : val.toFixed(1)}L`;
        }
        if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
        if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)}L`;
        return `${sign}₹${abs.toLocaleString("en-IN")}`;
      }

      function processFilings(rawData) {
        const company = rawData.company || "Unnamed Company";
        const note = rawData.note || "";
        const rawFilings = Array.isArray(rawData.filings) ? rawData.filings : [];
        const dataNotes = [];

        if (rawFilings.length === 0) {
          return { company, note, empty: true, financials: [], milestones: [], kpis: null, dataNotes: [] };
        }

        // Step A: Parse dates & deduplicate by ID
        const seenIds = new Map();
        const deduped = [];
        let dateFixes = 0;
        let dupesRemoved = 0;

        rawFilings.forEach((f, idx) => {
          const parsed = parseDate(f.filed);
          if (parsed.fixed) dateFixes++;

          const clean = Object.assign({}, f, {
            _iso: parsed.iso,
            _originalFiled: f.filed,
            _idx: idx
          });

          if (f.id && seenIds.has(f.id)) {
            const prev = seenIds.get(f.id);
            dupesRemoved++;
            // Prefer the entry that originally had ISO format
            if (!parsed.fixed && parseDate(prev._originalFiled).fixed) {
              const pos = deduped.indexOf(prev);
              if (pos !== -1) deduped[pos] = clean;
              seenIds.set(f.id, clean);
            }
            dataNotes.push({
              type: "cleaned",
              label: "Deduplicated",
              text: `Removed duplicate filing ${f.id} (${f.form}${f.financial_year ? ", FY " + f.financial_year : ""}) and normalized date format to ${parsed.iso}.`
            });
            return;
          }

          if (f.id) seenIds.set(f.id, clean);
          deduped.push(clean);
        });

        if (dateFixes > 0 && dupesRemoved === 0) {
          dataNotes.push({
            type: "cleaned",
            label: "Date Format",
            text: `Standardized ${dateFixes} non-ISO date value(s) into YYYY-MM-DD format for accurate sorting.`
          });
        }

        // Step B: Group Accounts by Financial Year & Resolve Revisions
        const accountsByFY = new Map();
        const unitsSeen = new Set();

        deduped.forEach((f) => {
          if (String(f.form || "").toLowerCase() !== "accounts" || !f.financial_year) return;
          if (f.unit) unitsSeen.add(String(f.unit).toLowerCase());
          const list = accountsByFY.get(f.financial_year) || [];
          list.push(f);
          accountsByFY.set(f.financial_year, list);
        });

        if (unitsSeen.size > 1) {
          dataNotes.push({
            type: "cleaned",
            label: "Unit Normalization",
            text: `Mixed currency units (${Array.from(unitsSeen).join(", ")}) were converted to a common INR baseline so all years plot on one scale.`
          });
        }

        const resolvedAccounts = [];
        accountsByFY.forEach((entries, fy) => {
          entries.sort((a, b) => (a._iso || "").localeCompare(b._iso || ""));
          let chosen = entries[entries.length - 1];
          let superseded = null;

          const revised = entries.find((e) => String(e.note || "").toLowerCase().includes("revised"));
          if (revised) {
            chosen = revised;
            superseded = entries.find((e) => e !== revised) || null;
          } else if (entries.length > 1) {
            superseded = entries[0];
          }

          if (superseded) {
            dataNotes.push({
              type: "revised",
              label: "Revised Filing",
              text: `FY ${fy} uses revised filing ${chosen.id} (${formatINR(toINR(chosen.revenue, chosen.unit), "lakhs")} rev) instead of original ${superseded.id} (${formatINR(toINR(superseded.revenue, superseded.unit), "lakhs")} rev).`
            });
          }

          resolvedAccounts.push({
            fy,
            startYear: fyStartYear(fy),
            id: chosen.id,
            filed: chosen._iso,
            rawUnit: chosen.unit,
            rawRevenue: chosen.revenue,
            rawProfit: chosen.profit,
            revenueINR: toINR(chosen.revenue, chosen.unit),
            profitINR: toINR(chosen.profit, chosen.unit),
            isRevised: Boolean(superseded),
            superseded: superseded ? {
              id: superseded.id,
              revenueINR: toINR(superseded.revenue, superseded.unit),
              profitINR: toINR(superseded.profit, superseded.unit)
            } : null,
            unitAnomaly: false,
            displayRevenueINR: toINR(chosen.revenue, chosen.unit),
            displayProfitINR: toINR(chosen.profit, chosen.unit)
          });
        });

        resolvedAccounts.sort((a, b) => (a.startYear || 0) - (b.startYear || 0));

        // Step C: Detect 100x Unit Mismatch Anomaly (e.g., S1239 marked lakhs instead of crores)
        for (let i = 0; i < resolvedAccounts.length; i++) {
          const cur = resolvedAccounts[i];
          const prev = i > 0 ? resolvedAccounts[i - 1] : null;
          const next = i < resolvedAccounts.length - 1 ? resolvedAccounts[i + 1] : null;

          if (
            String(cur.rawUnit || "").toLowerCase() === "lakhs" &&
            cur.revenueINR > 0 &&
            prev && next &&
            prev.revenueINR > 0 && next.revenueINR > 0
          ) {
            const neighborAvg = (prev.revenueINR + next.revenueINR) / 2;
            const ratio = neighborAvg / cur.revenueINR;
            if (ratio >= 25 && ratio <= 250) {
              cur.unitAnomaly = true;
              cur.displayRevenueINR = cur.rawRevenue * 1e7; // likely crores
              cur.displayProfitINR = cur.rawProfit * 1e7;
              dataNotes.push({
                type: "anomaly",
                label: "Unit Error Flagged",
                text: `FY ${cur.fy} (${cur.id}) lists revenue as ${cur.rawRevenue} lakhs (₹${(cur.revenueINR / 1e7).toFixed(3)} Cr) between ${formatINR(prev.revenueINR, "crores")} and ${formatINR(next.revenueINR, "crores")}. Flagged as a likely "crores" unit typo and excluded from growth-rate calculations.`
              });
            }
          }
        }

        // Step D: Build continuous FY series with explicit Missing Year Gaps
        const financials = [];
        if (resolvedAccounts.length > 0) {
          const minY = resolvedAccounts[0].startYear;
          const maxY = resolvedAccounts[resolvedAccounts.length - 1].startYear;
          const byStart = new Map(resolvedAccounts.map((a) => [a.startYear, a]));

          for (let y = minY; y <= maxY; y++) {
            const fyLabel = `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
            if (byStart.has(y)) {
              financials.push(Object.assign({ missing: false }, byStart.get(y)));
            } else {
              financials.push({ fy: fyLabel, startYear: y, missing: true });
              dataNotes.push({
                type: "gap",
                label: "Missing Year",
                text: `No Accounts filing exists for FY ${fyLabel}. Left as an explicit gap on the chart rather than bridging across years.`
              });
            }
          }
        }

        // Step E: Process Loans, Governance, Share Allotments, Annual Returns -> Milestones
        const loanRegByKey = new Map();
        const anomalousRepayments = new Map();

        deduped.forEach((f) => {
          const form = String(f.form || "").toLowerCase();
          if (form === "loan registered") {
            const key = `${f.lender || "Bank"}|${f.amount_inr || 0}`;
            loanRegByKey.set(key, f);
          }
        });

        deduped.forEach((f) => {
          const form = String(f.form || "").toLowerCase();
          if (form === "loan repaid") {
            const key = `${f.lender || "Bank"}|${f.amount_inr || 0}`;
            const reg = loanRegByKey.get(key);
            if (reg && f._iso && reg._iso && f._iso < reg._iso) {
              anomalousRepayments.set(key, f);
              dataNotes.push({
                type: "anomaly",
                label: "Date Conflict",
                text: `Loan repayment ${f.id} (${f.lender}, ${formatINR(f.amount_inr)}) is dated ${f._iso}, which is before registration ${reg.id} (${reg._iso}). Flagged on the registration card instead of plotting out of order.`
              });
            }
          }
        });

        // Track directors & shareholders
        const directors = new Set();
        const annualReturns = [];
        let totalEquityRaised = 0;
        let equityEventsCount = 0;
        let totalLoansRegistered = 0;
        let incorporationYear = null;

        const sortedNonAccounts = deduped
          .filter((f) => String(f.form || "").toLowerCase() !== "accounts")
          .sort((a, b) => (a._iso || "").localeCompare(b._iso || ""));

        const milestones = [];
        const boardChangesByDate = new Map();

        sortedNonAccounts.forEach((f) => {
          const form = String(f.form || "").toLowerCase();

          if (form === "incorporation") {
            incorporationYear = f._iso ? f._iso.slice(0, 4) : null;
            (f.directors || []).forEach((d) => directors.add(d));
            milestones.push({
              date: f._iso,
              title: "Company Incorporated",
              desc: `Founded with ${formatINR(f.capital_inr, "lakhs")} initial capital. Founding directors: ${(f.directors || []).join(" & ") || "Not listed"}.`,
              dot: "dot-indigo"
            });
          } else if (form === "share allotment") {
            totalEquityRaised += f.raised_inr || 0;
            equityEventsCount++;
            const perShare = f.shares ? ` (₹${Math.round((f.raised_inr || 0) / f.shares).toLocaleString("en-IN")}/share)` : "";
            milestones.push({
              date: f._iso,
              title: `Raised ${formatINR(f.raised_inr)} Equity`,
              desc: `Allotted ${(f.shares || 0).toLocaleString("en-IN")} shares via filing ${f.id}${perShare}.`,
              dot: "dot-violet"
            });
          } else if (form === "loan registered") {
            totalLoansRegistered += f.amount_inr || 0;
            const key = `${f.lender || "Bank"}|${f.amount_inr || 0}`;
            const badRepay = anomalousRepayments.get(key);
            milestones.push({
              date: f._iso,
              title: `Registered ${formatINR(f.amount_inr)} Loan`,
              desc: `Debt facility registered with ${f.lender || "lender"} (filing ${f.id}).`,
              dot: "dot-amber",
              anomaly: badRepay
                ? `Repayment filing ${badRepay.id} exists, but its source date (${badRepay._iso}) predates registration — flagged as a source date error.`
                : null
            });
          } else if (form === "loan repaid") {
            const key = `${f.lender || "Bank"}|${f.amount_inr || 0}`;
            if (!anomalousRepayments.has(key)) {
              milestones.push({
                date: f._iso,
                title: `Repaid ${formatINR(f.amount_inr)} Loan`,
                desc: `Settled facility with ${f.lender || "lender"} (filing ${f.id}).`,
                dot: "dot-emerald"
              });
            }
          } else if (form === "director left") {
            if (f.name) directors.delete(f.name);
            const g = boardChangesByDate.get(f._iso) || { left: [], joined: [] };
            if (f.name) g.left.push(f.name);
            boardChangesByDate.set(f._iso, g);
          } else if (form === "director joined") {
            if (f.name) directors.add(f.name);
            const g = boardChangesByDate.get(f._iso) || { left: [], joined: [] };
            if (f.name) g.joined.push(f.name);
            boardChangesByDate.set(f._iso, g);
          } else if (form === "annual return") {
            annualReturns.push(f);
          }
        });

        boardChangesByDate.forEach((g, date) => {
          const parts = [];
          if (g.left.length) parts.push(`${g.left.join(", ")} stepped down`);
          if (g.joined.length) parts.push(`${g.joined.join(", ")} joined the board`);
          milestones.push({
            date,
            title: "Leadership Transition",
            desc: `${parts.join("; ")}.`,
            dot: "dot-teal"
          });
        });

        // Add meaningful shareholder change snapshot
        annualReturns.sort((a, b) => (a._iso || "").localeCompare(b._iso || ""));
        let prevSh = null;
        annualReturns.forEach((ar) => {
          if (typeof ar.shareholders === "number") {
            if (prevSh !== null && ar.shareholders !== prevSh) {
              milestones.push({
                date: ar._iso,
                title: `Shareholder Base Reached ${ar.shareholders}`,
                desc: `Annual return for FY ${ar.financial_year} confirms ${ar.shareholders} shareholders (up from ${prevSh} in prior return).`,
                dot: "dot-sky"
              });
            }
            prevSh = ar.shareholders;
          }
        });

        // Add latest verified financial milestone
        const verifiedAccounts = resolvedAccounts.filter((a) => !a.unitAnomaly);
        const firstVerified = verifiedAccounts[0] || null;
        const latestVerified = verifiedAccounts[verifiedAccounts.length - 1] || null;

        if (latestVerified) {
          const margin = latestVerified.revenueINR > 0
            ? ((latestVerified.profitINR / latestVerified.revenueINR) * 100).toFixed(1)
            : "0.0";
          milestones.push({
            date: latestVerified.filed,
            title: `Reached ${formatINR(latestVerified.revenueINR, "crores")} Revenue (FY ${latestVerified.fy})`,
            desc: `Latest audited accounts show ${formatINR(latestVerified.profitINR, "crores")} net profit (${margin}% margin).`,
            dot: "dot-emerald"
          });
        }

        milestones.sort((a, b) => (a.date || "").localeCompare(b.date || ""));

        // Check out-of-order array notice
        let outOfOrderFound = false;
        for (let i = 1; i < deduped.length; i++) {
          const prevDate = deduped[i - 1]._iso;
          const curDate = deduped[i]._iso;
          if (prevDate && curDate && curDate < prevDate) {
            outOfOrderFound = true;
            break;
          }
        }
        if (outOfOrderFound) {
          dataNotes.push({
            type: "cleaned",
            label: "Chronological Sort",
            text: "Some source filings appeared out of date order in the JSON array; timeline events are sorted strictly by parsed filing date."
          });
        }

        const latestReturn = annualReturns[annualReturns.length - 1] || null;
        const multiple = firstVerified && latestVerified && firstVerified.revenueINR > 0
          ? (latestVerified.revenueINR / firstVerified.revenueINR).toFixed(1)
          : null;

        const yearsSpan = (() => {
          const allDates = deduped.map((d) => d._iso).filter(Boolean).sort();
          if (!allDates.length) return "";
          return `${allDates[0].slice(0, 4)}–${allDates[allDates.length - 1].slice(0, 4)}`;
        })();

        const kpis = {
          latestFY: latestVerified ? latestVerified.fy : "N/A",
          latestRevINR: latestVerified ? latestVerified.revenueINR : null,
          latestProfINR: latestVerified ? latestVerified.profitINR : null,
          latestMargin: latestVerified && latestVerified.revenueINR > 0
            ? ((latestVerified.profitINR / latestVerified.revenueINR) * 100).toFixed(1)
            : null,
          growthMultiple: multiple,
          firstFY: firstVerified ? firstVerified.fy : null,
          totalEquityRaised,
          equityEventsCount,
          totalLoansRegistered,
          directors: Array.from(directors),
          latestShareholders: latestReturn ? latestReturn.shareholders : null,
          latestReturnFY: latestReturn ? latestReturn.financial_year : null,
          yearsSpan,
          incorporationYear,
          totalRawFilings: rawFilings.length
        };

        return { company, note, empty: false, financials, milestones, kpis, dataNotes };
      }

      /* =========================================================
         4. UI RENDERERS
         ========================================================= */
      const els = {
        dashboardView: document.getElementById("dashboardView"),
        emptyStateView: document.getElementById("emptyStateView"),
        emptyTitle: document.getElementById("emptyTitle"),
        emptyDesc: document.getElementById("emptyDesc"),
        activeDatasetName: document.getElementById("activeDatasetName"),
        companyName: document.getElementById("companyName"),
        heroBadges: document.getElementById("heroBadges"),
        storySummary: document.getElementById("storySummary"),
        kpiGrid: document.getElementById("kpiGrid"),
        financialChart: document.getElementById("financialChart"),
        chartScroll: document.getElementById("chartScroll"),
        scrollHint: document.getElementById("scrollHint"),
        chartTooltip: document.getElementById("chartTooltip"),
        timelineList: document.getElementById("timelineList"),
        timelineFooter: document.getElementById("timelineFooter"),
        toggleTimelineBtn: document.getElementById("toggleTimelineBtn"),
        qualityPills: document.getElementById("qualityPills"),
        qualityBody: document.getElementById("qualityBody"),
        unitLakhsBtn: document.getElementById("unitLakhsBtn"),
        unitCroresBtn: document.getElementById("unitCroresBtn"),
        jsonModalBackdrop: document.getElementById("jsonModalBackdrop"),
        jsonTextarea: document.getElementById("jsonTextarea"),
        modalError: document.getElementById("modalError"),
        fileDropzone: document.getElementById("fileDropzone"),
        jsonFileInput: document.getElementById("jsonFileInput")
      };

      function escapeHTML(str) {
        return String(str || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function renderAll(model) {
        currentModel = model;
        els.activeDatasetName.textContent = activeDatasetLabel;

        if (model.empty) {
          els.dashboardView.classList.add("hidden");
          els.emptyStateView.classList.remove("hidden");
          els.emptyTitle.textContent = `No Filings Found for ${model.company}`;
          els.emptyDesc.textContent = "This JSON file contains an empty filings array, so there are no financial records or milestones to visualize yet. Load another file or switch back to the default company.";
          return;
        }

        els.emptyStateView.classList.add("hidden");
        els.dashboardView.classList.remove("hidden");

        renderHero(model);
        renderKPIs(model);
        renderChart(model);
        renderTimeline(model);
        renderQualityDrawer(model);
      }

      function renderHero(model) {
        const k = model.kpis;
        els.companyName.textContent = model.company;

        const badges = [];
        if (k.yearsSpan) badges.push(`<span class="hero-badge">&#128197; ${escapeHTML(k.yearsSpan)}</span>`);
        badges.push(`<span class="hero-badge">&#128196; ${k.totalRawFilings} Source Filings</span>`);
        if (model.note) badges.push(`<span class="hero-badge">&#8505; ${escapeHTML(model.note)}</span>`);

        const anomalyCount = model.dataNotes.filter((n) => n.type === "anomaly").length;
        if (anomalyCount > 0) {
          badges.push(`<span class="hero-badge warn">&#9888; ${anomalyCount} Source Anomal${anomalyCount === 1 ? "y" : "ies"} Flagged</span>`);
        }
        els.heroBadges.innerHTML = badges.join("");

        const parts = [];
        if (k.incorporationYear) {
          parts.push(`Incorporated in ${k.incorporationYear}`);
        } else {
          parts.push("Across its available filings");
        }
        if (k.latestRevINR !== null) {
          const multText = k.growthMultiple ? ` (~${k.growthMultiple}x since FY ${k.firstFY})` : "";
          parts.push(`the company scaled to ${formatINR(k.latestRevINR, "crores")} in revenue${multText}`);
        }
        if (k.latestProfINR !== null && k.latestMargin !== null) {
          parts.push(`posting ${formatINR(k.latestProfINR, "crores")} in net profit (${k.latestMargin}% margin) in FY ${k.latestFY}.`);
        } else {
          parts.push("with clean, audit-ready data normalization applied below.");
        }
        els.storySummary.textContent = parts.join(", ").replace(", posting", " while posting");
      }

      function renderKPIs(model) {
        const k = model.kpis;
        const cards = [
          {
            cls: "indigo",
            label: `Revenue (FY ${k.latestFY})`,
            icon: "&#128200;",
            value: k.latestRevINR !== null ? formatINR(k.latestRevINR, "crores") : "N/A",
            sub: k.growthMultiple ? `${k.growthMultiple}x growth since FY ${k.firstFY}` : "Latest verified audited accounts"
          },
          {
            cls: "emerald",
            label: `Net Profit (FY ${k.latestFY})`,
            icon: "&#128176;",
            value: k.latestProfINR !== null ? formatINR(k.latestProfINR, "crores") : "N/A",
            sub: k.latestMargin !== null ? `${k.latestMargin}% net profit margin` : "Profit margin unavailable"
          },
          {
            cls: "violet",
            label: "Capital & Debt",
            icon: "&#127974;",
            value: k.totalEquityRaised > 0 ? formatINR(k.totalEquityRaised) : (k.totalLoansRegistered > 0 ? formatINR(k.totalLoansRegistered) : "Bootstrapped"),
            sub: [
              k.totalEquityRaised > 0 ? `${k.equityEventsCount} equity round${k.equityEventsCount > 1 ? "s" : ""}` : null,
              k.totalLoansRegistered > 0 ? `${formatINR(k.totalLoansRegistered)} bank loan` : null
            ].filter(Boolean).join(" · ") || "No external funding filings"
          },
          {
            cls: "amber",
            label: "Board & Ownership",
            icon: "&#128101;",
            value: k.directors.length ? `${k.directors.length} Director${k.directors.length > 1 ? "s" : ""}` : "Not listed",
            sub: [
              k.directors.length ? k.directors.join(", ") : null,
              k.latestShareholders !== null ? `${k.latestShareholders} shareholders (FY ${k.latestReturnFY})` : null
            ].filter(Boolean).join(" · ") || "No governance filings"
          }
        ];

        els.kpiGrid.innerHTML = cards.map((c) => `
          <article class="kpi-card ${c.cls}">
            <div class="kpi-top">
              <span class="kpi-label">${escapeHTML(c.label)}</span>
              <span class="kpi-icon" aria-hidden="true">${c.icon}</span>
            </div>
            <div class="kpi-value">${escapeHTML(c.value)}</div>
            <div class="kpi-sub">${escapeHTML(c.sub)}</div>
          </article>
        `).join("");
      }

      function renderChart(model) {
        const svg = els.financialChart;
        const rows = model.financials;

        if (!rows.length) {
          svg.setAttribute("width", "100%");
          svg.setAttribute("viewBox", "0 0 600 200");
          svg.innerHTML = `<text x="300" y="100" text-anchor="middle" fill="#64748b" font-size="14" font-weight="600">No Accounts filings found in this JSON.</text>`;
          els.scrollHint.classList.remove("show");
          return;
        }

        const divisor = activeUnit === "crores" ? 1e7 : 1e5;
        const unitShort = activeUnit === "crores" ? "Cr" : "L";

        const containerWidth = Math.max(els.chartScroll.clientWidth || 720, 320);
        const minSlotWidth = rows.length > 10 ? 74 : 84;
        const padLeft = 64;
        const padRight = 24;
        const padTop = 34;
        const padBottom = 46;
        const svgWidth = Math.max(containerWidth, padLeft + padRight + rows.length * minSlotWidth);
        const svgHeight = 330;
        const plotW = svgWidth - padLeft - padRight;
        const plotH = svgHeight - padTop - padBottom;

        els.scrollHint.classList.toggle("show", svgWidth > containerWidth + 12);

        // Compute min/max across display values
        let maxVal = 0;
        let minVal = 0;
        rows.forEach((r) => {
          if (r.missing) return;
          const rev = (r.displayRevenueINR || 0) / divisor;
          const prof = (r.displayProfitINR || 0) / divisor;
          maxVal = Math.max(maxVal, rev, prof);
          minVal = Math.min(minVal, prof, 0);
        });

        if (maxVal === 0 && minVal === 0) maxVal = 10;
        maxVal = maxVal * 1.16;
        minVal = minVal < 0 ? minVal * 1.25 : 0;
        const range = maxVal - minVal;

        const yOf = (val) => padTop + ((maxVal - val) / range) * plotH;
        const zeroY = yOf(0);
        const slotW = plotW / rows.length;
        const barW = Math.min(26, Math.max(12, slotW * 0.28));
        const barGap = 4;

        // Gridlines (5 ticks)
        const ticks = 5;
        let gridMarkup = "";
        for (let t = 0; t <= ticks; t++) {
          const val = minVal + (range * t) / ticks;
          const y = yOf(val);
          const isZero = Math.abs(val) < range * 0.03;
          const label = Math.abs(val) < 0.05 ? "0" : (activeUnit === "crores" ? val.toFixed(1) : Math.round(val).toLocaleString("en-IN"));
          gridMarkup += `
            <line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${svgWidth - padRight}" y2="${y.toFixed(1)}"
                  stroke="${isZero ? "#94a3b8" : "#e2e8f0"}" stroke-width="${isZero ? "1.5" : "1"}"
                  stroke-dasharray="${isZero ? "" : "4 4"}" />
            <text x="${padLeft - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="11" font-weight="600">${label}</text>
          `;
        }

        // Always draw crisp zero line
        gridMarkup += `<line x1="${padLeft}" y1="${zeroY.toFixed(1)}" x2="${svgWidth - padRight}" y2="${zeroY.toFixed(1)}" stroke="#64748b" stroke-width="1.5" />`;

        // Bars
        let barsMarkup = "";
        rows.forEach((r, idx) => {
          const cx = padLeft + idx * slotW + slotW / 2;

          if (r.missing) {
            const boxW = Math.min(54, slotW - 14);
            const boxH = Math.max(36, zeroY - padTop - 16);
            barsMarkup += `
              <g class="chart-bar-group" data-idx="${idx}">
                <rect class="bar-hit-bg" x="${(cx - slotW / 2 + 2).toFixed(1)}" y="${padTop}" width="${(slotW - 4).toFixed(1)}" height="${plotH}" rx="8" fill="transparent" />
                <rect x="${(cx - boxW / 2).toFixed(1)}" y="${(zeroY - Math.min(boxH, 110)).toFixed(1)}" width="${boxW.toFixed(1)}" height="${Math.min(boxH, 110).toFixed(1)}"
                      rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5 4" />
                <text x="${cx.toFixed(1)}" y="${(zeroY - Math.min(boxH, 110) / 2 + 4).toFixed(1)}" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="700">No filing</text>
                <text x="${cx.toFixed(1)}" y="${svgHeight - 16}" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="600">${escapeHTML(r.fy)}</text>
              </g>
            `;
            return;
          }

          const revVal = (r.displayRevenueINR || 0) / divisor;
          const profVal = (r.displayProfitINR || 0) / divisor;

          const revTop = yOf(Math.max(revVal, 0));
          const revH = Math.max(2, Math.abs(zeroY - revTop));

          const profTop = profVal >= 0 ? yOf(profVal) : zeroY;
          const profH = Math.max(2, Math.abs(yOf(profVal) - zeroY));

          const revX = cx - barW - barGap / 2;
          const profX = cx + barGap / 2;

          const revFill = r.unitAnomaly ? "url(#flagStripe)" : "url(#revGrad)";
          const revStroke = r.unitAnomaly ? "#d97706" : "none";
          const profFill = r.unitAnomaly
            ? "url(#flagStripeSoft)"
            : (profVal >= 0 ? "url(#profGrad)" : "url(#lossGrad)");
          const profStroke = r.unitAnomaly ? "#d97706" : "none";

          let topBadge = "";
          if (r.unitAnomaly) {
            topBadge = `<text x="${cx.toFixed(1)}" y="${Math.max(16, revTop - 8).toFixed(1)}" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="800">&#9888; Unit?</text>`;
          } else if (r.isRevised) {
            topBadge = `<text x="${cx.toFixed(1)}" y="${Math.max(16, revTop - 8).toFixed(1)}" text-anchor="middle" fill="#4f46e5" font-size="10" font-weight="800">Revised</text>`;
          }

          barsMarkup += `
            <g class="chart-bar-group" data-idx="${idx}" tabindex="0" aria-label="FY ${escapeHTML(r.fy)}">
              <rect class="bar-hit-bg" x="${(cx - slotW / 2 + 2).toFixed(1)}" y="${padTop}" width="${(slotW - 4).toFixed(1)}" height="${plotH}" rx="8" fill="transparent" />
              <rect x="${revX.toFixed(1)}" y="${revTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${revH.toFixed(1)}"
                    rx="5" fill="${revFill}" stroke="${revStroke}" stroke-width="${r.unitAnomaly ? "1.4" : "0"}" />
              <rect x="${profX.toFixed(1)}" y="${profTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${profH.toFixed(1)}"
                    rx="5" fill="${profFill}" stroke="${profStroke}" stroke-width="${r.unitAnomaly ? "1.4" : "0"}" />
              ${topBadge}
              <text x="${cx.toFixed(1)}" y="${svgHeight - 16}" text-anchor="middle" fill="${r.unitAnomaly ? "#b45309" : "#334155"}" font-size="11" font-weight="700">${escapeHTML(r.fy)}</text>
            </g>
          `;
        });

        svg.setAttribute("width", String(svgWidth));
        svg.setAttribute("height", String(svgHeight));
        svg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);

        svg.innerHTML = `
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#6366f1" />
              <stop offset="100%" stop-color="#4338ca" />
            </linearGradient>
            <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" />
              <stop offset="100%" stop-color="#059669" />
            </linearGradient>
            <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fb7185" />
              <stop offset="100%" stop-color="#e11d48" />
            </linearGradient>
            <pattern id="flagStripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#fef3c7" />
              <rect width="4" height="8" fill="#f59e0b" />
            </pattern>
            <pattern id="flagStripeSoft" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#fffbeb" />
              <rect width="3.5" height="8" fill="#fbbf24" />
            </pattern>
          </defs>
          <text x="14" y="18" fill="#64748b" font-size="11" font-weight="700">₹ ${unitShort}</text>
          ${gridMarkup}
          ${barsMarkup}
        `;

        // Attach hover & click/tap tooltip handlers
        svg.querySelectorAll(".chart-bar-group").forEach((group) => {
          const idx = Number(group.getAttribute("data-idx"));
          const row = rows[idx];

          const showTip = (evt) => {
            renderTooltipContent(row);
            positionTooltip(evt);
            els.chartTooltip.classList.add("visible");
          };

          group.addEventListener("mouseenter", showTip);
          group.addEventListener("mousemove", positionTooltip);
          group.addEventListener("mouseleave", hideTooltip);
          group.addEventListener("click", (evt) => {
            evt.stopPropagation();
            showTip(evt);
          });
          group.addEventListener("focus", () => {
            const rect = group.getBoundingClientRect();
            renderTooltipContent(row);
            positionTooltip({ clientX: rect.left + rect.width / 2, clientY: rect.top + 20 });
            els.chartTooltip.classList.add("visible");
          });
          group.addEventListener("blur", hideTooltip);
        });
      }

      function renderTooltipContent(row) {
        if (row.missing) {
          els.chartTooltip.innerHTML = `
            <div class="tt-title">FY ${escapeHTML(row.fy)} — Missing Filing</div>
            <div>No Accounts record exists in the JSON for this financial year. Displayed as an explicit gap.</div>
          `;
          return;
        }

        const margin = row.displayRevenueINR > 0
          ? `${((row.displayProfitINR / row.displayRevenueINR) * 100).toFixed(1)}%`
          : "N/A";

        let extraNote = "";
        if (row.unitAnomaly) {
          extraNote = `<div class="tt-note">&#9888; Source filing (${escapeHTML(row.id)}) lists <strong>${row.rawRevenue} lakhs</strong> &amp; <strong>${row.rawProfit} lakhs</strong>. Shown at likely crore scale (${formatINR(row.displayRevenueINR, activeUnit)} / ${formatINR(row.displayProfitINR, activeUnit)}) with a warning flag.</div>`;
        } else if (row.isRevised && row.superseded) {
          extraNote = `<div class="tt-note">&#8505; Revised filing (${escapeHTML(row.id)}) supersedes ${escapeHTML(row.superseded.id)} (${formatINR(row.superseded.revenueINR, activeUnit)} rev / ${formatINR(row.superseded.profitINR, activeUnit)} profit).</div>`;
        }

        els.chartTooltip.innerHTML = `
          <div class="tt-title">FY ${escapeHTML(row.fy)} &middot; ${escapeHTML(row.id)}</div>
          <div class="tt-row"><span>Revenue:</span><strong>${formatINR(row.displayRevenueINR, activeUnit)}</strong></div>
          <div class="tt-row"><span>Net Profit:</span><strong>${formatINR(row.displayProfitINR, activeUnit)}</strong></div>
          <div class="tt-row"><span>Net Margin:</span><strong>${margin}</strong></div>
          <div class="tt-row"><span>Filed On:</span><span>${formatShortDate(row.filed)}</span></div>
          ${extraNote}
        `;
      }

      function positionTooltip(evt) {
        const tt = els.chartTooltip;
        const margin = 14;
        const w = tt.offsetWidth || 250;
        const h = tt.offsetHeight || 110;
        let x = evt.clientX + margin;
        let y = evt.clientY - h / 2;

        if (x + w > window.innerWidth - 10) {
          x = Math.max(10, evt.clientX - w - margin);
        }
        if (y < 10) y = 10;
        if (y + h > window.innerHeight - 10) {
          y = window.innerHeight - h - 10;
        }
        tt.style.left = `${x}px`;
        tt.style.top = `${y}px`;
      }

      function hideTooltip() {
        els.chartTooltip.classList.remove("visible");
      }

      function renderTimeline(model) {
        const items = model.milestones;
        const maxCompact = 7;
        const isLong = items.length > maxCompact;
        const visible = isLong && !showAllMilestones ? items.slice(0, maxCompact) : items;

        els.timelineList.innerHTML = visible.map((m) => `
          <article class="timeline-item">
            <span class="timeline-dot ${m.dot}" aria-hidden="true"></span>
            <div class="tl-head">
              <span class="tl-title">${escapeHTML(m.title)}</span>
              <span class="tl-date">${formatShortDate(m.date)}</span>
            </div>
            <p class="tl-desc">${escapeHTML(m.desc)}</p>
            ${m.anomaly ? `<div class="anomaly-pill">&#9888; ${escapeHTML(m.anomaly)}</div>` : ""}
          </article>
        `).join("");

        if (isLong) {
          els.timelineFooter.classList.remove("hidden");
          els.toggleTimelineBtn.textContent = showAllMilestones
            ? `Show fewer milestones`
            : `Show all ${items.length} milestones`;
        } else {
          els.timelineFooter.classList.add("hidden");
        }
      }

      function renderQualityDrawer(model) {
        const notes = model.dataNotes;
        const cleanedCount = notes.filter((n) => n.type === "cleaned" || n.type === "revised").length;
        const gapCount = notes.filter((n) => n.type === "gap").length;
        const anomalyCount = notes.filter((n) => n.type === "anomaly").length;

        const pills = [];
        if (cleanedCount) pills.push(`<span class="q-pill cleaned">${cleanedCount} cleaned</span>`);
        if (gapCount) pills.push(`<span class="q-pill gap">${gapCount} gap${gapCount > 1 ? "s" : ""}</span>`);
        if (anomalyCount) pills.push(`<span class="q-pill anomaly">${anomalyCount} flagged</span>`);
        if (!pills.length) pills.push(`<span class="q-pill cleaned">All clean</span>`);
        els.qualityPills.innerHTML = pills.join("");

        if (!notes.length) {
          els.qualityBody.innerHTML = `<div class="note-row"><span class="note-tag cleaned">Clean</span><span>No duplicates, missing years, or source anomalies were detected in this dataset.</span></div>`;
          return;
        }

        els.qualityBody.innerHTML = notes.map((n) => `
          <div class="note-row">
            <span class="note-tag ${n.type}">${escapeHTML(n.label)}</span>
            <span>${escapeHTML(n.text)}</span>
          </div>
        `).join("");
      }

      /* =========================================================
         5. MODAL & TEST PRESETS LOGIC
         ========================================================= */
      function openModal() {
        els.jsonTextarea.value = JSON.stringify(activeRawData, null, 2);
        hideModalError();
        els.jsonModalBackdrop.classList.add("open");
        els.jsonTextarea.focus();
      }

      function closeModal() {
        els.jsonModalBackdrop.classList.remove("open");
        hideModalError();
      }

      function showModalError(msg) {
        els.modalError.textContent = msg;
        els.modalError.classList.add("show");
      }

      function hideModalError() {
        els.modalError.textContent = "";
        els.modalError.classList.remove("show");
      }

      function parseAndApplyJSON(rawText, label) {
        hideModalError();
        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch (err) {
          showModalError(`Invalid JSON syntax: ${err.message}`);
          return false;
        }

        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          showModalError('Invalid structure: root JSON value must be an object with a "filings" array.');
          return false;
        }

        if (!Array.isArray(parsed.filings)) {
          showModalError('Missing "filings" array: expected { "company": "...", "filings": [...] }.');
          return false;
        }

        activeRawData = parsed;
        activeDatasetLabel = label || parsed.company || "Custom JSON";
        showAllMilestones = false;
        const model = processFilings(activeRawData);
        renderAll(model);
        closeModal();
        return true;
      }

      function handleFileUpload(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = String(e.target.result || "");
          els.jsonTextarea.value = text;
          parseAndApplyJSON(text, file.name);
        };
        reader.onerror = () => {
          showModalError("Could not read the selected file. Please try again.");
        };
        reader.readAsText(file);
      }

      /* =========================================================
         6. EVENT LISTENERS
         ========================================================= */
      document.getElementById("openModalBtn").addEventListener("click", openModal);
      document.getElementById("emptyOpenModalBtn").addEventListener("click", openModal);
      document.getElementById("closeModalBtn").addEventListener("click", closeModal);

      els.jsonModalBackdrop.addEventListener("click", (e) => {
        if (e.target === els.jsonModalBackdrop) closeModal();
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && els.jsonModalBackdrop.classList.contains("open")) {
          closeModal();
        }
      });

      document.addEventListener("click", hideTooltip);

      // Unit toggles
      function setUnit(unit) {
        activeUnit = unit;
        els.unitLakhsBtn.classList.toggle("active", unit === "lakhs");
        els.unitCroresBtn.classList.toggle("active", unit === "crores");
        if (currentModel && !currentModel.empty) {
          renderChart(currentModel);
        }
      }

      els.unitLakhsBtn.addEventListener("click", () => setUnit("lakhs"));
      els.unitCroresBtn.addEventListener("click", () => setUnit("crores"));

      // Timeline expand/collapse
      els.toggleTimelineBtn.addEventListener("click", () => {
        showAllMilestones = !showAllMilestones;
        if (currentModel) renderTimeline(currentModel);
      });

      // Presets
      document.getElementById("presetDefaultBtn").addEventListener("click", () => {
        const text = JSON.stringify(DEFAULT_DATA, null, 2);
        els.jsonTextarea.value = text;
        parseAndApplyJSON(text, "Tarangini Packaging (Default)");
      });

      document.getElementById("presetEmptyBtn").addEventListener("click", () => {
        const text = JSON.stringify(EMPTY_PRESET, null, 2);
        els.jsonTextarea.value = text;
        parseAndApplyJSON(text, "Empty State Preset");
      });

      document.getElementById("presetInvalidBtn").addEventListener("click", () => {
        els.jsonTextarea.value = INVALID_PRESET_TEXT;
        parseAndApplyJSON(INVALID_PRESET_TEXT, "Invalid JSON Test");
      });

      document.getElementById("presetLongBtn").addEventListener("click", () => {
        const longData = buildLongDataPreset();
        const text = JSON.stringify(longData, null, 2);
        els.jsonTextarea.value = text;
        parseAndApplyJSON(text, "Long Data (20 Years)");
      });

      document.getElementById("resetDefaultBtn").addEventListener("click", () => {
        const text = JSON.stringify(DEFAULT_DATA, null, 2);
        els.jsonTextarea.value = text;
        parseAndApplyJSON(text, "Tarangini Packaging (Default)");
      });

      document.getElementById("emptyLoadDefaultBtn").addEventListener("click", () => {
        activeRawData = DEFAULT_DATA;
        activeDatasetLabel = "Tarangini Packaging (Default)";
        showAllMilestones = false;
        renderAll(processFilings(activeRawData));
      });

      document.getElementById("applyJsonBtn").addEventListener("click", () => {
        parseAndApplyJSON(els.jsonTextarea.value, "Custom Pasted JSON");
      });

      // File Upload + Drag & Drop
      els.fileDropzone.addEventListener("click", () => els.jsonFileInput.click());
      els.fileDropzone.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          els.jsonFileInput.click();
        }
      });

      els.jsonFileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFileUpload(e.target.files[0]);
          e.target.value = "";
        }
      });

      els.fileDropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        els.fileDropzone.classList.add("dragover");
      });
      els.fileDropzone.addEventListener("dragleave", () => {
        els.fileDropzone.classList.remove("dragover");
      });
      els.fileDropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        els.fileDropzone.classList.remove("dragover");
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFileUpload(e.dataTransfer.files[0]);
        }
      });

      // Re-render chart cleanly on viewport resize
      let resizeTimer = null;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (currentModel && !currentModel.empty) {
            renderChart(currentModel);
          }
        }, 120);
      });

      /* =========================================================
         7. INITIAL BOOT
         ========================================================= */
      renderAll(processFilings(DEFAULT_DATA));
    })();
  </script>
</body>
</html>
```

I've built the responsive, single-file HTML/CSS/JavaScript web page for Tarangini Packaging Private Limited—ready to drop straight onto GitHub Pages as `index.html`. It cleans duplicates, revisions, and mixed units automatically, leaves an explicit gap for missing FY 2020–21, and flags both the FY 2023–24 unit error (`S1239`) and the pre-registration loan repayment date (`S1190`) in the chart, timeline, and collapsible data-quality drawer. Click **Test / Load JSON** in the top right to upload a `.json` file, paste custom JSON, or try the built-in **Empty State**, **Invalid JSON**, and **Long Data (20 Yrs)** presets.

## User:

> 12/29/2026 16:45:36

ok its seem to look good , now send the zip file

## Gemini:

> 12/29/2026 16:45:36 · Neon

> **Provided the requested repository zip file.**
>
> Reading your synchronized tarangini story html file
>
> Structuring your HTML file into a zip package for GitHub Pages deployment
>
> Packaging HTML, CSS, JS, and JSON into zip archive
>
> Verifying JavaScript syntax and zip archive size
>
> Sharing the downloadable GitHub Pages zip archive
>
> Mapping out your filings app structure from the zip archive

I've packaged your latest version into a GitHub Pages-ready zip archive.

[file-tag: tarangini-filings-story.zip]

Unzip it to get `index.html`, `styles.css`, `app.js`, `filings.json`, and a quick `README.md`—just push those files to your repository root and enable GitHub Pages in **Settings → Pages**.

## User:

> 12/29/2026 16:51:41

- [Screenshot (228).jpg](https://lh3.googleusercontent.com/gg/AATV_T6uwG87N_eNDEbtmBW9u5BiU7WoxxNHVm0LHzBIs-jBRNK_0zqzux0dNOIBbtZltXr_2TXqwCMZzaf56L33xa-5kHF92szAMAQe1Qp6mFwy3iyZkl64W4RcN71RMhDwW4s9MyfoH990Xxsb8GNgkZnJ1jeTBoCSvKKyRaWXqBh9r6bMdxnqWoY8IwoMfxsPpiF_22DnrPwz9pZ7AmjkvpU0tR6FDWBSMVovK3SCO_EnoHF_lcekY8dCHo3l22DnNiQ2Oq3Rj0TyNGtXtEwfR_uM-0sFSUcKDRQ) (image/jpeg)

for this purpose add a subfolder  for requirement of 
Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. 
create ai-chats in that add markdown file.md . 
and then send the updated zip

## Gemini:

> 12/29/2026 16:51:41 · Neon

> **Created ai-chats folder and added placeholder documentation.**
>
> Inspecting your uploaded screenshot for point three of the FileSure project
>
> Adding ai-chats subfolder and rebuilding zip archive
>
> Sharing the updated GitHub Pages zip archive
>
> Drafting your response around tarangini-filings-story.zip

I've added the `ai-chats/` folder with a placeholder `gemini-chat.md` file and rebuilt the zip archive.

[file-tag: tarangini-filings-story.zip]

One important heads-up from your screenshot: the instructions explicitly state **"Don't ask the AI to write out the chat for you: that is a rewrite, not the chat."** Before pushing to GitHub, replace `ai-chats/gemini-chat.md` with the real, unedited `.md` export(s) of every AI chat you used (using a browser chat-export extension) and verify that all of your own messages appear in full.

Powered by Gemini Exporter (https://www.ai-chat-exporter.com)
