// services/adminService.ts
import { createClient } from "@supabase/supabase-js";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // service key
);

export async function createDefaultAdmin() {
  const email = "admin@example.com";
  const password = "admin123";
  const name = "Admin User";
  const role = "admin";

  try {
    // Check if user already exists
    const { data: existingUsers, error: listError } =
      await supabase.auth.admin.listUsers();
    if (listError) throw listError;

    if (existingUsers.users.some((u) => u.email === email)) {
      console.log("Default admin already exists");
      return;
    }

    // Create user
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    if (error) throw error;

    const userId = data.user?.id;
    if (!userId) throw new Error("User ID missing after creation");

    // Insert into profiles table
    await pool.query(
      "INSERT INTO profiles (id, name, email, role) VALUES ($1, $2, $3, $4)",
      [userId, name, email, role]
    );

    console.log("Default admin created successfully");
  } catch (err) {
    console.error("Error creating admin:", err);
  }
}
