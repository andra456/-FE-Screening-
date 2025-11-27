import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const base = process.env.STEP1_API || "http://localhost:4001";
  const params = req.nextUrl.searchParams;
  const qs = new URLSearchParams();
  ["name_like", "_page", "_limit"].forEach((k) => {
    const v = params.get(k);
    if (v) qs.set(k, v);
  });
  const url = `${base}/departments?${qs.toString()}`;
  const res = await fetch(url, { cache: "no-store" });
  const data = await res.json();
  return Response.json(data);
}
