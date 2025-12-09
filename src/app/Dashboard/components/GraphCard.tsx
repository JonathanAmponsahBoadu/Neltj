"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface GraphCardProps {
  title: string;
  data: { name: string; hours: number }[];
}

export default function GraphCard({ title, data }: GraphCardProps) {
  return (
    <div className="mt-8 p-5 rounded-xl shadow bg-gray-50">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="hours" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
