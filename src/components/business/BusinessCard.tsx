import { Store, UtensilsCrossed, Wrench, ShoppingBag, Heart, Car, Star } from 'lucide-react';
import { Business, BusinessCategory } from '@/types';

const categoryIcons: Record<BusinessCategory, React.ElementType> = {
  spaza: Store,
  food: UtensilsCrossed,
  services: Wrench,
  retail: ShoppingBag,
  health: Heart,
  transport: Car,
};

const categoryColors: Record<BusinessCategory, string> = {
  spaza: 'bg-primary/10 text-primary',
  food: 'bg-accent/10 text-accent',
  services: 'bg-teal/10 text-teal',
  retail: 'bg-primary/10 text-primary',
  health: 'bg-destructive/10 text-destructive',
  transport: 'bg-teal/10 text-teal',
};

interface BusinessCardProps {
  business: Business;
  onClick?: () => void;
}

const BusinessCard = ({ business, onClick }: BusinessCardProps) => {
  const Icon = categoryIcons[business.category] || Store;
  const colorClass = categoryColors[business.category] || 'bg-primary/10 text-primary';

  return (
    <button
      onClick={onClick}
      className="business-card w-full text-left flex items-center gap-4"
    >
      {/* Icon */}
      <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${colorClass}`}>
        <Icon className="w-6 h-6" strokeWidth={1.5} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h3 className="font-semibold text-foreground truncate">
            {business.name}
          </h3>
          {business.rating && (
            <div className="flex items-center gap-0.5 text-accent flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-medium">{business.rating}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {business.description}
        </p>
      </div>

      {/* Status Badge */}
      <div className="flex-shrink-0">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            business.status === 'open' ? 'status-open' : 'status-closed'
          }`}
        >
          {business.status === 'open' ? 'Open' : 'Closed'}
        </span>
      </div>
    </button>
  );
};

export default BusinessCard;
