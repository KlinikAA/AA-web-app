import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const sourcesPath = path.join(rootDir, "src", "data", "sources.json");
const outputPath = path.join(rootDir, "src", "data", "citations.json");

const CROSSREF_BASE = ["https:", "", "api.crossref.org"].join("/");
const ORCID_BASE = ["https:", "", "pub.orcid.org"].join("/");
const MAILTO = "fahim@its.ac.id";

const Q1_JOURNALS = [
  "linear algebra and its applications",
  "discrete event dynamic systems",
  "computers, materials & continua",
  "ieee transactions",
  "automatica",
  "ieee access",
  "stochastics",
  "fuzzy sets and systems",
  "chaos, solitons",
  "nonlinear analysis",
  "journal of functional analysis",
  "applied mathematics and computation",
  "systems & control letters",
  "international journal of control",
  "journal of the franklin institute",
  "information sciences",
  "expert systems with applications",
  "international journal of fuzzy systems",
  "applied soft computing",
  "ieee control systems letters",
  "european journal of control",
  "applied mathematics & optimization",
  "journal of mathematical analysis and applications",
  "ieee journal of biomedical and health informatics",
  "international journal of electrical power & energy systems",
  "journal of king saud university - computer and information sciences",
  "stochastics and partial differential equations",
  "physical review e",
  "theoretical computer science",
  "heliyon",
  "communications in algebra",
];

const CONFERENCE_PATTERNS = [
  /conference/i,
  /proceedings/i,
  /symposium/i,
  /lecture notes in/i,
  /workshop/i,
  /aip conf/i,
  /journal of physics: conference/i,
  /iop conference/i,
  /ieee international/i,
  /seminar/i,
  /ifac-papersonline/i,
  /procedia computer science/i,
  /epic series/i,
  /european control/i,
  /american control/i,
];

const NATIONAL_PATTERNS = [
  /sewagati/i,
  /cauchy/i,
  /jurnal/i,
  /barekeng/i,
  /jambura/i,
  /limits/i,
  /abdimas/i,
  /square\s*:/i,
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeEntities(value) {
  if (!value) return "";
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripTags(value) {
  if (!value) return "";
  return decodeEntities(value.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function parseAuthors(authors) {
  if (!Array.isArray(authors)) return [];
  return authors
    .map((author) => {
      const parts = [author.given, author.family].filter(Boolean);
      return stripTags(parts.join(" ").trim() || author.name || "");
    })
    .filter(Boolean);
}

function parseYear(message) {
  const candidates = [
    message.published?.["date-parts"]?.[0]?.[0],
    message["published-print"]?.["date-parts"]?.[0]?.[0],
    message["published-online"]?.["date-parts"]?.[0]?.[0],
    message.issued?.["date-parts"]?.[0]?.[0],
  ];
  return candidates.find((year) => typeof year === "number") ?? new Date().getFullYear();
}

function inferType(message, journal, explicitType) {
  if (explicitType) return explicitType;
  const crType = String(message.type || "").toLowerCase();
  const j = journal.toLowerCase();
  if (
    crType.includes("proceedings") ||
    CONFERENCE_PATTERNS.some((rx) => rx.test(journal))
  ) {
    return "Konferensi";
  }
  if (
    NATIONAL_PATTERNS.some((rx) => rx.test(journal)) &&
    !/jims|indonesian mathematical society/i.test(journal)
  ) {
    return "Nasional";
  }
  if (Q1_JOURNALS.some((q) => j.includes(q))) {
    return "Q1";
  }
  return "Q2";
}

function inferCategory(title, defaultCategory, explicitCategory) {
  if (explicitCategory) return explicitCategory;
  const t = title.toLowerCase();
  if (/pengajaran|pembelajaran|education|learning|siswa|guru|olimpiade|didaktik/i.test(t)) {
    return "Pembelajaran";
  }
  if (/max-plus|min-max|tropical|algebra|ring|group|grup|graph|graf|metric dimension|fuzzy|near|latin|matrix|eigenspace|cayley/i.test(t)) {
    return "Aljabar";
  }
  if (/fixed point|metric space|stochastic|wavelet|differential|banach|hilbert|cauchy problem|contractive|heat equation|operator|analysis|stieltjes/i.test(t)) {
    return "Analisis";
  }
  if (/control|verification|uppaal|model|predict|forest|gis|carbon|machine learning|diabetes|disease|cancer|production|traffic|queue|autonomous|petri net|automata/i.test(t)) {
    return "Terapan";
  }
  return defaultCategory || "Analisis";
}

function cleanDoi(raw) {
  return String(raw || "")
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/\/meta$/i, "")
    .replace(/[.,;)\]]+$/, "");
}

function formatCrossrefWork(message, entry) {
  const doi = cleanDoi(message.DOI || entry.doi);
  const title = stripTags(Array.isArray(message.title) ? message.title[0] : doi);
  const journal = stripTags(
    Array.isArray(message["container-title"]) && message["container-title"][0]
      ? message["container-title"][0]
      : message.publisher || "Publikasi Ilmiah",
  );
  return {
    title,
    authors: parseAuthors(message.author),
    journal,
    year: parseYear(message),
    volume: message.volume || undefined,
    issue: message.issue || undefined,
    pages: message.page || undefined,
    doi,
    type: inferType(message, journal, entry.explicit ? entry.type : undefined),
    category: inferCategory(
      title,
      entry.category,
      entry.explicit ? entry.category : undefined,
    ),
    abstract: stripTags(message.abstract) || "",
  };
}

async function fetchJsonWithRetry(url, headers, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const response = await fetch(url, { headers });
    if (response.ok) {
      return await response.json();
    }
    if ((response.status === 429 || response.status >= 500) && attempt < retries) {
      const retryAfter = Number(response.headers.get("retry-after"));
      const delay = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 1200 * (attempt + 1);
      await sleep(delay);
      continue;
    }
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
}

async function fetchCrossrefBatch(entries) {
  const resultMap = new Map();
  const batchSize = 25;
  const headers = {
    Accept: "application/json",
    "User-Agent": `Lab-AAP-ITS-Website/1.0 (mailto:${MAILTO})`,
  };

  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    const filter = batch.map((e) => `doi:${e.doi}`).join(",");
    const url = new URL("/works", CROSSREF_BASE);
    url.searchParams.set("filter", filter);
    url.searchParams.set("rows", String(batch.length + 5));
    url.searchParams.set("mailto", MAILTO);
    try {
      const payload = await fetchJsonWithRetry(url.toString(), headers);
      const items = payload.message?.items ?? [];
      const byLower = new Map(batch.map((e) => [e.doi.toLowerCase(), e]));
      for (const work of items) {
        const key = cleanDoi(work.DOI).toLowerCase();
        const entry = byLower.get(key);
        if (entry) {
          resultMap.set(key, formatCrossrefWork(work, entry));
        }
      }
    } catch (error) {
      console.warn("Crossref batch error:", error instanceof Error ? error.message : String(error));
    }
    if (i + batchSize < entries.length) {
      await sleep(350);
    }
  }

  const missing = entries.filter((e) => !resultMap.has(e.doi.toLowerCase()));
  for (const entry of missing) {
    const url = new URL(`/works/${encodeURIComponent(entry.doi)}`, CROSSREF_BASE);
    url.searchParams.set("mailto", MAILTO);
    try {
      const payload = await fetchJsonWithRetry(url.toString(), headers, 2);
      if (payload.message) {
        resultMap.set(entry.doi.toLowerCase(), formatCrossrefWork(payload.message, entry));
      }
    } catch (error) {
      console.warn(`Crossref skip ${entry.doi}:`, error instanceof Error ? error.message : String(error));
    }
    await sleep(300);
  }

  return resultMap;
}

