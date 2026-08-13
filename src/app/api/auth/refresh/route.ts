import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  signAccessToken,
  verifyRefreshToken,
  getTokenFromHeader,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { refreshToken: bodyToken } = await request.json();
    const token = bodyToken || getTokenFromHeader(request.headers.get("authorization"));

    if (!token) {
      return NextResponse.json({ error: "Refresh token required" }, { status: 400 });
    }

    const payload = verifyRefreshToken(token);
    const stored = await prisma.refreshToken.findUnique({ where: { token } });

    if (!stored || stored.expiresAt < new Date()) {
      return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 });
    }

    const accessToken = signAccessToken({
      userId: payload.userId,
      email: payload.email,
    });

    return NextResponse.json({ accessToken });
  } catch {
    return NextResponse.json({ error: "Token refresh failed" }, { status: 401 });
  }
}
