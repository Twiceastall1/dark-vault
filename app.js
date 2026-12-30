/* ==========================================================================
   EDITABLE CONFIGURATION — Customize your site here
   ========================================================================== */

const CONFIG = {
  // Branding
  eyebrow: "FREE CURATED LIST",
  headlineMain: "34 free sites.",
  headlineAccent: "$0.",
  subtitle: "No card. Most need no account.",
  listHeading: "The 34 sites",
  copyright: "© 2026 @x2astall",

  // X (Twitter) account required for Step 02 (post link) and Step 03 (MANDATORY follow)
  xHandle: "x2astall",
  xProfileUrl: "https://x.com/x2astall",

  // Step 02: Paste an exact X post URL here to lock access to one specific post,
  // or leave "" to accept ANY valid status link from CONFIG.xHandle.
  requiredPostUrl: "",

  // Optional extra footer link (e.g. "https://t.me/yourchannel"); leave "" to hide
  communityUrl: "",
  communityLabel: "Join channel",

  // Set false if you don't want Step 01's 18+ confirmation notice
  ageNoticeText:
    "18+ only if your list contains mature content. If restricted where you live, leave this page.",
};

/* ==========================================================================
   DIRECTORY ENTRIES — Fill in real names and URLs before publishing.
   Urls stay hidden until all 3 steps are completed (no Skip option).
   ========================================================================== */

const SITES = [
  // Category 1 (14 slots)
  { category: "Category 1 · Streaming", name: "PORN HUB", url: "https://www.pornhub.com/" },
  { category: "Category 1 · Streaming", name: "XVIDEOS", url: "https://www.xvideos.com/" },
  { category: "Category 1 · Streaming", name: "XNXX", url: "https://www.xnxx.com/" },
  { category: "Category 1 · Streaming", name: "XHAMSTER", url: "https://xhamster.com/" },
  { category: "Category 1 · Streaming", name: "RED TUBE", url: "https://www.redtube.com/" },
  { category: "Category 1 · Streaming", name: "YOU PORN", url: "https://www.youporn.com/" },
  { category: "Category 1 · Streaming", name: "SPANK BANG", url: "https://spankbang.com/" },
  { category: "Category 1 · Streaming", name: "EPORNER", url: "https://www.eporner.com/" },
  { category: "Category 1 · Streaming", name: "PORNTREX", url: "https://www.porntrex.com/" },
  { category: "Category 1 · Streaming", name: "TUBE8", url: "https://www.tube8.com/" },
  { category: "Category 1 · Streaming", name: "KEEZ MOVIES", url: "https://www.youporn.com/" },
  { category: "Category 1 · Streaming", name: "DR TUBER", url: "https://m.drtuber.com/" },
  { category: "Category 1 · Streaming", name: "HCLIPS", url: "https://www.hclips.com/" },
  { category: "Category 1 · Streaming", name: "TNAFLIX", url: "https://www.tnaflix.com/" },

  // Category 2 (1 slot)
  { category: "Category 2 · Live", name: "CHATURBATE", url: "https://chaturbate.com/" },

  // Category 3 (5 slots)
  { category: "Category 3 · Media & Reels", name: "IMAGE FAP", url: "https://www.imagefap.com/" },
  { category: "Category 3 · Media & Reels", name: "PORNPICS", url: "https://www.pornpics.com/" },
  { category: "Category 3 · Media & Reels", name: "SEXCOM", url: "https://www.sex.com/en" },
  { category: "Category 3 · Media & Reels", name: "PINTEREST 18+", url: "https://www.pinterest.com/" },
  { category: "Category 3 · Media & Reels", name: "REDDIT NSFW", url: "https://www.reddit.com/r/nsfw" },

  // Category 4 (3 slots)
  { category: "Category 4 · Communities", name: "GAYTUBE", url: "https://www.gaytube.com/" },
  { category: "Category 4 · Communities", name: "WAYBIG", url: "https://www.waybig.com/" },
  { category: "Category 4 · Communities", name: "QUEERCLICK", url: "https://www.queerclick.com/" },

  // Category 5 (3 slots)
  { category: "Category 5 · Art & Design", name: "RULE34", url: "https://rule34.xxx/" },
  { category: "Category 5 · Art & Design", name: "GELBOORU", url: "https://www.gelbooru.com/" },
  { category: "Category 5 · Art & Design", name: "DANBOORU", url: "https://www.danbooru.donmai.us/" },

  // Category 6 (5 slots)
  { category: "Category 6 · Reading", name: "LITEROTICA", url: "https://www.literotica.com/" },
  { category: "Category 6 · Reading", name: "STORIES ONLINE", url: "https://www.storiesonline.net/" },
  { category: "Category 6 · Reading", name: "SEX STORIES", url: "https://www.sexstories.com/" },
  { category: "Category 6 · Reading", name: "LUSH STORIES", url: "https://www.lushstories.com/" },
  { category: "Category 6 · Reading", name: "ASSTR", url: "https://www.asstr.org/" },

  // Category 7 (3 slots)
  { category: "Category 7 · Tools & Databases", name: "IAFD", url: "https://www.iafd.com/" },
  { category: "Category 7 · Tools & Databases", name: "FREEONES", url: "https://www.freeones.com/" },
  { category: "Category 7 · Tools & Databases", name: "BOOBPEDIA", url: "https://www.boobpedia.com/" },
];

