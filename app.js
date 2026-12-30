(() => {
  "use strict";

  const config = window.PORTAL_CONFIG;
  if (!config) return;

  const SESSION_UNLOCK_KEY = "pelayanan707_pin_unlocked";
  const TV_MODE_KEY = "pelayanan707_tv_mode";
  const MONTHLY_SCHEDULE_KEY = "pelayanan707_monthly_schedule";
  const PENERIMAAN_LOCAL_KEY = "pelayanan707_penerimaan_local";
  const CLOUD_SESSION_KEY = "pelayanan707_sb_session";

  // Elemen DOM utama
  const el = {
    appTitle: document.getElementById("app-title"),
    appSubtitle: document.getElementById("app-subtitle"),
    liveDate: document.getElementById("live-date"),
    liveTime: document.getElementById("live-time"),
    tvToggle: document.getElementById("tv-mode-toggle"),
    tvLabel: document.getElementById("tv-mode-label"),
    searchInput: document.getElementById("quick-search"),
    clearSearch: document.getElementById("clear-search"),
    searchStatus: document.getElementById("search-status"),
    quickArResults: document.getElementById("quick-ar-results"),
    piketHeading: document.getElementById("piket-heading"),
    piketSubtitle: document.getElementById("piket-subtitle"),
    cloudSyncPill: document.getElementById("cloud-sync-pill"),
    piketJadwalLink: document.getElementById("piket-jadwal-link"),
    piketGrid: document.getElementById("piket-grid"),
    editPiketBtn: document.getElementById("edit-piket-btn"),
    piketDialog: document.getElementById("piket-dialog"),
    closePiketBtn: document.getElementById("close-piket-btn"),
    cloudAuthBar: document.getElementById("cloud-auth-bar"),
    cloudAuthLabel: document.getElementById("cloud-auth-label"),
    cloudToggleLoginBtn: document.getElementById("cloud-toggle-login-btn"),
    cloudLogoutBtn: document.getElementById("cloud-logout-btn"),
    cloudLoginForm: document.getElementById("cloud-login-form"),
    cloudEmail: document.getElementById("cloud-email"),
    cloudPassword: document.getElementById("cloud-password"),
    cloudLoginSubmit: document.getElementById("cloud-login-submit"),
    resetPiketBtn: document.getElementById("reset-piket-btn"),
    monthlyStatusText: document.getElementById("monthly-status-text"),
    scheduleFileInput: document.getElementById("schedule-file-input"),
    downloadTemplateBtn: document.getElementById("download-template-btn"),
    piketTabs: Array.from(document.querySelectorAll(".piket-tab")),
    piketPanels: Array.from(document.querySelectorAll(".piket-panel")),
    swapDateA: document.getElementById("swap-date-a"),
    swapDateB: document.getElementById("swap-date-b"),
    swapPreviewA: document.getElementById("swap-preview-a"),
    swapPreviewB: document.getElementById("swap-preview-b"),
    swapSummaryBox: document.getElementById("swap-summary-box"),
    confirmSwapBtn: document.getElementById("confirm-swap-btn"),
    editPrevDay: document.getElementById("edit-prev-day"),
    editNextDay: document.getElementById("edit-next-day"),
    editDatePicker: document.getElementById("edit-date-picker"),
    editDateLabel: document.getElementById("edit-date-label"),
    chipEditorGrid: document.getElementById("chip-editor-grid"),
    officerSuggestions: document.getElementById("officer-suggestions"),
    penerimaanHeading: document.getElementById("penerimaan-heading"),
    penerimaanDateTitle: document.getElementById("penerimaan-date-title"),
    penerimaanCloudPill: document.getElementById("penerimaan-cloud-pill"),
    editPenerimaanBtn: document.getElementById("edit-penerimaan-btn"),
    penerimaanDialog: document.getElementById("penerimaan-dialog"),
    penerimaanForm: document.getElementById("penerimaan-form"),
    closePenerimaanBtn: document.getElementById("close-penerimaan-btn"),
    resetPenerimaanBtn: document.getElementById("reset-penerimaan-btn"),
    inPenTarget: document.getElementById("in-pen-target"),
    inPenRealisasi: document.getElementById("in-pen-realisasi"),
    inPenPrognosa: document.getElementById("in-pen-prognosa"),
    inPenKppBruto: document.getElementById("in-pen-kpp-bruto"),
    inPenKppNeto: document.getElementById("in-pen-kpp-neto"),
    inPenKanwil: document.getElementById("in-pen-kanwil"),
    inPenKanwilBruto: document.getElementById("in-pen-kanwil-bruto"),
    inPenKanwilNeto: document.getElementById("in-pen-kanwil-neto"),
    inPenNasional: document.getElementById("in-pen-nasional"),
    inPenNasionalBruto: document.getElementById("in-pen-nasional-bruto"),
    inPenNasionalNeto: document.getElementById("in-pen-nasional-neto"),
    inPenRankKanwil: document.getElementById("in-pen-rank-kanwil"),
    inPenRankNasional: document.getElementById("in-pen-rank-nasional"),
    inPenDateTitle: document.getElementById("in-pen-date-title"),
    inPenRealisasiLabel: document.getElementById("in-pen-realisasi-label"),
    inPenSource: document.getElementById("in-pen-source"),
    penerimaanCalcPreview: document.getElementById("penerimaan-calc-preview"),
    kpiStatusChip: document.getElementById("kpi-status-chip"),
    kpiCapaianPct: document.getElementById("kpi-capaian-pct"),
    kpiKppBrutoBox: document.getElementById("kpi-kpp-bruto-box"),
    kpiKppBruto: document.getElementById("kpi-kpp-bruto"),
    kpiKppNetoBox: document.getElementById("kpi-kpp-neto-box"),
    kpiKppNeto: document.getElementById("kpi-kpp-neto"),
    kpiProgressbar: document.getElementById("kpi-progressbar"),
    kpiProgressFill: document.getElementById("kpi-progress-fill"),
    kpiPrognosaMarker: document.getElementById("kpi-prognosa-marker"),
    kpiPrognosaLegend: document.getElementById("kpi-prognosa-legend"),
    kpiKanwilPct: document.getElementById("kpi-kanwil-pct"),
    kpiKanwilBruto: document.getElementById("kpi-kanwil-bruto"),
    kpiKanwilNeto: document.getElementById("kpi-kanwil-neto"),
    kpiRankKanwil: document.getElementById("kpi-rank-kanwil"),
    kpiNasionalPct: document.getElementById("kpi-nasional-pct"),
    kpiNasionalBruto: document.getElementById("kpi-nasional-bruto"),
    kpiNasionalNeto: document.getElementById("kpi-nasional-neto"),
    kpiRankNasional: document.getElementById("kpi-rank-nasional"),
    kpiTargetShort: document.getElementById("kpi-target-short"),
    kpiTargetFull: document.getElementById("kpi-target-full"),
    kpiRealisasiLabel: document.getElementById("kpi-realisasi-label"),
    kpiRealisasiShort: document.getElementById("kpi-realisasi-short"),
    kpiRealisasiFull: document.getElementById("kpi-realisasi-full"),
    kpiPrognosaLabel: document.getElementById("kpi-prognosa-label"),
    kpiPrognosaShort: document.getElementById("kpi-prognosa-short"),
    kpiPrognosaFull: document.getElementById("kpi-prognosa-full"),
    kpiKebutuhanShort: document.getElementById("kpi-kebutuhan-short"),
    kpiKebutuhanFull: document.getElementById("kpi-kebutuhan-full"),
    kpiSourceText: document.getElementById("kpi-source-text"),
    kpiSloganRibbon: document.getElementById("kpi-slogan-ribbon"),
    menuGroups: document.getElementById("menu-groups"),
    menuEmpty: document.getElementById("menu-empty"),
    arFilters: document.getElementById("ar-filters"),
    arGrid: document.getElementById("ar-grid"),
    arEmpty: document.getElementById("ar-empty"),
    faqFilters: document.getElementById("faq-filters"),
    faqList: document.getElementById("faq-list"),
    faqEmpty: document.getElementById("faq-empty"),
    pinDialog: document.getElementById("pin-dialog"),
    pinForm: document.getElementById("pin-form"),
    pinInput: document.getElementById("pin-input"),
    pinError: document.getElementById("pin-error"),
    pinHint: document.getElementById("pin-hint"),
    lockAgainBtn: document.getElementById("lock-again-btn"),
    toast: document.getElementById("toast")
  };

  let activeArUnit = "Semua";
  let activeFaqCategory = "Semua";
  let toastTimer = null;

  // ==========================================================================
  // INISIALISASI IDENTITAS PORTAL
  // ==========================================================================
  function initHeader() {
    el.appTitle.textContent = config.appName;
    el.appSubtitle.textContent = config.appSubtitle;
  }

  // ==========================================================================
  // JAM & TANGGAL REAL-TIME (FORMAT INDONESIA)
  // ==========================================================================
  const dateFmt = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const timeFmt = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  function updateClock() {
    const now = new Date();
    el.liveDate.textContent = dateFmt.format(now);
    el.liveTime.textContent = timeFmt.format(now).replaceAll(".", ":");
    el.liveTime.setAttribute("datetime", now.toISOString());
  }

  // ==========================================================================
  // MODE TV (MONITOR RUANG PELAYANAN)
  // ==========================================================================
  function applyTvMode(enabled) {
    document.body.classList.toggle("tv-mode", enabled);
    el.tvToggle.setAttribute("aria-pressed", String(enabled));
    el.tvLabel.textContent = enabled ? "Keluar Mode TV" : "Mode TV";
    try {
      localStorage.setItem(TV_MODE_KEY, enabled ? "1" : "0");
    } catch (_) {
      // Abaikan jika storage diblokir
    }
  }

  function initTvMode() {
    let saved = false;
    try {
      saved = localStorage.getItem(TV_MODE_KEY) === "1";
    } catch (_) {
      saved = false;
    }
    applyTvMode(saved);

    el.tvToggle.addEventListener("click", () => {
      const next = !document.body.classList.contains("tv-mode");
      applyTvMode(next);
    });
  }

  // ==========================================================================
  // RENDER PETUGAS TPT & HELPDESK HARI INI (SESI PAGI & SESI SIANG)
  // ==========================================================================
  function createRoleBox(title, list) {
    const box = document.createElement("div");
    box.className = "piket-role-box";

    const h4 = document.createElement("h4");
    h4.textContent = title;

    const ul = document.createElement("ul");
    ul.className = "piket-role-list";
    (list || []).forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      ul.appendChild(li);
    });

    box.append(h4, ul);
    return box;
  }

  function renderPiketCards(piket, sesiPagiData, sesiSiangData) {
    const currentHour = new Date().getHours();
    const sessions = [
      { ...piket.sesiPagi, ...sesiPagiData },
      { ...piket.sesiSiang, ...sesiSiangData }
    ].filter((s) => s && s.label);

    el.piketGrid.replaceChildren();

    sessions.forEach((session) => {
      const isActive = currentHour >= session.startHour && currentHour < session.endHour;

      const card = document.createElement("article");
      card.className = `piket-card${isActive ? " piket-card--active" : ""}`;

      const header = document.createElement("div");
      header.className = "piket-card-header";

      const titleWrap = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "piket-session-title";
      h3.textContent = session.label;

      const time = document.createElement("span");
      time.className = "piket-session-time";
      time.textContent = session.jam;

      titleWrap.append(h3, time);

      const badge = document.createElement("span");
      badge.className = `piket-status-badge${isActive ? " piket-status-badge--active" : ""}`;
      badge.textContent = isActive ? "● Sesi Berjalan" : "Terjadwal";

      header.append(titleWrap, badge);

      const roles = document.createElement("div");
      roles.className = "piket-roles";
      roles.append(
        createRoleBox("Petugas TPT", session.tpt),
        createRoleBox("Petugas Helpdesk", session.helpdesk)
      );

      card.append(header, roles);
      el.piketGrid.appendChild(card);
    });
  }

  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function loadMonthlySchedule() {
    try {
      const raw = localStorage.getItem(MONTHLY_SCHEDULE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveMonthlySchedule(map) {
    try {
      localStorage.setItem(MONTHLY_SCHEDULE_KEY, JSON.stringify(map));
    } catch (_) {
      // Abaikan jika storage penuh/diblokir
    }
  }

  // ==========================================================================
  // SINKRONISASI CLOUD SUPABASE (REST API + AUTH TANPA SDK BERAT)
  // ==========================================================================
  function getSupabaseConfig() {
    const sb = config.supabase;
    if (!sb || !sb.url || !sb.publishableKey) return null;
    return {
      url: String(sb.url).replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, ""),
      key: String(sb.publishableKey).trim(),
      table: sb.table || "piket_schedules",
      penerimaanTable: sb.penerimaanTable || "penerimaan_kpp"
    };
  }

  function buildSupabaseHeaders(accessToken = null) {
    const sb = getSupabaseConfig();
    const headers = {
      apikey: sb.key,
      "Content-Type": "application/json"
    };
    // Publishable key (sb_publishable_*) BUKAN JWT -> jangan pernah kirim sebagai Bearer!
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    } else if (sb.key.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${sb.key}`;
    }
    return headers;
  }

  function getStoredCloudSession() {
    try {
      const raw = sessionStorage.getItem(CLOUD_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveStoredCloudSession(session) {
    try {
      if (session) sessionStorage.setItem(CLOUD_SESSION_KEY, JSON.stringify(session));
      else sessionStorage.removeItem(CLOUD_SESSION_KEY);
    } catch (_) {
      // Abaikan
    }
  }

  async function getValidAccessToken() {
    const sb = getSupabaseConfig();
    if (!sb) return null;
    const session = getStoredCloudSession();
    if (!session || !session.access_token) return null;

    const nowSec = Math.floor(Date.now() / 1000);
    if (!session.expires_at || session.expires_at > nowSec + 60) {
      return session.access_token;
    }

    if (!session.refresh_token) {
      saveStoredCloudSession(null);
      return null;
    }

    try {
      const res = await fetch(`${sb.url}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: buildSupabaseHeaders(),
        body: JSON.stringify({ refresh_token: session.refresh_token })
      });
      if (!res.ok) {
        saveStoredCloudSession(null);
        return null;
      }
      const refreshed = await res.json();
      const nextSession = {
        access_token: refreshed.access_token,
        refresh_token: refreshed.refresh_token || session.refresh_token,
        expires_at: refreshed.expires_at || nowSec + (refreshed.expires_in || 3600),
        email: refreshed.user?.email || session.email
      };
      saveStoredCloudSession(nextSession);
      return nextSession.access_token;
    } catch (_) {
      return null;
    }
  }

  async function signInCloudCoordinator(email, password) {
    const sb = getSupabaseConfig();
    if (!sb) throw new Error("Supabase belum dikonfigurasi.");

    const res = await fetch(`${sb.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: buildSupabaseHeaders(),
      body: JSON.stringify({ email, password })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      throw new Error(data.error_description || data.msg || "Email atau password koordinator salah.");
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const session = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || nowSec + (data.expires_in || 3600),
      email: data.user?.email || email
    };
    saveStoredCloudSession(session);
    return session;
  }

  async function signOutCloudCoordinator() {
    const sb = getSupabaseConfig();
    const token = await getValidAccessToken();
    saveStoredCloudSession(null);
    if (sb && token) {
      fetch(`${sb.url}/auth/v1/logout`, {
        method: "POST",
        headers: buildSupabaseHeaders(token)
      }).catch(() => {});
    }
  }

  async function fetchCloudSchedules() {
    const sb = getSupabaseConfig();
    if (!sb) return null;

    const token = await getValidAccessToken();
    const url = `${sb.url}/rest/v1/${encodeURIComponent(sb.table)}?select=schedule_date,tpt_pagi,hd_pagi,tpt_siang,hd_siang&order=schedule_date.asc`;
    const res = await fetch(url, {
      headers: buildSupabaseHeaders(token),
      cache: "no-store"
    });
    if (!res.ok) return null;

    const rows = await res.json();
    if (!Array.isArray(rows)) return null;

    const map = {};
    rows.forEach((row) => {
      if (!row.schedule_date) return;
      map[row.schedule_date] = {
        sesiPagi: {
          tpt: Array.isArray(row.tpt_pagi) ? row.tpt_pagi : [],
          helpdesk: Array.isArray(row.hd_pagi) ? row.hd_pagi : []
        },
        sesiSiang: {
          tpt: Array.isArray(row.tpt_siang) ? row.tpt_siang : [],
          helpdesk: Array.isArray(row.hd_siang) ? row.hd_siang : []
        }
      };
    });
    return map;
  }

  async function syncDatesToCloud(subsetMap) {
    const sb = getSupabaseConfig();
    if (!sb) return { mode: "local" };

    const token = await getValidAccessToken();
    if (!token) return { mode: "unauthenticated" };

    const payload = Object.entries(subsetMap).map(([dateKey, entry]) => ({
      schedule_date: dateKey,
      tpt_pagi: entry?.sesiPagi?.tpt || [],
      hd_pagi: entry?.sesiPagi?.helpdesk || [],
      tpt_siang: entry?.sesiSiang?.tpt || [],
      hd_siang: entry?.sesiSiang?.helpdesk || []
    }));

    if (payload.length === 0) return { mode: "synced" };

    const url = `${sb.url}/rest/v1/${encodeURIComponent(sb.table)}?on_conflict=schedule_date`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        ...buildSupabaseHeaders(token),
        Prefer: "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) return { mode: "error" };
    return { mode: "synced" };
  }

  async function clearAllCloudSchedules() {
    const sb = getSupabaseConfig();
    if (!sb) return { mode: "local" };

    const token = await getValidAccessToken();
    if (!token) return { mode: "unauthenticated" };

    const url = `${sb.url}/rest/v1/${encodeURIComponent(sb.table)}?schedule_date=gte.1900-01-01`;
    const res = await fetch(url, {
      method: "DELETE",
      headers: buildSupabaseHeaders(token)
    });

    if (!res.ok) return { mode: "error" };
    return { mode: "synced" };
  }

  function parseLines(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  function parsePeopleCell(value) {
    return String(value || "")
      .split(/[;\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function normalizeDateKey(raw) {
    if (typeof raw === "number" && raw > 20000) {
      // Konversi Excel serial date ke YYYY-MM-DD
      const utcDays = Math.floor(raw - 25569);
      const date = new Date(utcDays * 86400 * 1000);
      const y = date.getUTCFullYear();
      const m = String(date.getUTCMonth() + 1).padStart(2, "0");
      const d = String(date.getUTCDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    const str = String(raw || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;

    const dmy = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (dmy) {
      return `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
    }
    return null;
  }

  function parseCsvRows(text) {
    const lines = String(text || "").split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) return [];
    const sep = lines[0].includes(";") && !lines[0].includes(",") ? ";" : ",";

    const splitLine = (line) => {
      const cells = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          inQuotes = !inQuotes;
        } else if (ch === sep && !inQuotes) {
          cells.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      cells.push(cur.trim());
      return cells;
    };

    const headers = splitLine(lines[0]).map((h) => h.toLowerCase());
    return lines.slice(1).map((line) => {
      const vals = splitLine(line);
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = vals[idx] || "";
      });
      return row;
    });
  }

  function extractScheduleMapFromRows(rows) {
    const map = {};
    rows.forEach((row) => {
      const norm = {};
      Object.keys(row).forEach((k) => {
        norm[k.toLowerCase().trim()] = row[k];
      });

      const dateKey = normalizeDateKey(norm["tanggal"] || norm["tgl"] || norm["date"]);
      if (!dateKey) return;

      map[dateKey] = {
        sesiPagi: {
          tpt: parsePeopleCell(norm["tpt pagi"] || norm["tpt_pagi"]),
          helpdesk: parsePeopleCell(norm["helpdesk pagi"] || norm["helpdesk_pagi"])
        },
        sesiSiang: {
          tpt: parsePeopleCell(norm["tpt siang"] || norm["tpt_siang"]),
          helpdesk: parsePeopleCell(norm["helpdesk siang"] || norm["helpdesk_siang"])
        }
      };
    });
    return map;
  }

  function classifyCellColor(cell) {
    const fg = cell?.s?.fgColor || cell?.s?.bgColor;
    if (!fg) return null;

    // 1. Jika Excel menyimpan warna sebagai RGB hex
    const rgbRaw = fg.rgb || "";
    const hex = String(rgbRaw).replace(/^#/, "").slice(-6);
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      if (max - min >= 28) {
        // Hijau -> Helpdesk (Hijau Muda = Pagi, Hijau Tua = Siang)
        if (g > r && g > b) {
          return g >= 175 ? "hdPagi" : "hdSiang";
        }
        // Kuning / Oranye -> TPT (Kuning = Pagi, Oranye = Siang)
        if (r >= 200 && b <= 110) {
          return g >= 225 ? "tptPagi" : "tptSiang";
        }
      }
    }

    // 2. Jika Excel menyimpan warna sebagai Theme Color (Office Default Theme)
    if (typeof fg.theme === "number") {
      const tint = typeof fg.tint === "number" ? fg.tint : 0;
      // Theme 9 = Accent 6 (Hijau -> Helpdesk)
      if (fg.theme === 9) {
        return tint > 0.15 ? "hdPagi" : "hdSiang";
      }
      // Theme 7 = Accent 4 (Kuning/Emas -> TPT), Theme 5 = Accent 2 (Oranye -> TPT Siang)
      if (fg.theme === 7) {
        return tint >= 0 ? "tptPagi" : "tptSiang";
      }
      if (fg.theme === 5) {
        return "tptSiang";
      }
    }

    return null;
  }

  function detectMonthYearFromSheet(sheetName, sheet) {
    const monthNames = {
      januari: "01", februari: "02", maret: "03", april: "04",
      mei: "05", juni: "06", juli: "07", agustus: "08",
      september: "09", oktober: "10", november: "11", desember: "12"
    };
    const lowerName = String(sheetName || "").toLowerCase();
    for (const [name, num] of Object.entries(monthNames)) {
      if (lowerName.includes(name)) {
        const yearMatch = lowerName.match(/20\d{2}/);
        const year = yearMatch ? yearMatch[0] : String(new Date().getFullYear());
        return `${year}-${num}`;
      }
    }
    const a2 = sheet?.A2?.v;
    if (typeof a2 === "number" && a2 > 20000) {
      const iso = normalizeDateKey(a2);
      if (iso) return iso.slice(0, 7);
    }
    return getTodayIso().slice(0, 7);
  }

  function extractMatrixScheduleFromSheet(XLSX, sheet, sheetName) {
    const range = XLSX.utils.decode_range(sheet["!ref"] || "A1:A1");
    let headerRow = -1;
    let nameCol = -1;
    const dateCols = [];

    for (let r = range.s.r; r <= Math.min(range.e.r, 10); r++) {
      for (let c = range.s.c; c <= range.e.c; c++) {
        const val = String(sheet[XLSX.utils.encode_cell({ r, c })]?.v || "").trim().toUpperCase();
        if (val === "NAMA") {
          nameCol = c;
          headerRow = r;
        }
      }
      if (headerRow !== -1) break;
    }

    if (headerRow === -1 || nameCol === -1) return {};

    // Baris tanggal (biasanya 1 baris di bawah header NAMA, atau baris yang sama)
    const dateRow = headerRow + 1 <= range.e.r ? headerRow + 1 : headerRow;
    for (let c = nameCol + 1; c <= range.e.c; c++) {
      const v = sheet[XLSX.utils.encode_cell({ r: dateRow, c })]?.v;
      const dayNum = Number(v);
      if (Number.isInteger(dayNum) && dayNum >= 1 && dayNum <= 31) {
        dateCols.push({ col: c, day: String(dayNum).padStart(2, "0") });
      }
    }

    if (dateCols.length === 0) return {};

    const ym = detectMonthYearFromSheet(sheetName, sheet);
    const map = {};
    dateCols.forEach(({ day }) => {
      map[`${ym}-${day}`] = {
        sesiPagi: { tpt: [], helpdesk: [] },
        sesiSiang: { tpt: [], helpdesk: [] }
      };
    });

    for (let r = dateRow + 1; r <= range.e.r; r++) {
      const nameVal = String(sheet[XLSX.utils.encode_cell({ r, c: nameCol })]?.v || "").trim();
      if (!nameVal || nameVal.startsWith("*")) continue;

      dateCols.forEach(({ col, day }) => {
        const cell = sheet[XLSX.utils.encode_cell({ r, c: col })];
        if (!cell) return;
        const role = classifyCellColor(cell);
        const entry = map[`${ym}-${day}`];
        if (role === "tptPagi") entry.sesiPagi.tpt.push(nameVal);
        else if (role === "tptSiang") entry.sesiSiang.tpt.push(nameVal);
        else if (role === "hdPagi") entry.sesiPagi.helpdesk.push(nameVal);
        else if (role === "hdSiang") entry.sesiSiang.helpdesk.push(nameVal);
      });
    }

    return map;
  }

  function loadSheetJs() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
      script.onload = () => resolve(window.XLSX);
      script.onerror = () => reject(new Error("Gagal memuat pustaka pembaca Excel."));
      document.head.appendChild(script);
    });
  }

  function downloadScheduleTemplate() {
    const today = getTodayIso();
    const ym = today.slice(0, 7);
    const rows = [
      "Tanggal,TPT Pagi,Helpdesk Pagi,TPT Siang,Helpdesk Siang",
      `${today},SINDIA FIRANTI,SLAMET RIYANTO,NEO MILLENNISA RAHMATULBASITH,IMAS DIAN PURWANDANI`,
      `${ym}-15,SINDIA FIRANTI,AHMAD ZULFAHMI,NEO MILLENNISA RAHMATULBASITH,SANDY MAHATMA PUTRA`,
      `${ym}-16,NEO MILLENNISA RAHMATULBASITH,IMAS DIAN PURWANDANI,SINDIA FIRANTI,SANDY MAHATMA PUTRA`
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `template-jadwal-piket-${ym}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const CORE_OFFICERS = [
    "SLAMET RIYANTO",
    "IMAS DIAN PURWANDANI",
    "AHMAD ZULFAHMI",
    "SANDY MAHATMA PUTRA",
    "SINDIA FIRANTI",
    "DEVANISA SALSABILA",
    "NEO MILLENNISA RAHMATULBASITH"
  ];

  const SLOT_DEFS = [
    { key: "sesiPagi.tpt", short: "TPT Pagi", title: "Petugas TPT — Sesi Pagi", time: "08.00 – 12.00 WIB", ses: "sesiPagi", role: "tpt" },
    { key: "sesiPagi.helpdesk", short: "HD Pagi", title: "Helpdesk — Sesi Pagi", time: "08.00 – 12.00 WIB", ses: "sesiPagi", role: "helpdesk" },
    { key: "sesiSiang.tpt", short: "TPT Siang", title: "Petugas TPT — Sesi Siang", time: "12.00 – 16.00 WIB", ses: "sesiSiang", role: "tpt" },
    { key: "sesiSiang.helpdesk", short: "HD Siang", title: "Helpdesk — Sesi Siang", time: "12.00 – 16.00 WIB", ses: "sesiSiang", role: "helpdesk" }
  ];

  const shortDateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" });
  const fullDateFmt = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  function parseIsoLocal(isoDate) {
    const [y, m, d] = String(isoDate || getTodayIso()).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function formatIsoFromDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function shiftIsoDate(isoDate, deltaDays) {
    const dt = parseIsoLocal(isoDate);
    dt.setDate(dt.getDate() + deltaDays);
    return formatIsoFromDate(dt);
  }

  function getDaySchedule(map, dateKey) {
    const piket = config.piketHariIni;
    const entry = map[dateKey];
    if (entry) {
      return {
        sesiPagi: {
          tpt: [...(entry.sesiPagi?.tpt || [])],
          helpdesk: [...(entry.sesiPagi?.helpdesk || [])]
        },
        sesiSiang: {
          tpt: [...(entry.sesiSiang?.tpt || [])],
          helpdesk: [...(entry.sesiSiang?.helpdesk || [])]
        }
      };
    }
    if (dateKey === getTodayIso()) {
      return {
        sesiPagi: {
          tpt: [...(piket.sesiPagi?.tpt || [])],
          helpdesk: [...(piket.sesiPagi?.helpdesk || [])]
        },
        sesiSiang: {
          tpt: [...(piket.sesiSiang?.tpt || [])],
          helpdesk: [...(piket.sesiSiang?.helpdesk || [])]
        }
      };
    }
    return {
      sesiPagi: { tpt: [], helpdesk: [] },
      sesiSiang: { tpt: [], helpdesk: [] }
    };
  }

  function getSlotDisplayNames(dayObj, slotKey) {
    if (slotKey === "all") {
      const pagi = [...dayObj.sesiPagi.tpt, ...dayObj.sesiPagi.helpdesk];
      const siang = [...dayObj.sesiSiang.tpt, ...dayObj.sesiSiang.helpdesk];
      const parts = [];
      if (pagi.length) parts.push(`Pagi: ${pagi.join(", ")}`);
      if (siang.length) parts.push(`Siang: ${siang.join(", ")}`);
      return parts.join(" • ");
    }
    const [ses, role] = slotKey.split(".");
    return (dayObj[ses]?.[role] || []).join(", ");
  }

  function getSlotShortLabel(slotKey) {
    if (slotKey === "all") return "1 Hari Penuh";
    return SLOT_DEFS.find((s) => s.key === slotKey)?.short || slotKey;
  }

  function refreshOfficerSuggestions(map) {
    if (!el.officerSuggestions) return;
    const names = new Set(CORE_OFFICERS);
    const piket = config.piketHariIni;
    [
      ...(piket.sesiPagi?.tpt || []),
      ...(piket.sesiPagi?.helpdesk || []),
      ...(piket.sesiSiang?.tpt || []),
      ...(piket.sesiSiang?.helpdesk || [])
    ].forEach((n) => n && names.add(n));

    Object.values(map || {}).forEach((entry) => {
      [
        ...(entry.sesiPagi?.tpt || []),
        ...(entry.sesiPagi?.helpdesk || []),
        ...(entry.sesiSiang?.tpt || []),
        ...(entry.sesiSiang?.helpdesk || [])
      ].forEach((n) => n && names.add(n));
    });

    el.officerSuggestions.replaceChildren();
    Array.from(names).sort().forEach((name) => {
      const opt = document.createElement("option");
      opt.value = name;
      el.officerSuggestions.appendChild(opt);
    });
  }

  function updateMonthlyStatusText(map) {
    if (!el.monthlyStatusText) return;
    const dates = Object.keys(map).sort();
    if (dates.length === 0) {
      el.monthlyStatusText.textContent = "Belum ada jadwal bulanan diunggah (memakai default).";
    } else {
      el.monthlyStatusText.textContent = `Tersimpan ${dates.length} hari jadwal (${dates[0]} s.d. ${dates[dates.length - 1]}).`;
    }
  }

  function initPiketEditor() {
    const piket = config.piketHariIni;
    if (!piket || !el.editPiketBtn || !el.piketDialog) return;

    const swapState = {
      slotA: "sesiPagi.tpt",
      slotB: "sesiSiang.tpt"
    };

    // --- Cloud Sync Auth Bar (Supabase) ---
    function formatSyncSuffix(result) {
      if (!result || result.mode === "local") return "";
      if (result.mode === "synced") return " (☁️ Tersinkron ke semua HP/PC)";
      if (result.mode === "unauthenticated") return " (Tersimpan lokal — masuk Koordinator untuk sync cloud)";
      return " (Tersimpan lokal — gagal sync cloud)";
    }

    function refreshCloudAuthUi() {
      if (!el.cloudAuthBar) return;
      if (!getSupabaseConfig()) {
        el.cloudAuthBar.hidden = true;
        return;
      }
      el.cloudAuthBar.hidden = false;
      const session = getStoredCloudSession();
      if (session && session.access_token) {
        el.cloudAuthBar.classList.add("cloud-auth-bar--active");
        el.cloudAuthLabel.textContent = `☁️ Cloud Sync Aktif (${session.email || "Koordinator"}) — perubahan tersinkron ke semua HP & PC.`;
        el.cloudToggleLoginBtn.hidden = true;
        el.cloudLogoutBtn.hidden = false;
        el.cloudLoginForm.hidden = true;
      } else {
        el.cloudAuthBar.classList.remove("cloud-auth-bar--active");
        el.cloudAuthLabel.textContent = "☁️ Mode Baca Cloud — Masuk akun Koordinator untuk sinkron ke semua HP & PC.";
        el.cloudToggleLoginBtn.hidden = false;
        el.cloudLogoutBtn.hidden = true;
      }
    }

    if (el.cloudToggleLoginBtn && el.cloudLoginForm) {
      el.cloudToggleLoginBtn.addEventListener("click", () => {
        el.cloudLoginForm.hidden = !el.cloudLoginForm.hidden;
        if (!el.cloudLoginForm.hidden) el.cloudEmail.focus();
      });

      el.cloudLoginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const email = el.cloudEmail.value.trim();
        const password = el.cloudPassword.value;
        if (!email || !password) return;

        el.cloudLoginSubmit.disabled = true;
        el.cloudLoginSubmit.textContent = "Memeriksa...";
        try {
          await signInCloudCoordinator(email, password);
          el.cloudPassword.value = "";
          refreshCloudAuthUi();
          showToast("Login Koordinator berhasil. Perubahan akan tersinkron ke semua HP & PC.");
        } catch (err) {
          showToast(err.message || "Gagal login Koordinator.");
        } finally {
          el.cloudLoginSubmit.disabled = false;
          el.cloudLoginSubmit.textContent = "Masuk";
        }
      });

      el.cloudLogoutBtn.addEventListener("click", async () => {
        await signOutCloudCoordinator();
        refreshCloudAuthUi();
        showToast("Keluar dari akun Koordinator.");
      });
    }

    // --- Navigasi 3 Tab (Klik & Keyboard Arrow) ---
    function activateTab(targetId) {
      el.piketTabs.forEach((tab) => {
        const active = tab.id === targetId;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      el.piketPanels.forEach((panel) => {
        panel.hidden = panel.getAttribute("aria-labelledby") !== targetId;
      });
    }

    el.piketTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab.id));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        let nextIdx = idx;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % el.piketTabs.length;
        else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + el.piketTabs.length) % el.piketTabs.length;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = el.piketTabs.length - 1;
        el.piketTabs[nextIdx].focus();
        activateTab(el.piketTabs[nextIdx].id);
      });
    });

    // --- Tab 1: Tukar Jadwal Visual ---
    function setPreviewText(targetEl, text) {
      if (text) {
        targetEl.textContent = text;
        targetEl.classList.remove("preview-names--empty");
      } else {
        targetEl.textContent = "(Kosong / belum dijadwalkan)";
        targetEl.classList.add("preview-names--empty");
      }
    }

    function updateSwapPreviews() {
      const dateA = el.swapDateA.value;
      const dateB = el.swapDateB.value;
      const map = loadMonthlySchedule();

      const dayA = getDaySchedule(map, dateA);
      const dayB = getDaySchedule(map, dateB);
      const textA = getSlotDisplayNames(dayA, swapState.slotA);
      const textB = getSlotDisplayNames(dayB, swapState.slotB);

      setPreviewText(el.swapPreviewA, textA);
      setPreviewText(el.swapPreviewB, textB);

      const isSameTarget = dateA === dateB && swapState.slotA === swapState.slotB;
      const isMixedAll = (swapState.slotA === "all") !== (swapState.slotB === "all");

      el.swapSummaryBox.classList.remove("swap-summary-box--warn");

      if (!dateA || !dateB) {
        el.swapSummaryBox.textContent = "Pilih tanggal untuk Pihak A dan Pihak B.";
        el.swapSummaryBox.classList.add("swap-summary-box--warn");
        el.confirmSwapBtn.disabled = true;
        return;
      }

      if (isSameTarget) {
        el.swapSummaryBox.textContent = "Pihak A dan Pihak B menunjuk tanggal & sesi yang sama. Pilih sesi atau tanggal lain.";
        el.swapSummaryBox.classList.add("swap-summary-box--warn");
        el.confirmSwapBtn.disabled = true;
        return;
      }

      if (isMixedAll) {
        el.swapSummaryBox.textContent = "Untuk menukar 1 Hari Penuh, pilih '1 Hari Penuh' di kedua pihak (atau pilih sesi spesifik di keduanya).";
        el.swapSummaryBox.classList.add("swap-summary-box--warn");
        el.confirmSwapBtn.disabled = true;
        return;
      }

      const labelA = `${shortDateFmt.format(parseIsoLocal(dateA))} • ${getSlotShortLabel(swapState.slotA)}`;
      const labelB = `${shortDateFmt.format(parseIsoLocal(dateB))} • ${getSlotShortLabel(swapState.slotB)}`;
      const nameA = textA || "Kosong";
      const nameB = textB || "Kosong";

      el.swapSummaryBox.replaceChildren();
      const sA = document.createElement("strong");
      sA.textContent = nameA;
      const metaA = document.createTextNode(` (${labelA}) `);
      const arrow = document.createElement("strong");
      arrow.textContent = " ⇄ ";
      const sB = document.createElement("strong");
      sB.textContent = nameB;
      const metaB = document.createTextNode(` (${labelB})`);

      el.swapSummaryBox.append(sA, metaA, arrow, sB, metaB);
      el.confirmSwapBtn.disabled = false;
    }

    // Bind quick date pills ("Hari Ini" & "Besok")
    el.piketDialog.querySelectorAll("[data-quick-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const base = getTodayIso();
        const val = btn.dataset.quickDate === "tomorrow" ? shiftIsoDate(base, 1) : base;
        if (btn.dataset.target === "a") el.swapDateA.value = val;
        else el.swapDateB.value = val;
        updateSwapPreviews();
      });
    });

    // Bind slot pills for Party A and Party B
    el.piketDialog.querySelectorAll("[data-slot-group]").forEach((group) => {
      const party = group.dataset.slotGroup;
      const buttons = Array.from(group.querySelectorAll(".slot-pill"));
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
          if (party === "a") swapState.slotA = btn.dataset.slot;
          else swapState.slotB = btn.dataset.slot;
          updateSwapPreviews();
        });
      });
    });

    el.swapDateA.addEventListener("change", updateSwapPreviews);
    el.swapDateB.addEventListener("change", updateSwapPreviews);

    el.confirmSwapBtn.addEventListener("click", async () => {
      if (el.confirmSwapBtn.disabled) return;
      const dateA = el.swapDateA.value;
      const dateB = el.swapDateB.value;
      const map = loadMonthlySchedule();
      const prevSnapshot = JSON.stringify(map);

      const dayA = getDaySchedule(map, dateA);
      const dayB = dateA === dateB ? dayA : getDaySchedule(map, dateB);

      if (swapState.slotA === "all" && swapState.slotB === "all") {
        map[dateA] = dayB;
        map[dateB] = dayA;
      } else {
        const [sesA, roleA] = swapState.slotA.split(".");
        const [sesB, roleB] = swapState.slotB.split(".");
        const tmp = [...dayA[sesA][roleA]];
        dayA[sesA][roleA] = [...dayB[sesB][roleB]];
        dayB[sesB][roleB] = tmp;
        map[dateA] = dayA;
        map[dateB] = dayB;
      }

      saveMonthlySchedule(map);
      updateMonthlyStatusText(map);
      updateSwapPreviews();
      renderChipEditor(el.editDatePicker.value || getTodayIso());
      renderPiketHariIni(false);

      const changedDates = { [dateA]: map[dateA], [dateB]: map[dateB] };
      const syncRes = await syncDatesToCloud(changedDates);

      const labelA = shortDateFmt.format(parseIsoLocal(dateA));
      const labelB = shortDateFmt.format(parseIsoLocal(dateB));
      showToast(`Jadwal ${labelA} ⇄ ${labelB} berhasil ditukar.${formatSyncSuffix(syncRes)}`, {
        duration: 5000,
        undoLabel: "Batalkan (Undo)",
        onUndo: async () => {
          try {
            const restored = JSON.parse(prevSnapshot);
            saveMonthlySchedule(restored);
            updateMonthlyStatusText(restored);
            updateSwapPreviews();
            renderChipEditor(el.editDatePicker.value || getTodayIso());
            renderPiketHariIni(false);
            const undoMap = {
              [dateA]: getDaySchedule(restored, dateA),
              [dateB]: getDaySchedule(restored, dateB)
            };
            const undoRes = await syncDatesToCloud(undoMap);
            showToast(`Penukaran jadwal dibatalkan.${formatSyncSuffix(undoRes)}`);
          } catch (_) {
            // Abaikan
          }
        }
      });
    });

    // --- Tab 2: Lihat & Edit Tanggal Berbasis Chip Nama ---
    function renderChipEditor(dateKey) {
      if (!el.chipEditorGrid) return;
      const map = loadMonthlySchedule();
      const dayObj = getDaySchedule(map, dateKey);

      el.editDatePicker.value = dateKey;
      el.editDateLabel.textContent = fullDateFmt.format(parseIsoLocal(dateKey));
      refreshOfficerSuggestions(map);
      el.chipEditorGrid.replaceChildren();

      SLOT_DEFS.forEach((slot) => {
        const card = document.createElement("div");
        card.className = "chip-slot-card";

        const head = document.createElement("div");
        head.className = "chip-slot-head";
        const h3 = document.createElement("h3");
        h3.textContent = slot.title;
        const timeSpan = document.createElement("span");
        timeSpan.textContent = slot.time;
        head.append(h3, timeSpan);

        const chipList = document.createElement("div");
        chipList.className = "chip-list";
        const people = dayObj[slot.ses][slot.role];

        if (people.length === 0) {
          const empty = document.createElement("span");
          empty.className = "chip-empty";
          empty.textContent = "Belum ada petugas";
          chipList.appendChild(empty);
        } else {
          people.forEach((name, personIdx) => {
            const chip = document.createElement("span");
            chip.className = "officer-chip";

            const label = document.createElement("span");
            label.textContent = name;

            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "chip-remove";
            removeBtn.setAttribute("aria-label", `Hapus ${name} dari ${slot.title}`);
            removeBtn.textContent = "×";
            removeBtn.addEventListener("click", async () => {
              const latestMap = loadMonthlySchedule();
              const latestDay = getDaySchedule(latestMap, dateKey);
              latestDay[slot.ses][slot.role].splice(personIdx, 1);
              latestMap[dateKey] = latestDay;
              saveMonthlySchedule(latestMap);
              updateMonthlyStatusText(latestMap);
              renderChipEditor(dateKey);
              updateSwapPreviews();
              renderPiketHariIni(false);
              const syncRes = await syncDatesToCloud({ [dateKey]: latestDay });
              showToast(`${name} dilepas dari ${slot.short}.${formatSyncSuffix(syncRes)}`);
            });

            chip.append(label, removeBtn);
            chipList.appendChild(chip);
          });
        }

        const addRow = document.createElement("div");
        addRow.className = "chip-add-row";

        const input = document.createElement("input");
        input.type = "text";
        input.setAttribute("list", "officer-suggestions");
        input.placeholder = "Pilih atau ketik nama...";
        input.setAttribute("aria-label", `Tambah petugas ke ${slot.title}`);

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "btn btn-primary chip-add-btn";
        addBtn.setAttribute("aria-label", `Tambahkan ke ${slot.title}`);
        addBtn.textContent = "＋";

        const commitAdd = async () => {
          const val = input.value.trim();
          if (!val) return;
          const latestMap = loadMonthlySchedule();
          const latestDay = getDaySchedule(latestMap, dateKey);
          const list = latestDay[slot.ses][slot.role];
          if (!list.includes(val)) {
            list.push(val);
            latestMap[dateKey] = latestDay;
            saveMonthlySchedule(latestMap);
            updateMonthlyStatusText(latestMap);
            renderChipEditor(dateKey);
            updateSwapPreviews();
            renderPiketHariIni(false);
            const syncRes = await syncDatesToCloud({ [dateKey]: latestDay });
            showToast(`${val} ditambahkan ke ${slot.short}.${formatSyncSuffix(syncRes)}`);
          } else {
            input.value = "";
          }
        };

        addBtn.addEventListener("click", commitAdd);
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commitAdd();
          }
        });

        addRow.append(input, addBtn);
        card.append(head, chipList, addRow);
        el.chipEditorGrid.appendChild(card);
      });
    }

    el.editPrevDay.addEventListener("click", () => {
      const cur = el.editDatePicker.value || getTodayIso();
      renderChipEditor(shiftIsoDate(cur, -1));
    });

    el.editNextDay.addEventListener("click", () => {
      const cur = el.editDatePicker.value || getTodayIso();
      renderChipEditor(shiftIsoDate(cur, 1));
    });

    el.editDatePicker.addEventListener("change", () => {
      if (el.editDatePicker.value) {
        renderChipEditor(el.editDatePicker.value);
      }
    });

    // --- Tab 3: Upload Bulanan & Reset ---
    el.downloadTemplateBtn.addEventListener("click", downloadScheduleTemplate);

    el.scheduleFileInput.addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      try {
        let parsedMap = {};
        if (file.name.toLowerCase().endsWith(".csv")) {
          const text = await file.text();
          parsedMap = extractScheduleMapFromRows(parseCsvRows(text));
        } else {
          const XLSX = await loadSheetJs();
          const buf = await file.arrayBuffer();
          const wb = XLSX.read(buf, { type: "array", cellStyles: true });

          const bulanIni = new Intl.DateTimeFormat("id-ID", { month: "long" }).format(new Date()).toLowerCase();
          const targetSheetName =
            wb.SheetNames.find((n) => n.toLowerCase().includes(bulanIni)) || wb.SheetNames[0];
          const sheet = wb.Sheets[targetSheetName];

          const flatRows = XLSX.utils.sheet_to_json(sheet, { defval: "" });
          parsedMap = extractScheduleMapFromRows(flatRows);

          if (Object.keys(parsedMap).length === 0) {
            parsedMap = extractMatrixScheduleFromSheet(XLSX, sheet, targetSheetName);
          }
        }

        const count = Object.keys(parsedMap).length;
        if (count === 0) {
          showToast("Format file tidak cocok. Gunakan Template CSV atau file .xlsx jadwal.");
          return;
        }

        const merged = { ...loadMonthlySchedule(), ...parsedMap };
        saveMonthlySchedule(merged);
        updateMonthlyStatusText(merged);
        updateSwapPreviews();
        renderChipEditor(el.editDatePicker.value || getTodayIso());
        renderPiketHariIni(false);
        const syncRes = await syncDatesToCloud(parsedMap);
        showToast(`Berhasil mengunggah ${count} hari jadwal bulanan.${formatSyncSuffix(syncRes)}`);
      } catch (_) {
        showToast("Gagal membaca file jadwal. Pastikan format .csv atau .xlsx valid.");
      } finally {
        el.scheduleFileInput.value = "";
      }
    });

    el.resetPiketBtn.addEventListener("click", async () => {
      const prevSnapshot = JSON.stringify(loadMonthlySchedule());
      try {
        localStorage.removeItem(MONTHLY_SCHEDULE_KEY);
      } catch (_) {
        // Abaikan
      }
      const emptyMap = {};
      updateMonthlyStatusText(emptyMap);
      updateSwapPreviews();
      renderChipEditor(el.editDatePicker.value || getTodayIso());
      renderPiketHariIni(false);
      const syncRes = await clearAllCloudSchedules();
      showToast(`Semua jadwal tersimpan dihapus.${formatSyncSuffix(syncRes)}`, {
        duration: 5000,
        undoLabel: "Batalkan (Undo)",
        onUndo: async () => {
          try {
            const restored = JSON.parse(prevSnapshot);
            saveMonthlySchedule(restored);
            updateMonthlyStatusText(restored);
            updateSwapPreviews();
            renderChipEditor(el.editDatePicker.value || getTodayIso());
            renderPiketHariIni(false);
            const undoRes = await syncDatesToCloud(restored);
            showToast(`Jadwal bulanan berhasil dipulihkan.${formatSyncSuffix(undoRes)}`);
          } catch (_) {
            // Abaikan
          }
        }
      });
    });

    // --- Buka & Tutup Dialog ---
    el.editPiketBtn.addEventListener("click", () => {
      const today = getTodayIso();
      const map = loadMonthlySchedule();
      el.swapDateA.value = today;
      el.swapDateB.value = today;
      refreshCloudAuthUi();
      updateMonthlyStatusText(map);
      updateSwapPreviews();
      renderChipEditor(today);
      activateTab("tab-swap");
      el.piketDialog.showModal();
    });

    el.closePiketBtn.addEventListener("click", () => el.piketDialog.close());
  }

  async function renderPiketHariIni(shouldFetchCloud = true) {
    const piket = config.piketHariIni;
    if (!piket || !el.piketGrid) return;

    el.piketHeading.textContent = piket.title;
    el.piketSubtitle.textContent = piket.subtitle;
    if (piket.jadwalUrl) {
      el.piketJadwalLink.href = piket.jadwalUrl;
    } else {
      el.piketJadwalLink.hidden = true;
    }

    const todayKey = getTodayIso();
    const map = loadMonthlySchedule();
    const todayEntry = map[todayKey];

    // 1. Render instan dari cache lokal / config.js (< 1 detik)
    renderPiketCards(
      piket,
      todayEntry?.sesiPagi || piket.sesiPagi,
      todayEntry?.sesiSiang || piket.sesiSiang
    );

    // 2. Tarik jadwal terbaru dari Supabase Cloud di latar belakang jika dikonfigurasi
    if (shouldFetchCloud && getSupabaseConfig()) {
      try {
        const cloudMap = await fetchCloudSchedules();
        if (cloudMap && Object.keys(cloudMap).length > 0) {
          saveMonthlySchedule(cloudMap);
          if (el.cloudSyncPill) el.cloudSyncPill.hidden = false;
          const freshToday = cloudMap[todayKey];
          if (freshToday) {
            renderPiketCards(piket, freshToday.sesiPagi, freshToday.sesiSiang);
          }
        }
      } catch (_) {
        // Offline / error jaringan: tetap pakai cache lokal
      }
      return;
    }

    if (shouldFetchCloud && piket.apiUrl && !todayEntry) {
      try {
        const res = await fetch(piket.apiUrl, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (data && (data.sesiPagi || data.sesiSiang)) {
          renderPiketCards(piket, data.sesiPagi || {}, data.sesiSiang || {});
        }
      } catch (_) {
        // Jika gagal/offline, biarkan tampilan fallback dari config.js
      }
    }
  }

  // ==========================================================================
  // DASHBOARD PENERIMAAN KPP PONTIANAK TIMUR (KALKULASI OTOMATIS + CLOUD SYNC)
  // ==========================================================================
  const idIntFmt = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });
  const idDecFmt = new Intl.NumberFormat("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function formatRupiahFull(amount) {
    const num = Math.round(Number(amount) || 0);
    const sign = num < 0 ? "-" : "";
    return `${sign}Rp ${idIntFmt.format(Math.abs(num))}`;
  }

  function formatRupiahShort(amount) {
    const num = Number(amount) || 0;
    const sign = num < 0 ? "-" : "";
    const abs = Math.abs(num);
    if (abs >= 1e12) return `${sign}Rp ${idDecFmt.format(abs / 1e12)} T`;
    if (abs >= 1e9) return `${sign}Rp ${idDecFmt.format(abs / 1e9)} M`;
    if (abs >= 1e6) return `${sign}Rp ${idDecFmt.format(abs / 1e6)} Jt`;
    return `${sign}Rp ${idIntFmt.format(abs)}`;
  }

  function formatPct(val) {
    return `${idDecFmt.format(Number(val) || 0)}%`;
  }

  function formatGrowth(val) {
    const n = Number(val) || 0;
    const up = n >= 0;
    return {
      up,
      text: `${up ? "▲ +" : "▼ -"}${idDecFmt.format(Math.abs(n))}%`
    };
  }

  function applyGrowthToEl(valEl, boxEl, rawVal, baseValClass) {
    if (!valEl) return;
    const g = formatGrowth(rawVal);
    valEl.textContent = g.text;
    valEl.className = `${baseValClass} ${g.up ? "val-up" : "val-down"}`;
    if (boxEl) {
      boxEl.className = `growth-box ${g.up ? "growth-box--up" : "growth-box--down"}`;
    }
  }

  function loadLocalPenerimaan() {
    try {
      const raw = localStorage.getItem(PENERIMAAN_LOCAL_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveLocalPenerimaan(data) {
    try {
      if (data) localStorage.setItem(PENERIMAAN_LOCAL_KEY, JSON.stringify(data));
      else localStorage.removeItem(PENERIMAAN_LOCAL_KEY);
    } catch (_) {
      // Abaikan
    }
  }

  function computePenerimaanMetrics(data) {
    const target = Number(data.target) || 0;
    const realisasi = Number(data.realisasi) || 0;
    const prognosaPct = Number(data.prognosaPct) || 95.03;
    const kanwilPct = Number(data.kanwilPct) || 0;
    const nasionalPct = Number(data.nasionalPct) || 0;

    const capaianPct = target > 0 ? (realisasi / target) * 100 : 0;
    const prognosaDiff = realisasi - target * (prognosaPct / 100);
    const kebutuhan100 = realisasi - target;
    const kanwilDiff = capaianPct - kanwilPct;
    const nasionalDiff = capaianPct - nasionalPct;

    return {
      target,
      realisasi,
      prognosaPct,
      kanwilPct,
      nasionalPct,
      capaianPct,
      prognosaDiff,
      kebutuhan100,
      kanwilDiff,
      nasionalDiff
    };
  }

  function renderPenerimaanView(data) {
    if (!data || !el.kpiCapaianPct) return;
    const m = computePenerimaanMetrics(data);

    el.penerimaanHeading.textContent = data.title || "Penerimaan KPP Pontianak Timur";
    el.penerimaanDateTitle.textContent = `s.d. ${data.dateTitle || ""}`;
    el.kpiCapaianPct.textContent = formatPct(m.capaianPct);

    if (m.capaianPct >= 100) el.kpiStatusChip.textContent = "Tercapai 100% 🎉";
    else if (m.capaianPct >= m.prognosaPct) el.kpiStatusChip.textContent = "Capai Komitmen";
    else if (m.capaianPct >= m.kanwilPct) el.kpiStatusChip.textContent = "Di Atas Kanwil";
    else el.kpiStatusChip.textContent = "Kejar Target";

    applyGrowthToEl(el.kpiKppBruto, el.kpiKppBrutoBox, data.growthBrutoKpp, "growth-box-val");
    applyGrowthToEl(el.kpiKppNeto, el.kpiKppNetoBox, data.growthNetoKpp, "growth-box-val");

    const clampedPct = Math.max(0, Math.min(100, m.capaianPct));
    const clampedProg = Math.max(0, Math.min(100, m.prognosaPct));
    el.kpiProgressbar.setAttribute("aria-valuenow", clampedPct.toFixed(2));
    el.kpiProgressFill.style.inlineSize = `${clampedPct.toFixed(2)}%`;
    el.kpiPrognosaMarker.style.insetInlineStart = `${clampedProg.toFixed(2)}%`;
    el.kpiPrognosaLegend.textContent = `Komitmen ${formatPct(m.prognosaPct)}`;

    el.kpiKanwilPct.textContent = formatPct(m.kanwilPct);
    applyGrowthToEl(el.kpiKanwilBruto, null, data.growthBrutoKanwil, "bg-val");
    applyGrowthToEl(el.kpiKanwilNeto, null, data.growthNetoKanwil, "bg-val");

    const rkKanwil = String(data.rankingKanwil || "").trim();
    if (el.kpiRankKanwil) {
      el.kpiRankKanwil.hidden = !rkKanwil;
      if (rkKanwil) el.kpiRankKanwil.textContent = `🏅 ${rkKanwil}`;
    }

    el.kpiNasionalPct.textContent = formatPct(m.nasionalPct);
    applyGrowthToEl(el.kpiNasionalBruto, null, data.growthBrutoNasional, "bg-val");
    applyGrowthToEl(el.kpiNasionalNeto, null, data.growthNetoNasional, "bg-val");

    const rkNasional = String(data.rankingNasional || "").trim();
    if (el.kpiRankNasional) {
      el.kpiRankNasional.hidden = !rkNasional;
      if (rkNasional) el.kpiRankNasional.textContent = `🏅 ${rkNasional}`;
    }

    el.kpiTargetFull.textContent = formatRupiahFull(m.target);

    el.kpiRealisasiLabel.textContent = data.realisasiLabel || "Realisasi";
    el.kpiRealisasiFull.textContent = formatRupiahFull(m.realisasi);

    el.kpiPrognosaLabel.textContent = `Kebutuhan untuk mencapai Komitmen ${formatPct(m.prognosaPct)}`;
    el.kpiPrognosaFull.textContent = formatRupiahFull(m.prognosaDiff);

    el.kpiKebutuhanFull.textContent = formatRupiahFull(m.kebutuhan100);

    el.kpiSourceText.textContent = data.sourceText || "";
    el.kpiSloganRibbon.textContent = data.slogan || "";
  }

  async function fetchCloudPenerimaan() {
    const sb = getSupabaseConfig();
    if (!sb) return null;
    const token = await getValidAccessToken();
    const url = `${sb.url}/rest/v1/${encodeURIComponent(sb.penerimaanTable)}?id=in.(latest,growth_latest)&limit=2`;
    const res = await fetch(url, {
      headers: buildSupabaseHeaders(token),
      cache: "no-store"
    });
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return null;

    const row = rows.find((r) => r.id === "latest");
    if (!row) return null;

    let cloudGrowthMeta = null;
    const growthRow = rows.find((r) => r.id === "growth_latest");
    if (growthRow && typeof growthRow.source_text === "string" && growthRow.source_text.trim().startsWith("{")) {
      try {
        cloudGrowthMeta = JSON.parse(growthRow.source_text);
      } catch (_) {
        cloudGrowthMeta = null;
      }
    }

    const localCache = loadLocalPenerimaan() || {};
    const fallbackPen = config.penerimaan || {};
    const pickNum = (cloudColVal, key) => {
      if (cloudColVal !== undefined && cloudColVal !== null) return Number(cloudColVal);
      if (cloudGrowthMeta && cloudGrowthMeta[key] !== undefined && cloudGrowthMeta[key] !== null) {
        return Number(cloudGrowthMeta[key]);
      }
      if (localCache[key] !== undefined && localCache[key] !== null) return Number(localCache[key]);
      return Number(fallbackPen[key]) || 0;
    };

    return {
      title: row.title,
      dateTitle: row.date_title,
      target: Number(row.target),
      realisasi: Number(row.realisasi),
      realisasiLabel: row.realisasi_label,
      prognosaPct: Number(row.prognosa_pct),
      nasionalPct: Number(row.nasional_pct),
      kanwilPct: Number(row.kanwil_pct),
      rankingKanwil: row.ranking_kanwil || "",
      rankingNasional: row.ranking_nasional || "",
      growthBrutoKpp: pickNum(row.growth_bruto_kpp, "growthBrutoKpp"),
      growthNetoKpp: pickNum(row.growth_neto_kpp, "growthNetoKpp"),
      growthBrutoKanwil: pickNum(row.growth_bruto_kanwil, "growthBrutoKanwil"),
      growthNetoKanwil: pickNum(row.growth_neto_kanwil, "growthNetoKanwil"),
      growthBrutoNasional: pickNum(row.growth_bruto_nasional, "growthBrutoNasional"),
      growthNetoNasional: pickNum(row.growth_neto_nasional, "growthNetoNasional"),
      sourceText: row.source_text,
      slogan: row.slogan
    };
  }

  async function syncPenerimaanToCloud(data) {
    const sb = getSupabaseConfig();
    if (!sb) return { mode: "local" };
    const token = await getValidAccessToken();

    const growthValues = {
      growthBrutoKpp: Number(data.growthBrutoKpp) || 0,
      growthNetoKpp: Number(data.growthNetoKpp) || 0,
      growthBrutoKanwil: Number(data.growthBrutoKanwil) || 0,
      growthNetoKanwil: Number(data.growthNetoKanwil) || 0,
      growthBrutoNasional: Number(data.growthBrutoNasional) || 0,
      growthNetoNasional: Number(data.growthNetoNasional) || 0
    };

    const baseRow = {
      id: "latest",
      title: data.title,
      date_title: data.dateTitle,
      target: data.target,
      realisasi: data.realisasi,
      realisasi_label: data.realisasiLabel,
      prognosa_pct: data.prognosaPct,
      nasional_pct: data.nasionalPct,
      kanwil_pct: data.kanwilPct,
      ranking_kanwil: data.rankingKanwil || "",
      ranking_nasional: data.rankingNasional || "",
      source_text: data.sourceText,
      slogan: data.slogan
    };

    const fullRow = {
      ...baseRow,
      growth_bruto_kpp: growthValues.growthBrutoKpp,
      growth_neto_kpp: growthValues.growthNetoKpp,
      growth_bruto_kanwil: growthValues.growthBrutoKanwil,
      growth_neto_kanwil: growthValues.growthNetoKanwil,
      growth_bruto_nasional: growthValues.growthBrutoNasional,
      growth_neto_nasional: growthValues.growthNetoNasional
    };

    const url = `${sb.url}/rest/v1/${encodeURIComponent(sb.penerimaanTable)}?on_conflict=id`;
    const headers = {
      ...buildSupabaseHeaders(token),
      Prefer: "resolution=merge-duplicates,return=minimal"
    };

    // 1. Coba simpan ke 6 kolom growth resmi pada baris 'latest'
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify([fullRow])
    });

    if (res.ok) return { mode: "synced" };

    // 2. Fallback Cloud Sync penuh: simpan baris 'latest' + baris 'growth_latest' agar
    //    semua 6 angka Growth tetap tersinkron ke seluruh HP/PC/TV tanpa perlu migrasi SQL dulu.
    const growthRow = {
      id: "growth_latest",
      title: "Growth Metadata",
      date_title: data.dateTitle,
      target: 0,
      realisasi: 0,
      realisasi_label: "Growth",
      prognosa_pct: 0,
      nasional_pct: 0,
      kanwil_pct: 0,
      ranking_kanwil: "",
      ranking_nasional: "",
      source_text: JSON.stringify(growthValues),
      slogan: ""
    };

    const fallbackRes = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify([baseRow, growthRow])
    });
    if (fallbackRes.ok) return { mode: "synced" };
    return { mode: "error" };
  }

  async function initPenerimaanDashboard() {
    const fallback = config.penerimaan;
    if (!fallback || !el.penerimaanDialog) return;

    const current = { ...fallback, ...(loadLocalPenerimaan() || {}) };
    renderPenerimaanView(current);

    // Tarik data terbaru dari Supabase Cloud saat buka, setiap 20 detik, dan saat tab aktif kembali
    async function refreshCloudPenerimaan() {
      if (!getSupabaseConfig()) return;
      try {
        const cloudData = await fetchCloudPenerimaan();
        if (cloudData) {
          saveLocalPenerimaan(cloudData);
          if (el.penerimaanCloudPill) el.penerimaanCloudPill.hidden = false;
          renderPenerimaanView(cloudData);
        }
      } catch (_) {
        // Offline / tabel belum dibuat: tetap pakai cache lokal / config.js
      }
    }

    if (getSupabaseConfig()) {
      await refreshCloudPenerimaan();
      setInterval(() => {
        if (!document.hidden && !el.penerimaanDialog.open) {
          refreshCloudPenerimaan();
        }
      }, 20000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && !el.penerimaanDialog.open) {
          refreshCloudPenerimaan();
        }
      });
      window.addEventListener("focus", () => {
        if (!el.penerimaanDialog.open) {
          refreshCloudPenerimaan();
        }
      });
    }

    function updateCalcPreview() {
      const draft = {
        target: Number(el.inPenTarget.value) || 0,
        realisasi: Number(el.inPenRealisasi.value) || 0,
        prognosaPct: Number(el.inPenPrognosa.value) || 95.03,
        kanwilPct: Number(el.inPenKanwil.value) || 0,
        nasionalPct: Number(el.inPenNasional.value) || 0
      };
      const m = computePenerimaanMetrics(draft);
      el.penerimaanCalcPreview.textContent =
        `Capaian: ${formatPct(m.capaianPct)} • Komitmen ${formatPct(m.prognosaPct)}: ${formatRupiahShort(m.prognosaDiff)} • Kebutuhan 100%: ${formatRupiahShort(m.kebutuhan100)}`;
    }

    [el.inPenTarget, el.inPenRealisasi, el.inPenPrognosa, el.inPenKanwil, el.inPenNasional].forEach((inp) => {
      inp.addEventListener("input", updateCalcPreview);
    });

    el.editPenerimaanBtn.addEventListener("click", () => {
      const latest = { ...fallback, ...(loadLocalPenerimaan() || {}) };
      el.inPenTarget.value = latest.target;
      el.inPenRealisasi.value = latest.realisasi;
      el.inPenPrognosa.value = latest.prognosaPct;
      if (el.inPenKppBruto) el.inPenKppBruto.value = latest.growthBrutoKpp ?? 0;
      if (el.inPenKppNeto) el.inPenKppNeto.value = latest.growthNetoKpp ?? 0;
      el.inPenKanwil.value = latest.kanwilPct;
      if (el.inPenKanwilBruto) el.inPenKanwilBruto.value = latest.growthBrutoKanwil ?? 0;
      if (el.inPenKanwilNeto) el.inPenKanwilNeto.value = latest.growthNetoKanwil ?? 0;
      el.inPenNasional.value = latest.nasionalPct;
      if (el.inPenNasionalBruto) el.inPenNasionalBruto.value = latest.growthBrutoNasional ?? 0;
      if (el.inPenNasionalNeto) el.inPenNasionalNeto.value = latest.growthNetoNasional ?? 0;
      if (el.inPenRankKanwil) el.inPenRankKanwil.value = latest.rankingKanwil || "";
      if (el.inPenRankNasional) el.inPenRankNasional.value = latest.rankingNasional || "";
      el.inPenDateTitle.value = latest.dateTitle;
      el.inPenRealisasiLabel.value = latest.realisasiLabel;
      el.inPenSource.value = latest.sourceText;
      updateCalcPreview();
      el.penerimaanDialog.showModal();
    });

    el.closePenerimaanBtn.addEventListener("click", () => el.penerimaanDialog.close());

    el.penerimaanForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const updated = {
        title: fallback.title,
        dateTitle: el.inPenDateTitle.value.trim() || fallback.dateTitle,
        target: Number(el.inPenTarget.value) || 0,
        realisasi: Number(el.inPenRealisasi.value) || 0,
        realisasiLabel: el.inPenRealisasiLabel.value.trim() || fallback.realisasiLabel,
        prognosaPct: Number(el.inPenPrognosa.value) || 95.03,
        growthBrutoKpp: Number(el.inPenKppBruto?.value) || 0,
        growthNetoKpp: Number(el.inPenKppNeto?.value) || 0,
        kanwilPct: Number(el.inPenKanwil.value) || 0,
        growthBrutoKanwil: Number(el.inPenKanwilBruto?.value) || 0,
        growthNetoKanwil: Number(el.inPenKanwilNeto?.value) || 0,
        nasionalPct: Number(el.inPenNasional.value) || 0,
        growthBrutoNasional: Number(el.inPenNasionalBruto?.value) || 0,
        growthNetoNasional: Number(el.inPenNasionalNeto?.value) || 0,
        rankingKanwil: el.inPenRankKanwil ? el.inPenRankKanwil.value.trim() : "",
        rankingNasional: el.inPenRankNasional ? el.inPenRankNasional.value.trim() : "",
        sourceText: el.inPenSource.value.trim() || fallback.sourceText,
        slogan: fallback.slogan
      };

      saveLocalPenerimaan(updated);
      renderPenerimaanView(updated);
      el.penerimaanDialog.close();

      const res = await syncPenerimaanToCloud(updated);
      if (res.mode === "synced") {
        if (el.penerimaanCloudPill) el.penerimaanCloudPill.hidden = false;
        showToast("Data penerimaan diperbarui (☁️ Tersinkron ke semua HP & PC).");
      } else if (res.mode === "partial_schema") {
        showToast("Angka utama tersinkron. Jalankan ALTER TABLE di Supabase untuk sync kolom Growth.", { duration: 5000 });
      } else if (res.mode === "unauthenticated") {
        showToast("Data penerimaan tersimpan lokal. Login Koordinator di Kelola Jadwal untuk sync cloud.");
      } else {
        showToast("Data penerimaan berhasil diperbarui.");
      }
    });

    el.resetPenerimaanBtn.addEventListener("click", () => {
      saveLocalPenerimaan(null);
      renderPenerimaanView(fallback);
      el.penerimaanDialog.close();
      showToast("Data penerimaan dikembalikan ke default.");
    });
  }

  // ==========================================================================
  // RENDER MENU TERKELOMPOK
  // ==========================================================================
  function createSvgArrow() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M7 17 17 7M7 7h10v10");
    svg.appendChild(path);
    return svg;
  }

  function renderMenus(query = "") {
    const q = query.trim().toLowerCase();
    el.menuGroups.replaceChildren();

    let totalMatches = 0;

    config.categories.forEach((cat) => {
      const items = config.menus.filter((item) => {
        if (item.category !== cat.id) return false;
        if (!q) return true;
        const haystack = [
          item.title,
          item.description,
          item.platform,
          item.actionLabel,
          ...(item.keywords || [])
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      if (items.length === 0) return;
      totalMatches += items.length;

      const groupEl = document.createElement("div");
      groupEl.className = "menu-group";

      const groupHeader = document.createElement("div");
      groupHeader.className = "menu-group-header";

      const h3 = document.createElement("h3");
      h3.textContent = cat.title;

      const desc = document.createElement("p");
      desc.textContent = cat.description;

      groupHeader.append(h3, desc);

      const grid = document.createElement("div");
      grid.className = "menu-grid";

      items.forEach((item) => {
        const card = document.createElement("article");
        card.className = "menu-card";

        const top = document.createElement("div");
        top.className = "card-top";

        const platform = document.createElement("span");
        platform.className = "platform-tag";
        platform.textContent = item.platform;

        const m365 = document.createElement("span");
        m365.className = "m365-badge";
        m365.innerHTML = '<span aria-hidden="true">🔒</span> Login M365';

        top.append(platform, m365);

        const title = document.createElement("h4");
        title.className = "card-title";
        title.textContent = item.title;

        const cardDesc = document.createElement("p");
        cardDesc.className = "card-desc";
        cardDesc.textContent = item.description;

        const actionBtn = document.createElement("a");
        const isInput = item.actionLabel.toLowerCase().includes("input");
        actionBtn.className = `btn btn-primary card-action${isInput ? " card-action--input" : ""}`;
        actionBtn.href = item.url;
        actionBtn.target = "_blank";
        actionBtn.rel = "noopener noreferrer";
        actionBtn.setAttribute("aria-label", `${item.actionLabel}: ${item.title} (buka tab baru Microsoft 365)`);

        const btnLabel = document.createElement("span");
        btnLabel.textContent = item.actionLabel;

        actionBtn.append(btnLabel, createSvgArrow());
        card.append(top, title, cardDesc, actionBtn);
        grid.appendChild(card);
      });

      groupEl.append(groupHeader, grid);
      el.menuGroups.appendChild(groupEl);
    });

    el.menuEmpty.hidden = totalMatches > 0;
    return totalMatches;
  }

  // ==========================================================================
  // RENDER DIREKTORI NOMOR HP AR (BISA DICARI NAMA, SEKSI, ATAU NO. HP)
  // ==========================================================================
  function toWaUrl(phone) {
    const digits = String(phone).replace(/\D/g, "");
    const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
    return `https://wa.me/${normalized}`;
  }

  function renderArFilters() {
    if (!config.arDirectory || !el.arFilters) return;
    const units = ["Semua", ...new Set(config.arDirectory.map((item) => item.unit))];
    el.arFilters.replaceChildren();

    units.forEach((unit) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.textContent = unit.replace("Seksi ", "");
      btn.setAttribute("aria-pressed", String(unit === activeArUnit));

      btn.addEventListener("click", () => {
        activeArUnit = unit;
        renderArFilters();
        renderArDirectory(el.searchInput.value);
      });

      el.arFilters.appendChild(btn);
    });
  }

  function renderArDirectory(query = "") {
    if (!config.arDirectory || !el.arGrid) return 0;
    const q = query.trim().toLowerCase();
    el.arGrid.replaceChildren();

    const filtered = config.arDirectory.filter((ar) => {
      const matchUnit = activeArUnit === "Semua" || ar.unit === activeArUnit;
      if (!matchUnit) return false;
      if (!q) return true;
      const haystack = `${ar.name} ${ar.unit} ${ar.phone}`.toLowerCase();
      return haystack.includes(q);
    });

    filtered.forEach((ar) => {
      const card = document.createElement("article");
      card.className = "ar-card";

      const unit = document.createElement("span");
      unit.className = "ar-unit";
      unit.textContent = ar.unit;

      const name = document.createElement("h3");
      name.className = "ar-name";
      name.textContent = ar.name;

      const phone = document.createElement("p");
      phone.className = "ar-phone";
      phone.textContent = ar.phone;

      const actions = document.createElement("div");
      actions.className = "ar-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-copy";
      copyBtn.textContent = "Salin No. HP";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(ar.phone);
          showToast(`No. HP ${ar.name} (${ar.phone}) berhasil disalin.`);
        } catch (_) {
          showToast(`No. HP: ${ar.phone}`);
        }
      });

      const waLink = document.createElement("a");
      waLink.className = "btn btn-wa";
      waLink.href = toWaUrl(ar.phone);
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Chat WA";

      actions.append(copyBtn, waLink);
      card.append(unit, name, phone, actions);
      el.arGrid.appendChild(card);
    });

    el.arEmpty.hidden = filtered.length > 0;
    return filtered.length;
  }

  // ==========================================================================
  // RENDER BANK SOLUSI / FAQ (<details> & <summary> NATIVE)
  // ==========================================================================
  function createChevronSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "faq-chevron");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "m6 9 6 6 6-6");
    svg.appendChild(path);
    return svg;
  }

  function renderFaqFilters() {
    const categories = ["Semua", ...new Set(config.faqs.map((f) => f.category))];
    el.faqFilters.replaceChildren();

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", String(cat === activeFaqCategory));

      btn.addEventListener("click", () => {
        activeFaqCategory = cat;
        renderFaqFilters();
        renderFaqs(el.searchInput.value);
      });

      el.faqFilters.appendChild(btn);
    });
  }

  function hideToast() {
    if (typeof el.toast.hidePopover === "function") {
      try {
        el.toast.hidePopover();
      } catch (_) {
        // Abaikan jika belum terbuka
      }
    }
    el.toast.hidden = true;
  }

  function showToast(message, options = {}) {
    el.toast.replaceChildren();
    const msgSpan = document.createElement("span");
    msgSpan.textContent = message;
    el.toast.appendChild(msgSpan);

    if (options.onUndo) {
      const undoBtn = document.createElement("button");
      undoBtn.type = "button";
      undoBtn.className = "toast-undo-btn";
      undoBtn.textContent = options.undoLabel || "Batalkan (Undo)";
      undoBtn.addEventListener("click", () => {
        clearTimeout(toastTimer);
        hideToast();
        options.onUndo();
      });
      el.toast.appendChild(undoBtn);
    }

    el.toast.hidden = false;
    if (typeof el.toast.showPopover === "function") {
      try {
        el.toast.showPopover();
      } catch (_) {
        // Fallback ke tampilan biasa
      }
    }

    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, options.duration || 2600);
  }

  async function copyFaqSteps(faq) {
    const text = `${faq.question}\n\n${faq.steps.join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Panduan berhasil disalin ke clipboard.");
    } catch (_) {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
  }

  function renderFaqs(query = "") {
    const q = query.trim().toLowerCase();
    el.faqList.replaceChildren();

    const filtered = config.faqs.filter((faq) => {
      const matchCat = activeFaqCategory === "Semua" || faq.category === activeFaqCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [
        faq.question,
        faq.category,
        ...faq.steps,
        ...(faq.keywords || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    filtered.forEach((faq) => {
      const details = document.createElement("details");
      details.className = "faq-item";
      if (q) details.open = true;

      const summary = document.createElement("summary");
      const titleSpan = document.createElement("span");
      titleSpan.textContent = faq.question;

      const catBadge = document.createElement("span");
      catBadge.className = "faq-cat-badge";
      catBadge.textContent = faq.category;

      summary.append(createChevronSvg(), titleSpan, catBadge);

      const body = document.createElement("div");
      body.className = "faq-body";

      const ul = document.createElement("ul");
      ul.className = "faq-steps";
      faq.steps.forEach((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        ul.appendChild(li);
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-copy";
      copyBtn.textContent = "Salin Panduan";
      copyBtn.addEventListener("click", () => copyFaqSteps(faq));

      body.append(ul, copyBtn);
      details.append(summary, body);
      el.faqList.appendChild(details);
    });

    el.faqEmpty.hidden = filtered.length > 0;
    return filtered.length;
  }

  // ==========================================================================
  // PENCARIAN REAL-TIME
  // ==========================================================================
  function renderQuickArResults(query = "") {
    if (!config.arDirectory || !el.quickArResults) return 0;
    const q = query.trim().toLowerCase();
    el.quickArResults.replaceChildren();

    if (!q) {
      el.quickArResults.hidden = true;
      return 0;
    }

    const matches = config.arDirectory.filter((ar) =>
      `${ar.name} ${ar.unit} ${ar.phone}`.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      el.quickArResults.hidden = true;
      return 0;
    }

    const header = document.createElement("div");
    header.className = "quick-ar-header";
    header.textContent = `Hasil Cepat Nomor HP AR (${matches.length})`;

    const list = document.createElement("div");
    list.className = "quick-ar-list";

    matches.forEach((ar) => {
      const row = document.createElement("div");
      row.className = "quick-ar-item";

      const info = document.createElement("div");
      info.className = "quick-ar-info";

      const nameRow = document.createElement("div");
      nameRow.className = "quick-ar-name-row";

      const name = document.createElement("span");
      name.className = "quick-ar-name";
      name.textContent = ar.name;

      const unit = document.createElement("span");
      unit.className = "ar-unit";
      unit.textContent = ar.unit;

      nameRow.append(name, unit);

      const phone = document.createElement("span");
      phone.className = "quick-ar-phone";
      phone.textContent = ar.phone;

      info.append(nameRow, phone);

      const actions = document.createElement("div");
      actions.className = "quick-ar-actions";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-copy";
      copyBtn.textContent = "Salin No. HP";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(ar.phone);
          showToast(`No. HP ${ar.name} (${ar.phone}) berhasil disalin.`);
        } catch (_) {
          showToast(`No. HP: ${ar.phone}`);
        }
      });

      const waLink = document.createElement("a");
      waLink.className = "btn btn-wa";
      waLink.href = toWaUrl(ar.phone);
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Chat WA";

      actions.append(copyBtn, waLink);
      row.append(info, actions);
      list.appendChild(row);
    });

    el.quickArResults.append(header, list);
    el.quickArResults.hidden = false;
    return matches.length;
  }

  function handleSearch() {
    const q = el.searchInput.value;
    el.clearSearch.hidden = q.length === 0;

    renderQuickArResults(q);
    const menuCount = renderMenus(q);
    const arCount = renderArDirectory(q);
    const faqCount = renderFaqs(q);

    if (q.trim()) {
      el.searchStatus.textContent = `Menampilkan ${menuCount} menu, ${arCount} kontak AR, dan ${faqCount} panduan untuk "${q.trim()}".`;
    } else {
      el.searchStatus.textContent = "";
    }
  }

  function initSearch() {
    el.searchInput.addEventListener("input", handleSearch);
    el.clearSearch.addEventListener("click", () => {
      el.searchInput.value = "";
      handleSearch();
      el.searchInput.focus();
    });
  }

  // ==========================================================================
  // GERBANG PIN SEDERHANA (NATIVE <dialog>)
  // ==========================================================================
  function isUnlocked() {
    try {
      return sessionStorage.getItem(SESSION_UNLOCK_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function setUnlocked(value) {
    try {
      if (value) {
        sessionStorage.setItem(SESSION_UNLOCK_KEY, "1");
      } else {
        sessionStorage.removeItem(SESSION_UNLOCK_KEY);
      }
    } catch (_) {
      // Abaikan jika sessionStorage tidak tersedia
    }
  }

  function initPinGate() {
    if (!config.pinGate || !config.pinGate.enabled) return;

    el.lockAgainBtn.hidden = false;
    el.pinHint.textContent = config.pinGate.hint || "";

    // Mencegah dialog ditutup dengan tombol Escape saat masih terkunci
    el.pinDialog.addEventListener("cancel", (event) => {
      if (!isUnlocked()) {
        event.preventDefault();
      }
    });

    el.pinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const entered = el.pinInput.value.trim();

      if (entered === String(config.pinGate.pin)) {
        setUnlocked(true);
        el.pinError.hidden = true;
        el.pinError.textContent = "";
        el.pinInput.value = "";
        el.pinDialog.close();
      } else {
        el.pinError.textContent = "PIN tidak sesuai. Silakan periksa kembali.";
        el.pinError.hidden = false;
        el.pinInput.select();
      }
    });

    el.lockAgainBtn.addEventListener("click", () => {
      setUnlocked(false);
      el.pinDialog.showModal();
      el.pinInput.focus();
    });

    if (!isUnlocked()) {
      el.pinDialog.showModal();
    }
  }

  // ==========================================================================
  // SERVICE WORKER (PWA)
  // ==========================================================================
  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {
          // Abaikan diam-diam jika dijalankan via file:// lokal
        });
      });
    }
  }

  // Jalankan semua modul
  initHeader();
  updateClock();
  setInterval(updateClock, 1000);
  initTvMode();
  renderPiketHariIni();
  initPiketEditor();
  initPenerimaanDashboard();
  renderMenus();
  renderArFilters();
  renderArDirectory();
  renderFaqFilters();
  renderFaqs();
  initSearch();
  initPinGate();
  registerServiceWorker();
})();