async function fetchOrcidDois(orcidEntry) {
  const orcidId = typeof orcidEntry === "string" ? orcidEntry : orcidEntry.orcid;
  const url = new URL(`/v3.0/${encodeURIComponent(orcidId)}/works`, ORCID_BASE);
  const payload = await fetchJsonWithRetry(url.toString(), {
    Accept: "application/json",
  });
  const groups = Array.isArray(payload.group) ? payload.group : [];
  const entries = [];
  for (const group of groups) {
    const externalIds = group["external-ids"]?.["external-id"] ?? [];
    const doiItem = externalIds.find(
      (item) =>
        String(item["external-id-type"]).toLowerCase() === "doi" &&
        item["external-id-value"],
    );
    if (doiItem) {
      const doi = cleanDoi(doiItem["external-id-value"]);
      if (!doi || /^10\.48550\/arxiv/i.test(doi)) continue;
      entries.push({
        doi,
        category:
          typeof orcidEntry === "object" && orcidEntry.category
            ? orcidEntry.category
            : "Analisis",
        explicit: false,
      });
    }
  }
  return entries;
}

async function loadExistingCache() {
  try {
    const raw = await readFile(outputPath, "utf8");
    const parsed = JSON.parse(raw);
    const map = new Map();
    for (const item of parsed.items ?? []) {
      if (item.doi) map.set(cleanDoi(item.doi).toLowerCase(), item);
    }
    return map;
  } catch {
    return new Map();
  }
}

async function main() {
  const rawSources = await readFile(sourcesPath, "utf8");
  const sources = JSON.parse(rawSources);
  const existingCache = await loadExistingCache();

  const doiMap = new Map();
  for (const entry of sources.dois ?? []) {
    const normalized =
      typeof entry === "string"
        ? { doi: cleanDoi(entry), explicit: false }
        : { ...entry, doi: cleanDoi(entry.doi), explicit: true };
    if (normalized.doi) {
      doiMap.set(normalized.doi.toLowerCase(), normalized);
    }
  }

  for (const orcidEntry of sources.orcids ?? []) {
    try {
      const orcidDois = await fetchOrcidDois(orcidEntry);
      for (const entry of orcidDois) {
        if (!doiMap.has(entry.doi.toLowerCase())) {
          doiMap.set(entry.doi.toLowerCase(), entry);
        }
      }
    } catch (error) {
      console.warn(error instanceof Error ? error.message : String(error));
    }
  }

  const entries = Array.from(doiMap.values());
  const fetchedMap = await fetchCrossrefBatch(entries);

  const merged = [];
  for (const entry of entries) {
    const key = entry.doi.toLowerCase();
    const fresh = fetchedMap.get(key);
    if (fresh) {
      merged.push(fresh);
    } else if (existingCache.has(key)) {
      merged.push(existingCache.get(key));
    }
  }

  if (merged.length === 0) {
    throw new Error("No citations fetched; preserving existing citations.json");
  }

  merged.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  const items = merged.map((item, idx) => ({ ...item, id: 1000 + idx }));

  const output = {
    syncedAt: new Date().toISOString(),
    items,
  };
  await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log(`Synced ${items.length} citations from ${entries.length} unique DOIs to src/data/citations.json`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
