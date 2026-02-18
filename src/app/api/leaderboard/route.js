import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET Leaderboard (Top 10)
export async function GET() {
  try {
    const data = await prisma.leaderboard.findMany({
      orderBy: { score: "desc" },
      take: 10,
      select: {
        id: true,
        username: true,
        email: true,
        score: true,
        createdAt: true,
      },
    });

    return NextResponse.json(data);
  } catch (err) {
    console.error("GET Leaderboard error:", err);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}

// POST Save Score
export async function POST(req) {
  try {
    const body = await req.json();
    console.log("POST BODY:", body);

    const { username, email, score } = body;

    // SAFE FIXES
    const result = await prisma.leaderboard.create({
      data: {
        username,
        email: email || null,        // email optional
        score: Number(score),        // force int
      },
    });

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("DB ERROR:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
