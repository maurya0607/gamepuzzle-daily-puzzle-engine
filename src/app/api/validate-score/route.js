import { NextResponse } from "next/server";

/**
 * POST /api/validate-score
 * Body: { score, lives }
 */
export async function POST(req) {
  try {
    const { score, lives } = await req.json();

    if (score < 0 || lives < 0) {
      return NextResponse.json(
        { valid: false, message: "Invalid score or lives" },
        { status: 400 }
      );
    }

    // Simple anti-cheat logic
    if (score > 100000) {
      return NextResponse.json(
        { valid: false, message: "Score too high (possible cheating)" },
        { status: 403 }
      );
    }

    return NextResponse.json({
      valid: true,
      message: "Score accepted",
    });
  } catch (error) {
    return NextResponse.json(
      { valid: false, error: error.message },
      { status: 500 }
    );
  }
}