/* ==========================================================================
   State & Helpers
   ========================================================================== */

const STORAGE_KEY = "dark_vault_state_v1";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ageOk: Boolean(parsed.ageOk),
        postOk: Boolean(parsed.postOk),
        followOk: Boolean(parsed.followOk),
      };
    }
  } catch {
    // ignore storage restrictions
  }
  return { ageOk: false, postOk: false, followOk: false };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage restrictions
  }
}

let state = loadState();
let searchQuery = "";

function parseXPostUrl(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }
  const allowedHosts = new Set([
    "x.com",
    "www.x.com",
    "mobile.x.com",
    "twitter.com",
    "www.twitter.com",
    "mobile.twitter.com",
  ]);
  if (!allowedHosts.has(parsed.hostname.toLowerCase())) return null;
  const match = parsed.pathname.match(/^\/([A-Za-z0-9_]{1,15})\/status(?:es)?\/(\d+)\/?$/i);
  if (!match) return null;
  return { handle: match[1].toLowerCase(), statusId: match[2] };
}

function validatePostLink(raw) {
  const handle = CONFIG.xHandle.replace(/^@/, "").toLowerCase();
  const trimmed = (raw || "").trim();
  if (!trimmed) {
    return { ok: false, error: `Paste an X post link from @${CONFIG.xHandle} first.` };
  }
  const post = parseXPostUrl(trimmed);
  if (!post) {
    return {
      ok: false,
      error: `Please paste a valid X link (example: https://x.com/${CONFIG.xHandle}/status/...).`,
    };
  }
  const expectedPost = CONFIG.requiredPostUrl ? parseXPostUrl(CONFIG.requiredPostUrl) : null;
  if (expectedPost) {
    if (post.statusId !== expectedPost.statusId) {
      return {
        ok: false,
        error: `That doesn't match the required post from @${CONFIG.xHandle}. Copy the exact post link and try again.`,
      };
    }
    return { ok: true };
  }
  if (handle && post.handle !== handle) {
    return {
      ok: false,
      error: `That post isn't from @${CONFIG.xHandle}. Copy a post link directly from @${CONFIG.xHandle}.`,
    };
  }
  return { ok: true };
}

function isUnlocked() {
  return state.ageOk && state.postOk && state.followOk;
}

function getCompletedCount() {
  return Number(state.ageOk) + Number(state.postOk) + Number(state.followOk);
}

/* ==========================================================================
   DOM References
   ========================================================================== */

const eyebrow = document.getElementById("eyebrow");
const headline = document.getElementById("headline");
const subtitle = document.getElementById("subtitle");
const gateTitle = document.getElementById("gateTitle");
const progressCount = document.getElementById("progressCount");
const progressFill = document.getElementById("progressFill");

const ageBtn = document.getElementById("ageBtn");
const status1 = document.getElementById("status1");

