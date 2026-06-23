import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { otp } = await request.json();
  return NextResponse.json({ verified: otp === "123456" });
}
