import { NextRequest, NextResponse } from "next/server";
import * as jwt from "jsonwebtoken";

export async function authorize(
  req: NextRequest,
  allowedRoles: string[]
): Promise<NextResponse | null> {
  const authHeader = req.headers.get("authorization");
  if (!authHeader)
    return NextResponse.json({ error: "No token provided" }, { status: 401 });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      sub: string;
      role: string;
    };

    if (!allowedRoles.includes(decoded.role)) {
      return NextResponse.json(
        { error: "Forbidden: insufficient role" },
        { status: 403 }
      );
    }

    // Return null if authorized; you can attach decoded info to headers or context if needed
    return null;
  } catch (err) {
    return NextResponse.json({ error: "Invalid token", err }, { status: 401 });
  }
}
