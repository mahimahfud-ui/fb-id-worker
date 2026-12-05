import type { Hit } from "./types.js";

/** In-memory store. Data is lost on restart (Render free disk is ephemeral). */
const hits = new Map<string, Hit>();

export function putHit(hit: Hit): void {
  hits.set(hit.key, hit);
  // keep last 2000 only
  if (hits.size > 2000) {
    const keys = [...hits.keys()].slice(0, hits.size - 2000);
    for (const k of keys) hits.delete(k);
  }
}

export function getHit(key: string): Hit | undefined {
  return hits.get(key);
}

export function deleteHit(key: string): boolean {
  return hits.delete(key);
}

export function listHits(limit = 50, offset = 0): { rows: Hit[]; total: number } {
  const all = [...hits.values()].sort((a, b) => b.time.localeCompare(a.time));
  return {
    rows: all.slice(offset, offset + limit),
    total: all.length,
  };
}

export function latestHit(): Hit | undefined {
  const { rows } = listHits(1);
  return rows[0];
}

export function allHits(): Hit[] {
  return [...hits.values()].sort((a, b) => b.time.localeCompare(a.time));
}
