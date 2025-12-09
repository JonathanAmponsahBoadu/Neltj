import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import * as jwt from "jsonwebtoken";
import { Pool } from "pg";

dotenv.config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function getAllUsers() {
  try {
    const res = await pool.query("SELECT * FROM profiles ORDER BY id ASC");
    return { users: res.rows };
  } catch (err) {
    return { error: `Error fetching users: ${err}` };
  }
}

export async function getUserById(userId: string) {
  try {
    const res = await pool.query("SELECT * FROM profiles WHERE id = $1", [
      userId,
    ]);
    if (!res.rows.length) return { error: "User not found" };
    return { user: res.rows[0] };
  } catch (err) {
    return { error: `Error fetching user: ${err}` };
  }
}

export async function updateUserRole(userId: string, role: string) {
  try {
    const res = await pool.query(
      "UPDATE profiles SET role = $1 WHERE id = $2 RETURNING *",
      [role, userId]
    );
    if (!res.rows.length) return { error: "User not found" };
    return { user: res.rows[0], message: "Role updated successfully" };
  } catch (err) {
    return { error: `Error updating role: ${err}` };
  }
}

export async function deleteUser(userId: string) {
  try {
    // Delete from Supabase auth first
    const { error: supabaseError } = await supabase.auth.admin.deleteUser(
      userId
    );
    if (supabaseError)
      return { error: `Supabase error: ${supabaseError.message}` };

    // Delete from profiles table
    await pool.query("DELETE FROM profiles WHERE id = $1", [userId]);

    return { message: "User deleted successfully" };
  } catch (err) {
    return { error: `Error deleting user: ${err}` };
  }
}

export async function signIn(email_: string, password_: string) {
  if (!email_ || !password_) {
    return { error: "Missing required fields", status: 422 };
  }

  try {
    const email = email_.trim();
    const password = password_.trim();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return { error: "Invalid credentials", status: 401 };
    }

    const user = data.user;

    const profileRes = await pool.query(
      "SELECT * FROM profiles WHERE id = $1",
      [user.id]
    );

    if (!profileRes.rows.length) {
      return { error: "Profile not found", status: 404 };
    }

    const profile = profileRes.rows[0];

    const token = jwt.sign(
      { sub: user.id, role: profile.role },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );

    return {
      message: "Signed in successfully",
      token,
      user: user,
      profile: profile.data,
    };
  } catch (error) {
    return { error: `Error signing in: ${error}`, status: 500 };
  }
}
