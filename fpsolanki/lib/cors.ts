const DEFAULT_ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5001",
  "http://localhost:5173",
];

function parseAllowedOrigins(): string[] {
  const configured = process.env.CORS_ORIGIN;

  if (!configured) {
    return DEFAULT_ALLOWED_ORIGINS;
  }

  const origins = configured
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

  return origins.length > 0
    ? origins
    : DEFAULT_ALLOWED_ORIGINS;
}

export const CORS_ALLOW_METHODS =
  "GET, POST, PUT, PATCH, DELETE, OPTIONS";

export const CORS_ALLOW_HEADERS =
  "Content-Type, Authorization, X-Requested-With, Accept";

export const CORS_MAX_AGE = "86400";

export function isOriginAllowed(
  origin: string | null
): origin is string {
  if (!origin) return false;

  const normalized = origin.replace(/\/$/, "");

  return parseAllowedOrigins().includes(normalized);
}

export function buildCorsHeaders(
  origin: string | null
): Headers {
  const headers = new Headers();

  headers.set("Vary", "Origin");

  if (isOriginAllowed(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Credentials", "true");
    headers.set("Access-Control-Allow-Methods", CORS_ALLOW_METHODS);
    headers.set("Access-Control-Allow-Headers", CORS_ALLOW_HEADERS);
    headers.set("Access-Control-Max-Age", CORS_MAX_AGE);
  }

  return headers;
}