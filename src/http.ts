import type { Env } from "./types";

export const html = (body: string, status = 200): Response =>
  new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html;charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer-when-downgrade",
    },
  });

export const json = (o: unknown, status = 200): Response =>
  new Response(JSON.stringify(o, null, 2), {
    status,
    headers: { "Content-Type": "application/json", "X-Robots-Tag": "noindex" },
  });

export const getCookie = (req: Request, name: string): string =>
  (req.headers.get("Cookie") || "")
    .split(/;\s*/)
    .find((c) => c.startsWith(name + "="))
    ?.slice(name.length + 1) || "";

export const sessionCookie = (value: string, max = 600): string =>
  `s=${value}; Path=/; Max-Age=${max}; HttpOnly; Secure; SameSite=Lax`;

export const clearCookie = (): string => "s=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax";

export const ipOf = (req: Request): string =>
  req.headers.get("CF-Connecting-IP") || "?";

export const deviceOf = (ua: string): string =>
  /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";

export const geoOf = (req: Request, env: Env): string => {
  if (env.GEO === "0") return "-";
  const cf = ((req as unknown as { cf?: Record<string, unknown> }).cf) || {};
  return (
    [cf.city, cf.region, cf.country, cf.asn && `AS${cf.asn}`]
      .filter(Boolean)
      .join(", ") || "-"
  );
};

export const origin = (req: Request, env: Env): string =>
  env.BASE_URL?.replace(/\/+$/, "") || new URL(req.url).origin;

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
