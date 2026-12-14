
import {
  Globe,
  CheckCircle,
  XCircle,
  Activity
} from "lucide-react";

function StatsCards({ stats = {} }) {

  const cards = [
    {
      title: "Total Monitors",
      value: stats.totalMonitors ?? 0,
      icon: Globe,
      color: "blue"
    },
    {
      title: "Websites UP",
      value: stats.upMonitors ?? 0,
      icon: CheckCircle,
      color: "green"
    },
    {
      title: "Websites DOWN",
      value: stats.downMonitors ?? 0,
      icon: XCircle,
      color: "red"
    },
    {
      title: "Uptime",
      value: `${stats.uptimePercentage ?? 0}%`,
      icon: Activity,
      color: "purple"
    }
  ];

  return (
    <div className="stats-grid">

      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="stat-card" key={card.title}>

            <div className={`stat-icon ${card.color}`}>
              <Icon size={23} />
            </div>

            <div>
              <p className="stat-title">{card.title}</p>
              <h2 className="stat-value">{card.value}</h2>
            </div>

          </div>
        );
      })}

    </div>
  );
}

export default StatsCards;
