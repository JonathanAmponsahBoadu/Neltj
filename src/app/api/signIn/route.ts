/**
 * @swagger
 * /api/signIn:
 *   post:
 *     summary: Sign in a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: "john@example.com"
 *               password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Signed in successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user:
 *                   type: object
 *                 token:
 *                   type: string
 *       401:
 *         description: Invalid credentials
 *       422:
 *         description: Missing required fields
 *       500:
 *         description: Server error
 */
import { NextRequest, NextResponse } from "next/server";
import { signIn } from "../../../../services/authServices";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  try {
    const result = await signIn(email, password);
    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }

    return NextResponse.json(
      { message: result.message, user: result.user, token: result.token },
      { status: result.status }
    );
  } catch (err) {
    return NextResponse.json(
      { error: `Error signing in: ${err}` },
      { status: 500 }
    );
  }
}
