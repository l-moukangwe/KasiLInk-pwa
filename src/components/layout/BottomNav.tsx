import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, ShoppingBag, MapPin, User } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', path: '/browse' },
  { icon: Compass, label: 'Explore', path: '/explore' },
  { icon: ShoppingBag, label: 'Orders', path: '/orders' },
  { icon: MapPin, label: 'Track', path: '/tracking' },
  { icon: User, label: 'Profile', path: '/profile' },
];

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="bottom-nav shadow-lg">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;

        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`bottom-nav-item ${
              isActive ? 'bottom-nav-item-active' : 'bottom-nav-item-inactive'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
