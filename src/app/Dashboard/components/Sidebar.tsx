"use client";
import { X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Menu</h2>

          <button
            aria-label="Close menu"
            onClick={onClose}
            className="p-2 rounded-md hover:bg-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="mt-4 px-4 flex flex-col gap-4">
          <button className="text-left px-3 py-2 rounded-md hover:bg-gray-100">
            Profile
          </button>
          <button className="text-left px-3 py-2 rounded-md hover:bg-gray-100">
            Settings
          </button>
          <button className="text-left px-3 py-2 rounded-md hover:bg-gray-100">
            Field Service Report
          </button>
          <button className="text-left px-3 py-2 rounded-md hover:bg-gray-100">
            Assignments
          </button>
          <button className="text-left px-3 py-2 rounded-md text-red-500 hover:bg-gray-100">
            Logout
          </button>
        </nav>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose}></div>
      )}
    </>
  );
}
