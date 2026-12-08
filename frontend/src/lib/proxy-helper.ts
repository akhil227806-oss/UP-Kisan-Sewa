export function getFastApiBase(): string {
  const configured =
    process.env.BACKEND_API_URL ||
    (process.env.NEXT_PUBLIC_API_URL?.startsWith("http")
      ? process.env.NEXT_PUBLIC_API_URL
      : "") ||
    "http://127.0.0.1:8000/api/v1";
  return configured.replace(/\/$/, "");
}

export async function proxyFastApi(
  subPath: string,
  init?: RequestInit,
  timeoutMs = 1500
): Promise<Response | null> {
  try {
    const base = getFastApiBase();
    const url = `${base}${subPath.startsWith("/") ? subPath : `/${subPath}`}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(url, {
      ...init,
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) return res;
  } catch {
    // FastAPI offline — caller handles local DB persistence
  }
  return null;
}

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
};
