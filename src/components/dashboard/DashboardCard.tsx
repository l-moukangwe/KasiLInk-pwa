import { useNavigate } from 'react-router-dom';
import { Store, ShoppingBag, MapPin, Lightbulb, LucideIcon } from 'lucide-react';
import { DashboardItem } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  Store,
  ShoppingBag,
  MapPin,
  Lightbulb,
};

interface DashboardCardProps {
  item: DashboardItem;
  delay?: number;
}

const DashboardCard = ({ item, delay = 0 }: DashboardCardProps) => {
  const navigate = useNavigate();
  const Icon = iconMap[item.icon] || Store;

  return (
    <button
      onClick={() => navigate(item.route)}
      className={`dashboard-card ${item.gradient} w-full text-left`}
      style={{ 
        animationDelay: `${delay}ms`,
        animation: 'slide-up 0.5s ease-out forwards',
        opacity: 0,
      }}
    >
      {/* Icon */}
      <div className="w-14 h-14 bg-primary-foreground/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
        <Icon className="w-7 h-7 text-primary-foreground" strokeWidth={1.5} />
      </div>

      {/* Text */}
      <h3 className="text-lg font-bold text-primary-foreground mb-1">
        {item.title}
      </h3>
      <p className="text-sm text-primary-foreground/80 leading-snug">
        {item.description}
      </p>

      {/* Decorative element */}
      <div className="absolute top-4 right-4 w-20 h-20 bg-primary-foreground/5 rounded-full blur-2xl" />
    </button>
  );
};

export default DashboardCard;
