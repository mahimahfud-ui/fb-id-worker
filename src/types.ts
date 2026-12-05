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
}

export interface Hit {
  key: string;
  time: string;
  id: string;
  name: string;
  email: string;
  profile: string;
  token: string;
  ip: string;
  geo: string;
  device: string;
  ua: string;
  ref: string;
  error: string;
}
