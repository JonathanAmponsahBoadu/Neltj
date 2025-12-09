"use client";
import { useState } from "react";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import DashboardCard from "./components/DashboardCard";
import GraphCard from "./components/GraphCard";
import WelcomeCard from "./components/WelcomeCard";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const data = [
    { name: "Jan", hours: 2 },
    { name: "Feb", hours: 4 },
    { name: "Mar", hours: 6 },
    { name: "Apr", hours: 5 },
    { name: "May", hours: 7 },
  ];

  const cards = [
    {
      title: "Announcements",
      description: "View congregation announcements.",
      bgColor: "bg-red-400",
      textColor: "text-white",
    },
    {
      title: "Field Service Report",
      description: "Submit or view your monthly report.",
      bgColor: "bg-blue-100",
      textColor: "text-blue-700",
    },
    {
      title: "Upcoming Assignments",
      description: "Check upcoming meeting parts.",
      bgColor: "bg-green-100",
      textColor: "text-green-700",
    },
    {
      title: "Midweek Assignments",
      description: "Review midweek meeting duties.",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-700",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <TopBar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="px-4 py-6 space-y-6 max-w-4xl mx-auto">
        {/* Welcome Message */}
        <WelcomeCard userName="Jonathan Boadu" />

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cards.map((card, idx) => (
            <DashboardCard key={idx} {...card} />
          ))}
        </div>

        {/* Graph */}
        <GraphCard title="Field Ministry Progress" data={data} />
      </main>
    </div>
  );
}