const step2Desc = document.getElementById("step2Desc");
const postInput = document.getElementById("postInput");
const verifyBtn = document.getElementById("verifyBtn");
const status2 = document.getElementById("status2");
const postError = document.getElementById("postError");

const step3Title = document.getElementById("step3Title");
const step3ProfileLink = document.getElementById("step3ProfileLink");
const followBtn = document.getElementById("followBtn");
const status3 = document.getElementById("status3");

const unlockBanner = document.getElementById("unlockBanner");
const noticeLine1 = document.getElementById("noticeLine1");
const listHeading = document.getElementById("listHeading");
const lockBadge = document.getElementById("lockBadge");
const unlockedControls = document.getElementById("unlockedControls");
const searchInput = document.getElementById("searchInput");
const siteList = document.getElementById("siteList");

const footerCopy = document.getElementById("footerCopy");
const footerFollow = document.getElementById("footerFollow");
const footerCommunity = document.getElementById("footerCommunity");
const resetBtn = document.getElementById("resetBtn");

/* ==========================================================================
   Rendering
   ========================================================================== */

function applyConfigCopy() {
  eyebrow.textContent = CONFIG.eyebrow;
  headline.innerHTML = `${CONFIG.headlineMain} <span class="accent">${CONFIG.headlineAccent}</span>`;
  subtitle.textContent = CONFIG.subtitle;
  gateTitle.textContent = `Unlock all ${SITES.length}`;
  listHeading.textContent = CONFIG.listHeading;
  noticeLine1.textContent = CONFIG.ageNoticeText;
  footerCopy.textContent = CONFIG.copyright;

  const targetStep2Url = CONFIG.requiredPostUrl || CONFIG.xProfileUrl;
  step2Desc.innerHTML = CONFIG.requiredPostUrl
    ? `Copy and paste the link to <a href="${targetStep2Url}" target="_blank" rel="noopener noreferrer" class="inline-link">this post on @${CONFIG.xHandle}</a> using the share arrow.`
    : `Any post from <a href="${targetStep2Url}" target="_blank" rel="noopener noreferrer" class="inline-link">@${CONFIG.xHandle}</a> works — copy its link with the share arrow.`;

  step3Title.textContent = `Follow @${CONFIG.xHandle}`;
  step3ProfileLink.textContent = `@${CONFIG.xHandle}`;
  step3ProfileLink.href = CONFIG.xProfileUrl;
  followBtn.href = CONFIG.xProfileUrl;
  footerFollow.textContent = `Follow @${CONFIG.xHandle}`;
  footerFollow.href = CONFIG.xProfileUrl;

  if (CONFIG.communityUrl) {
    footerCommunity.href = CONFIG.communityUrl;
    footerCommunity.textContent = CONFIG.communityLabel;
    footerCommunity.hidden = false;
  } else {
    footerCommunity.hidden = true;
  }
}

function renderGate() {
  const doneCount = getCompletedCount();
  const unlocked = isUnlocked();

  progressCount.textContent = `${doneCount} of 3 complete`;
  progressFill.style.width = `${Math.round((doneCount / 3) * 100)}%`;
  progressFill.classList.toggle("is-complete", unlocked);

  // Step 01
  ageBtn.classList.toggle("is-done", state.ageOk);
  ageBtn.disabled = state.ageOk;
  ageBtn.textContent = state.ageOk ? "Confirmed 18+ ✓" : "I'm 18 or older";
  status1.hidden = !state.ageOk;
  status1.className = "step-status is-done";

  // Step 02
  verifyBtn.classList.toggle("is-done", state.postOk);
  verifyBtn.disabled = state.postOk;
  verifyBtn.textContent = state.postOk ? "Post link verified ✓" : "Verify & Unlock";
  postInput.disabled = state.postOk;
  status2.hidden = !state.postOk;
  status2.className = "step-status is-done";

  // Step 03 (REQUIRED — no skip button)
  followBtn.classList.toggle("is-done", state.followOk);
  followBtn.textContent = state.followOk
    ? `Following @${CONFIG.xHandle} ✓`
    : `Follow @${CONFIG.xHandle} ↗`;
  if (state.followOk) {
    status3.textContent = "Done";
    status3.className = "step-status is-done";
  } else {
    status3.textContent = "Required";
    status3.className = "step-status is-required";
  }

  unlockBanner.hidden = !unlocked;
  unlockBanner.textContent = `All 3 steps complete — all ${SITES.length} entries below are now unlocked.`;
  lockBadge.textContent = unlocked ? "UNLOCKED" : "LOCKED";
  lockBadge.classList.toggle("is-unlocked", unlocked);
  unlockedControls.hidden = !unlocked;
}

