"use client";

import Image from "next/image";

interface WelcomeCardProps {
  userName: string;
  userImage?: string; // optional image URL
}

export default function WelcomeCard({ userName, userImage }: WelcomeCardProps) {
  // Generate initials if no image
  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  // Random soft teal/pastel color generator
  const softColors = [
    "bg-teal-200",
    "bg-teal-300",
    "bg-teal-400",
    "bg-cyan-200",
    "bg-cyan-300",
    "bg-cyan-400",
  ];
  const randomBg = softColors[userName.length % softColors.length]; // deterministic pseudo-random

  return (
    <div className="bg-linear-to-l from-teal-500 via-teal-600 to-teal-700 text-white rounded-2xl p-6 flex items-center justify-between shadow-lg">
      {/* Welcome message */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-wide">
          Welcome, {userName}!
        </h2>
        <p className="mt-1 text-teal-100 text-lg">
          Here’s your activity overview
        </p>
      </div>

      {/* User avatar */}
      <div
        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center font-bold text-xl sm:text-2xl overflow-hidden ${
          !userImage ? randomBg : ""
        }`}
      >
        {userImage ? (
          <Image
            src={userImage}
            alt={`${userName} avatar`}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-teal-700">{initials}</span>
        )}
      </div>
    </div>
  );
}
