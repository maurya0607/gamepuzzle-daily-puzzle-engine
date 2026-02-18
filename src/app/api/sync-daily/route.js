import { NextResponse } from "next/server";
import { generateSeed } from "@/lib/seed";

/**
 * GET /api/sync-daily
 */
export async function GET() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const seed = generateSeed(today);

    return NextResponse.json({
      success: true,
      date: today,
      seed,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
