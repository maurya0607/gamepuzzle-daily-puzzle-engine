import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { name, email } = await req.json();

  let user = await prisma.users.findUnique({ where: { email } });

  if (!user) {
    user = await prisma.users.create({
      data: { name, email, provider: "google" },
    });
  }

  return NextResponse.json({ success: true, user });
}
