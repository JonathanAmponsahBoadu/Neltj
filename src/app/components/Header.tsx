"use client";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onRequestClick: () => void;
  onSignInClick: () => void;
}

export function Header({ onRequestClick, onSignInClick }: HeaderProps) {
  return (
    <header className="w-full p-6 flex justify-between items-center bg-teal-100/60 backdrop-blur-md sticky top-0 z-20">
      <h1 className="text-2xl font-bold text-teal-800">
        New Lgon Twi Congregation Portal
      </h1>
      <div className="flex flex-col md:flex-row md:space-x-4 space-y-2 md:space-y-0">
        <Button
          onClick={onRequestClick}
          className="rounded-2xl bg-teal-600 hover:bg-teal-700"
        >
          Request to Join
        </Button>
        <Button
          variant="outline"
          onClick={onSignInClick}
          className="rounded-2xl border-teal-600 text-teal-700 hover:bg-teal-50"
        >
          Sign In
        </Button>
      </div>
    </header>
  );
}
