export interface Env {
  FB_APP_ID: string;
  FB_APP_SECRET?: string;
  ADMIN_KEY: string;
  STATE_SECRET: string;
  TG_TOKEN?: string;
  TG_CHAT?: string;
  FB_SCOPE?: string;
  REDIRECT_AFTER?: string;
  BASE_URL?: string;
  GEO?: string;
  KV_TTL?: string;
  HITS: KVNamespace;
}