function renderList() {
  const unlocked = isUnlocked();
  const q = searchQuery.trim().toLowerCase();

  // Group entries preserving order and global index (01..34)
  const groups = new Map();
  let matchedCount = 0;

  SITES.forEach((site, idx) => {
    if (unlocked && q) {
      const hay = `${site.name} ${site.category}`.toLowerCase();
      if (!hay.includes(q)) return;
    }
    matchedCount++;
    if (!groups.has(site.category)) groups.set(site.category, []);
    groups.get(site.category).push({ site, num: String(idx + 1).padStart(2, "0") });
  });

  siteList.innerHTML = "";

  if (matchedCount === 0) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.textContent = "No matching entries found.";
    siteList.appendChild(empty);
    return;
  }

  groups.forEach((items, categoryName) => {
    const groupEl = document.createElement("div");
    groupEl.className = "site-group";

    const label = document.createElement("div");
    label.className = "group-label";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = categoryName;
    const countSpan = document.createElement("span");
    countSpan.textContent = String(items.length);
    label.append(nameSpan, countSpan);

    const itemsWrap = document.createElement("div");
    itemsWrap.className = "group-items";

    items.forEach(({ site, num }) => {
      const hasUrl = Boolean(site.url && /^https?:\/\//i.test(site.url));
      const row = document.createElement(unlocked && hasUrl ? "a" : "div");
      row.className = "site";

      if (!unlocked) {
        row.classList.add("is-locked");
      } else if (hasUrl) {
        row.href = site.url;
        row.target = "_blank";
        row.rel = "noopener noreferrer";
      } else {
        row.classList.add("is-placeholder");
      }

      const left = document.createElement("div");
      left.className = "site-left";

      const idxEl = document.createElement("span");
      idxEl.className = "site-index";
      idxEl.textContent = num;

      const titleEl = document.createElement("span");
      titleEl.className = "site-name";
      titleEl.textContent = site.name;

      left.append(idxEl, titleEl);

      const tag = document.createElement("span");
      tag.className = "site-tag";
      if (!unlocked) {
        tag.textContent = "LOCKED";
      } else if (hasUrl) {
        tag.textContent = "OPEN ↗";
      } else {
        tag.textContent = "ADD URL";
      }

      row.append(left, tag);
      itemsWrap.appendChild(row);
    });

    groupEl.append(label, itemsWrap);
    siteList.appendChild(groupEl);
  });
}

function renderAll() {
  renderGate();
  renderList();
}

/* ==========================================================================
   Events
   ========================================================================== */

ageBtn.addEventListener("click", () => {
  state.ageOk = true;
  saveState();
  renderAll();
});

verifyBtn.addEventListener("click", () => {
  const result = validatePostLink(postInput.value);
  if (result.ok) {
    postError.hidden = true;
    state.postOk = true;
    saveState();
    renderAll();
  } else {
    postError.textContent = result.error;
    postError.hidden = false;
  }
});

postInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") verifyBtn.click();
});

// Defer UI update slightly so the browser always opens the X link first
followBtn.addEventListener("click", () => {
  if (state.followOk) return;
  state.followOk = true;
  saveState();
  setTimeout(renderAll, 50);
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  renderList();
});

resetBtn.addEventListener("click", () => {
  state = { ageOk: false, postOk: false, followOk: false };
  searchQuery = "";
  postInput.value = "";
  searchInput.value = "";
  postError.hidden = true;
  saveState();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ==========================================================================
   Init
   ========================================================================== */

applyConfigCopy();
renderAll();
