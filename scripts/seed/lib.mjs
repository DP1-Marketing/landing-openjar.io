// Shared helpers for the seed scripts. Talks to the Strapi REST API so the same
// commands work against local dev and a deployed instance (change STRAPI_URL +
// STRAPI_WRITE_TOKEN). Reads config from env, falling back to the project .env.
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

function loadEnv() {
  try {
    const txt = readFileSync(new URL("../../.env", import.meta.url), "utf8");
    const out = {};
    for (const line of txt.split("\n")) {
      const t = line.trim();
      if (!t || t.startsWith("#") || !t.includes("=")) continue;
      const i = t.indexOf("=");
      out[t.slice(0, i).trim()] = t
        .slice(i + 1)
        .trim()
        .replace(/^["']|["']$/g, "");
    }
    return out;
  } catch {
    return {};
  }
}

const env = loadEnv();

export const BASE = (
  process.env.STRAPI_URL ||
  env.STRAPI_URL ||
  "http://localhost:1337"
).replace(/\/$/, "");

export const TOKEN = process.env.STRAPI_WRITE_TOKEN || env.STRAPI_WRITE_TOKEN;

export function requireToken() {
  if (!TOKEN) {
    console.error(
      "Missing STRAPI_WRITE_TOKEN (set in env or .env — needs a Full access API token).",
    );
    process.exit(1);
  }
}

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN}`,
};

export async function api(method, path, body) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    throw new Error(
      `${method} ${path} → ${res.status}: ${JSON.stringify(json.error ?? json).slice(0, 400)}`,
    );
  }
  return json;
}

export const q = (obj) => new URLSearchParams(Object.entries(obj)).toString();

/** Upsert a collection-type entry keyed by slug (create or update, published). */
export async function upsertBySlug(plural, data) {
  const found = await api(
    "GET",
    `/${plural}?${q({ "filters[slug][$eq]": data.slug, "pagination[pageSize]": 1 })}`,
  );
  const existing = found.data?.[0];
  if (existing) {
    await api("PUT", `/${plural}/${existing.documentId}`, { data });
    return `updated ${plural}/${data.slug}`;
  }
  await api("POST", `/${plural}`, { data });
  return `created ${plural}/${data.slug}`;
}

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

/**
 * Upload an asset from scripts/seed/assets/ to the Media Library and return its
 * id. Idempotent by file name: if a file with the same name already exists it is
 * reused (no re-upload), so re-running the seed — locally or on prod — never
 * creates duplicate media. Replace the file (keep the name) to swap the image.
 */
export async function uploadMedia(fileName) {
  const found = await api(
    "GET",
    `/upload/files?${q({ "filters[name][$eq]": fileName, "pagination[pageSize]": 1 })}`,
  );
  if (Array.isArray(found) && found[0]?.id) {
    console.log(`  media: reuse "${fileName}" (id ${found[0].id})`);
    return found[0].id;
  }

  const buf = await readFile(new URL(`./assets/${fileName}`, import.meta.url));
  const type = MIME[extname(fileName).toLowerCase()] || "application/octet-stream";
  const fd = new FormData();
  fd.append("files", new Blob([buf], { type }), fileName);

  const res = await fetch(`${BASE}/api/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: fd,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `upload ${fileName} → ${res.status}: ${JSON.stringify(json).slice(0, 300)}`,
    );
  }
  const id = json?.[0]?.id;
  console.log(`  media: uploaded "${fileName}" (id ${id})`);
  return id;
}

/** Upsert a single-type entry (PUT creates or updates). */
export async function upsertSingle(singular, data) {
  await api("PUT", `/${singular}`, { data });
  return `saved single:${singular}`;
}
