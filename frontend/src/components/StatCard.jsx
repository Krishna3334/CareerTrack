
import {
  BriefcaseBusiness,
  Send,
  Users,
  Trophy,
  XCircle,
} from "lucide-react";

const iconMap = {
  total: BriefcaseBusiness,
  applied: Send,
  interviews: Users,
  selected: Trophy,
  rejected: XCircle,
};

const StatCard = ({ title, value, type, subtitle }) => {
  const Icon = iconMap[type] || BriefcaseBusiness;

  return (
    <div className={`stat-card stat-${type}`}>
      <div className="stat-card-top">
        <div className="stat-icon">
          <Icon size={22} />
        </div>
      </div>

      <div className="stat-card-content">
        <p>{title}</p>
        <h2>{value ?? 0}</h2>
        <span>{subtitle}</span>
      </div>
    </div>
  );
};

export default StatCard;
