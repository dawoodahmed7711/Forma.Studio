
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Admin from "@/models/adminschema";

export async function POST(req) {
  try {
    await connectDB();

    // Temporary development-only endpoint
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { message: "Not allowed" },
        { status: 403 }
      );
    }

    const { name, email, password, accessKey } = await req.json();

    if (!name || !email || !password || !accessKey) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const existingAdmin = await Admin.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingAdmin) {
      return NextResponse.json(
        { message: "Admin already exists" },
        { status: 409 }
      );
    }

    const newAdmin = await Admin.create({
      name,
      email: email.toLowerCase().trim(),
      password,
      accessKey,
      role: "admin",
      isActive: true
    });

    return NextResponse.json(
      {
        message: "Admin created successfully",
        admin: {
          id: newAdmin._id,
          name: newAdmin.name,
          email: newAdmin.email,
          role: newAdmin.role
        }
      },
      { status: 201 }
    );

  } catch (error) {
    console.log("Admin Creation Error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
