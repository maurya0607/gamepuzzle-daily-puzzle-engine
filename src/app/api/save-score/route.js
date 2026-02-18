import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { username, email, score } = await req.json();

    if (!username || score == null) {
      return NextResponse.json(
        { error: "Missing username or score" },
        { status: 400 }
      );
    }

    const result = await prisma.leaderboard.create({
      data: {
        username,
        email, // optional hai — null bhi chalega
        score,
      },
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("Leaderboard error:", err);
    return NextResponse.json({ error: "DB Error" }, { status: 500 });
  }
}
