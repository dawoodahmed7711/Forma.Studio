
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(request) {
  const token = request.cookies.get("adminToken")?.value;

  if (!token) {
    return NextResponse.redirect(
      new URL("/admin", request.url)
    );
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Sirf admin dashboard access kar sakta hai
    if (decoded.role !== "admin") {
      return NextResponse.redirect(
        new URL("/admin", request.url)
      );
    }

    return NextResponse.next();

  } catch (error) {
    return NextResponse.redirect(
      new URL("/admin", request.url)
    );
  }
}

export const config = {
  matcher: ["/admin/dashboard/:path*"],
};
