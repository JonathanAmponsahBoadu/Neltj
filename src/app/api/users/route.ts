import { NextRequest, NextResponse } from "next/server";
import { getAllUsers } from "../../../../services/authServices";
import { authorize } from "@/lib/authorize";

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     description: Returns a list of all users in the system. Only accessible by admin users.
 *     tags:
 *       - Users
 *     security:
 *       - BearerAuth: []   # Assuming you use Bearer JWT auth
 *     responses:
 *       200:
 *         description: A list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       email:
 *                         type: string
 *                       role:
 *                         type: string
 *                       created_at:
 *                         type: string
 *                         format: date-time
 *       401:
 *         description: Unauthorized - missing or invalid token
 *       403:
 *         description: Forbidden - user does not have admin role
 *       500:
 *         description: Server error
 */
export async function GET(req: NextRequest) {
  const authCheck = await authorize(req, ["admin"]);
  if (authCheck) return authCheck; // unauthorized or forbidden
  try {
    const result = await getAllUsers();

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({ users: result.users }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: `Server error: ${err}` },
      { status: 500 }
    );
  }
}
