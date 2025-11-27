import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const base1 = process.env.STEP1_API || "http://localhost:4001";
  const base2 = process.env.STEP2_API || "http://localhost:4002";

  const params = req.nextUrl.searchParams;
  const page = params.get("page") || "1";
  const limit = params.get("limit") || "10";

  const [res1, res2] = await Promise.all([
    fetch(`${base1}/basicInfo?_page=${page}&_limit=${limit}`, {
      cache: "no-store",
    }),
    fetch(`${base2}/details?_page=${page}&_limit=${limit}`, {
      cache: "no-store",
    }),
  ]);

  const basic = await res1.json();
  const details = await res2.json();

  const merged = basic.map((b: any) => {
    const d = details.find((x: any) => x.email === b.email) || {};
    return { ...b, ...d };
  });

  return Response.json({ data: merged, page: Number(page) });
}
