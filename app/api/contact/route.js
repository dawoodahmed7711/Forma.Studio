import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Contact from "@/models/contactschema";

export async function POST(request) {
     await connectDB();
  try {
    // 1. Frontend se data receive karo
    const body = await request.json();

    const {
      fullName,
      email,
      phoneNumber,
      projectType,
      projectDetails,
    } = body;

    // 2. Check karo koi field empty to nahi
    if (
      !fullName ||
      !email ||
      !phoneNumber ||
      !projectType ||
      !projectDetails
    ) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // 3. Database connect karo
   

    // 4. New inquiry create karo
    const newContact = await Contact.create({
      fullName,
      email,
      phoneNumber,
      projectType,
      projectDetails,
    });

    // 5. Success response
    return NextResponse.json(
      {
        message: "Inquiry submitted successfully",
        success: true,
        data: newContact,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log("Contact API Error:", error);

    return NextResponse.json(
      { message: "Something went wrong", success: false },
      { status: 500 }
    );
  }
}