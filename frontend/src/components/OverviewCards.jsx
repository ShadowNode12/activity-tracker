
import {
  ListTodo,
  CheckCircle2,
  Clock,
  TrendingUp
} from "lucide-react";

import "./OverviewCards.css";

function OverviewCards() {
  const stats = [
    {
      title: "Total Tasks",
      value: 12,
      subtitle: "Tasks created today",
      icon: ListTodo,
      color: "purple"
    },
    {
      title: "Completed",
      value: 8,
      subtitle: "Tasks completed today",
      icon: CheckCircle2,
      color: "green"
    },
    {
      title: "Pending",
      value: 4,
      subtitle: "Tasks remaining",
      icon: Clock,
      color: "orange"
    },
    {
      title: "Completion Rate",
      value: "67%",
      subtitle: "Daily productivity",
      icon: TrendingUp,
      color: "blue"
    }
  ];

  return (
    <section className="overview-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="overview-card" key={stat.title}>
            <div className={`overview-icon ${stat.color}`}>
              <Icon size={22} />
            </div>

            <p className="overview-title">{stat.title}</p>
            <h2 className="overview-value">{stat.value}</h2>
            <span className="overview-subtitle">
              {stat.subtitle}
            </span>
          </div>
        );
      })}
    </section>
  );
}

export default OverviewCards;
