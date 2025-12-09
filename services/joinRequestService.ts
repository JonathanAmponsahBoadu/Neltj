import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function createJoinRequest(name: string, email: string) {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  const existsResult = await pool.query(
    'SELECT EXISTS(SELECT 1 FROM join_requests WHERE email = $1) AS "exists"',
    [trimmedEmail]
  );

  if (existsResult.rows[0].exists) {
    return { error: "Email already requested", status: 400 };
  }

  const result = await pool.query(
    "INSERT INTO join_requests (name, email) VALUES ($1, $2) RETURNING *",
    [trimmedName, trimmedEmail]
  );

  return { message: "Request submitted", request: result.rows[0] };
}
