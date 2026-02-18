import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    const formattedEmail = email.toLowerCase().trim();

    // Check existing user
    const existingUser = await prisma.users.findUnique({
      where: { email: formattedEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 409 }
      );
    }

    //  Hash password
    const hashedPassword = await bcrypt.hash(password.trim(), 10);

    // Create user
    const user = await prisma.users.create({
      data: {
        name: name.trim(),
        email: formattedEmail,
        password: hashedPassword,
        provider: "credentials",
      },
    });

    // Remove password before sending response
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        user: userWithoutPassword,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
