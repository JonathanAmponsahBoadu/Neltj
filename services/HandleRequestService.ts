import { createClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";
import { randomBytes } from "crypto";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function handleRequest(
  requestId: string,
  action: "approve" | "reject"
) {
  const requestResult = await pool.query(
    "SELECT * FROM join_requests WHERE id = $1 AND status = 'pending'",
    [requestId]
  );

  console.log(requestResult.rows);

  if (!requestResult.rows.length) {
    return { error: "Request not found", status: 404 };
  }

  const request = requestResult.rows[0];

  if (request.status !== "pending") {
    return { error: "Request already processed", status: 400 };
  }

  if (action === "approve") {
    const firstName = request.name.trim().split(" ")[0];
    const emailPart = request.email.split("@")[0];
    const randomPart = randomBytes(3).toString("hex");
    const tempPassword = `${firstName}${emailPart}${randomPart}`;

    const { data, error: userError } =
      await supabaseAdmin.auth.admin.createUser({
        email: request.email.trim(),
        password: tempPassword,
        email_confirm: true,
      });

    if (userError || !data?.user) {
      return {
        error: `Error creating user: ${
          userError?.message ?? "No user returned"
        }`,
        status: 500,
      };
    }

    const createdUser = data.user;

    await pool.query(
      "INSERT INTO profiles (id, name, email,role) VALUES ($1, $2, $3, $4)",
      [createdUser.id, request.name.trim(), createdUser.email, "user"]
    );

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: request.email,
      subject: "Your account has been approved",
      text: `Hello ${request.name},\n\nYour account has been approved!\nTemporary password: ${tempPassword}\nPlease sign in and change it immediately.`,
    });
  } else if (action === "reject") {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: request.email,
      subject: "Your join request was rejected",
      text: `Hello ${request.name},\n\nWe regret to inform you that your join request has been rejected.`,
    });
  }

  // Update the join request status
  await pool.query("UPDATE join_requests SET status = $1 WHERE id = $2", [
    action === "approve" ? "approved" : "rejected",
    requestId,
  ]);

  return { message: `Request ${action}d successfully` };
}
