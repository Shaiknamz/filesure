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
