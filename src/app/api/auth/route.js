 
// import prisma from "@/lib/prisma";
// import bcrypt from "bcryptjs";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const { email, password } = await req.json();

//     const user = await prisma.users.findUnique({
//       where: { email: email.toLowerCase().trim() },
//     });

//     if (!user) {
//       return NextResponse.json(
//         { success: false, message: "User not found" },
//         { status: 404 }
//       );
//     }

//     const isMatch = await bcrypt.compare(
//       password.trim(),
//       user.password
//     );

//     if (!isMatch) {
//       return NextResponse.json(
//         { success: false, message: "Invalid password" },
//         { status: 401 }
//       );
//     }

//     //  RETURN USER DATA (without password)
//     return NextResponse.json(
//       {
//         success: true,
//         message: "Login successful",
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//         },
//       },
//       { status: 200 }
//     );

//   } catch (error) {
//     return NextResponse.json(
//       { success: false, message: "Server error" },
//       { status: 500 }
//     );
//   }
// }


// import prisma from "@/lib/prisma";
// import bcrypt from "bcryptjs";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const { email, password } = await req.json();

//     const user = await prisma.users.findUnique({
//       where: { email: email.toLowerCase().trim() },
//     });

//     if (!user) {
//       return NextResponse.json(
//         { success: false, message: "User not found" },
//         { status: 404 }
//       );
//     }

//     const isMatch = await bcrypt.compare(
//       password.trim(),
//       user.password
//     );

//     if (!isMatch) {
//       return NextResponse.json(
//         { success: false, message: "Invalid password" },
//         { status: 401 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email,
//       },
//     });

//   } catch (error) {
//     console.error("AUTH ERROR:", error);
//     return NextResponse.json(
//       { success: false, message: "Server error" },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password required" },
        { status: 400 }
      );
    }

    // 🔥 IMPORTANT: model is Users → prisma.users
    const user = await prisma.users.findUnique({
      where: {
        email: email.toLowerCase().trim(),
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    const isMatch = await bcrypt.compare(
      password.trim(),
      user.password
    );

    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid password" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("AUTH ERROR:", error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}
