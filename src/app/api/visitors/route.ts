import { NextResponse } from "next/server";

/**
 * Persistent visitor counter on Upstash Redis (free tier works on Vercel).
 * Env: UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN. Returns 501 when unset.
 */
export const dynamic = "force-dynamic";
const KEY = "mahesh-foundation:visitors";

async function redis(cmd: "get" | "incr") {
  const url = process.env.UPSTASH_REDIS_REST_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(`${url}/${cmd}/${KEY}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  if (!res.ok) return null;
  const { result } = (await res.json()) as { result: number | string | null };
  return Number(result ?? 0);
}

const respond = (n: number | null) => (n == null ? NextResponse.json({}, { status: 501 }) : NextResponse.json({ count: n }));
export const GET = async () => respond(await redis("get"));
export const POST = async () => respond(await redis("incr"));
