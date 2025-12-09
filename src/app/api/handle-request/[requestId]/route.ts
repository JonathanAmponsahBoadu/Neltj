import { NextRequest, NextResponse } from "next/server";
import { handleRequest } from "../../../../../services/HandleRequestService";
import { authorize } from "@/lib/authorize";

/**
 * @swagger
 * /api/handle-request/{requestId}:
 *   post:
 *     summary: Approve or reject a join request
 *     tags: [Requests]
 *     security:
 *       - BearerAuth: []        # <-- Add this line
 *     parameters:
 *       - name: requestId
 *         in: path
 *         required: true
 *         description: The ID of the join request to process
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               action:
 *                 type: string
 *                 enum: [approve, reject]
 *                 example: "approve"
 *     responses:
 *       200:
 *         description: Request processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Validation error (missing or invalid fields)
 *       401:
 *         description: Unauthorized (invalid token)
 *       403:
 *         description: Forbidden (role not allowed)
 *       404:
 *         description: Request not found or already processed
 *       500:
 *         description: Server error
 */

export async function POST(
  req: NextRequest,
  { params }: { params: { requestId: string } }
) {
  const authCheck = await authorize(req, ["admin"]);
  if (authCheck) return authCheck; // unauthorized or forbidden
  try {
    const { requestId } = await params;
    const { action } = await req.json();

    if (!["approve", "reject"].includes(action)) {
      return NextResponse.json(
        { error: "Valid action ('approve' or 'reject') required" },
        { status: 400 }
      );
    }

    const result = await handleRequest(
      requestId,
      action as "approve" | "reject"
    );

    if (result.error) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }

    return NextResponse.json({ message: result.message }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
