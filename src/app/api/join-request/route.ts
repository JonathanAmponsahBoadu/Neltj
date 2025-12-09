// /app/api/join-request/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createJoinRequest } from "../../../../services/joinRequestService";

/**
 * @swagger
 * /api/join-request:
 *   post:
 *     summary: Create a join request
 *     tags: [Requests]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "John Doe"
 *               email:
 *                 type: string
 *                 example: "john@example.com"
 *     responses:
 *       201:
 *         description: Request successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 request:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                     status:
 *                       type: string
 *                     created_at:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Validation error or email already requested
 *       500:
 *         description: Server error
 */
export async function POST(req: NextRequest) {
  try {
    const { name, email } = await req.json();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email required" },
        { status: 400 }
      );
    }

    const result = await createJoinRequest(name, email);

    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }

    return NextResponse.json(
      { message: result.message, request: result.request },
      { status: 201 }
    );
  } catch (error) {
    console.error("Join request error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
