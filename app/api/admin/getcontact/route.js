
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

import { connectDB } from "@/lib/db";
import Admin from "@/models/adminschema";
import Contact from "@/models/contactschema";

export async function GET() {
  try {
    await connectDB();

    // Get admin token from cookie
    const cookieStore = await cookies();
    const token = cookieStore.get("adminToken")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized access" },
        { status: 401 }
      );
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return NextResponse.json(
        { message: "Access denied" },
        { status: 403 }
      );
    }

    // Verify admin still exists and is active
    const admin = await Admin.findById(decoded.adminId);

    if (!admin || !admin.isActive || admin.role !== "admin") {
      return NextResponse.json(
        { message: "Admin access denied" },
        { status: 403 }
      );
    }

    // Fetch all contacts, latest first
    const contacts = await Contact.find()
      .select("-__v")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        message: "Contacts fetched successfully",
        contacts
      },
      { status: 200 }
    );

  } catch (error) {
    console.log("Admin Contacts Error:", error);

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return NextResponse.json(
        { message: "Invalid or expired token" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
