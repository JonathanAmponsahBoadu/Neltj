"use client";
import { Menu, Bell } from "lucide-react";

interface TopBarProps {
  onMenuClick: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="relative flex items-center justify-between px-6 py-5 bg-linear-to-r from-teal-600 via-teal-700 to-teal-800 shadow-lg rounded-b-2xl">
      {/* Menu Button */}
      <button
        aria-label="Open menu"
        onClick={onMenuClick}
        className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition duration-300 shadow-md"
      >
        <Menu className="w-7 h-7 text-white" />
      </button>

      {/* Dashboard Title */}
      <h1 className="text-3xl font-extrabold text-white tracking-wider drop-shadow-lg">
        Dashboard
      </h1>

      {/* Notifications */}
      <button
        aria-label="Notifications"
        className="p-3 rounded-full bg-white/10 hover:bg-white/30 transition duration-300 shadow-md relative"
      >
        <Bell className="w-7 h-7 text-white" />
        <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
      </button>
    </header>
  );
}
