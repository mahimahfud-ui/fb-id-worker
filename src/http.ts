import type { Request } from "express";
import type { Env } from "./types.js";

export const deviceOf = (ua: string): string =>
  /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";

export const ipOf = (req: Request): string => {
  const xf = req.headers["x-forwarded-for"];
  if (typeof xf === "string" && xf.length) return xf.split(",")[0].trim();
  if (Array.isArray(xf) && xf[0]) return xf[0].split(",")[0].trim();
  return req.ip || req.socket.remoteAddress || "?";
};

export const geoOf = (_req: Request, env: Env): string => {
  if (env.GEO === "0") return "-";
  // No Cloudflare geo on Render. Can be extended later with a free IP API.
  return "-";
};

export const origin = (req: Request, env: Env): string => {
  if (env.BASE_URL) return env.BASE_URL.replace(/\/+$/, "");
  const proto = (req.headers["x-forwarded-proto"] as string) || req.protocol || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
  return `${proto}://${host}`;
};

export function safeRedirect(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : fallback;
  } catch {
    return fallback;
  }
}

export async function telegram(env: Env, text: string, photo?: string): Promise<void> {
  if (!env.TG_TOKEN || !env.TG_CHAT) return;
  const url =
    `https://api.telegram.org/bot${env.TG_TOKEN}/` + (photo ? "sendPhoto" : "sendMessage");
  const body = new URLSearchParams({ chat_id: env.TG_CHAT, parse_mode: "HTML" });
  if (photo) {
    body.set("photo", photo);
    body.set("caption", text.slice(0, 1000));
  } else {
    body.set("text", text);
    body.set("disable_web_page_preview", "true");
  }
  await fetch(url, { method: "POST", body }).catch(() => {});
}
