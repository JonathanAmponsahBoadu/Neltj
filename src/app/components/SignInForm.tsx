"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SignInFormProps {
  closeForms: () => void;
}

export function SignInForm({ closeForms }: SignInFormProps) {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    const form = e.currentTarget;

    const email = (
      form.elements.namedItem("email") as HTMLInputElement
    ).value.trim();
    const password = (
      form.elements.namedItem("password") as HTMLInputElement
    ).value.trim();

    if (!email || !password) {
      setErrorMessage("Email and password are required");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/signIn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Sign in failed");
        setLoading(false);
        return;
      }

      // Store token
      localStorage.setItem("token", data.token);

      // Show success message
      setSuccessMessage("Signed in successfully! Redirecting…");

      // Reset form
      form.reset();

      // Redirect after a short delay to show message
      setTimeout(() => {
        closeForms();
        router.push("/Dashboard");
      }, 1000);
    } catch (err) {
      setErrorMessage("Server error. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-xl rounded-2xl border-teal-200">
      <CardHeader>
        <CardTitle className="text-center text-teal-800">Sign In</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl border-teal-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-xl border-teal-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />

          {errorMessage && (
            <p className="text-red-600 text-center">{errorMessage}</p>
          )}
          {successMessage && (
            <p className="text-green-600 text-center">{successMessage}</p>
          )}

          <Button
            type="submit"
            className="w-full rounded-2xl bg-teal-600 hover:bg-teal-700"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
