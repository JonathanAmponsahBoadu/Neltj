interface DashboardCardProps {
  title: string;
  description: string;
  bgColor: string; // Tailwind color class
  textColor: string;
}

export default function DashboardCard({
  title,
  description,
  bgColor,
  textColor,
}: DashboardCardProps) {
  return (
    <div className={`p-6 rounded-xl shadow border ${bgColor} ${textColor}`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm mt-1">{description}</p>
    </div>
  );
}
