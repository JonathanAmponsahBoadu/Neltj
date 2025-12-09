"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface JoinRequestFormProps {
  closeForms: () => void;
}

export function JoinRequestForm({ closeForms }: JoinRequestFormProps) {
  return (
    <Card className="shadow-xl rounded-2xl border-teal-200">
      <CardHeader>
        <CardTitle className="text-center text-teal-800">
          Request to Join
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;

            const name = (
              form.elements.namedItem("name") as HTMLInputElement
            ).value.trim();
            const email = (
              form.elements.namedItem("email") as HTMLInputElement
            ).value.trim();
            const congregation = (
              form.elements.namedItem("congregation") as HTMLInputElement
            ).value
              .trim()
              .toLowerCase();

            if (
              congregation !== "new legon twi" &&
              congregation !== "new legon twi congregation"
            ) {
              alert("Only members can submit this form.");
              return;
            }

            const res = await fetch("/api/join-request", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name, email }),
            });

            const data = await res.json();

            if (!res.ok) {
              alert(data.error);
              return;
            }

            alert("Request submitted successfully!");
            form.reset();
            closeForms();
          }}
        >
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            className="w-full p-3 border rounded-xl border-teal-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl border-teal-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
          <input
            name="congregation"
            type="text"
            placeholder="Congregation"
            className="w-full p-3 border rounded-xl border-teal-200 focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
          <Button className="w-full rounded-2xl bg-teal-600 hover:bg-teal-700">
            Submit Request
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
