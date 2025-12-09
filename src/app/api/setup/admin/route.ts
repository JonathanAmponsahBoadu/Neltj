// src/app/api/setup/admin/route.ts
import { NextResponse } from "next/server";
import { createDefaultAdmin } from "../route";

export async function GET() {
  try {
    await createDefaultAdmin();
    return NextResponse.json({ message: "Default admin setup attempted" });
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}
