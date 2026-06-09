import type { ReactNode } from "react";

interface Props {
  title: string;
  value: number;
  icon: ReactNode;
}

export default function Card({
  title,
  value,
  icon,
}: Props) {
  return (
    <div className="dashboard-card">
      <div className="card-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <h1>{value}</h1>
      </div>
    </div>
  );
}