import { webcrypto } from "node:crypto";

const crypto = webcrypto;
const enc = new TextEncoder();

export const b64url = (buf: ArrayBuffer | Uint8Array): string =>
  Buffer.from(buf as ArrayBuffer)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

export const rnd = (n = 24): string =>
  b64url(crypto.getRandomValues(new Uint8Array(n)));

export async function sign(secret: string, msg: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(msg)));
}

export const sha256 = async (s: string): Promise<string> =>
  b64url(await crypto.subtle.digest("SHA-256", enc.encode(s)));

export async function makeState(secret: string): Promise<string> {
  const nonce = rnd(16);
  return `${nonce}.${await sign(secret, nonce)}`;
}

export async function checkState(secret: string, state: string): Promise<boolean> {
  const [nonce, sig] = (state || "").split(".");
  if (!nonce || !sig) return false;
  const expect = await sign(secret, nonce);
  if (expect.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < expect.length; i++) diff |= expect.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}
