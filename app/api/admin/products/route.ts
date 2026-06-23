import { NextResponse } from "next/server";
import { originals, prints } from "@/data/catalog";

export async function GET() {
  return NextResponse.json({ originals, prints });
}

export async function POST(request: Request) {
  const payload = await request.json();
  return NextResponse.json({ ok: true, product: payload }, { status: 201 });
}
