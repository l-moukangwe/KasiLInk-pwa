import {
  User,
  Heart,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Bell,
  Shield,
  MapPin,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import BottomNav from "@/components/layout/BottomNav";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock user data
  const user = {
    name: "Themba Molefe",
    email: "themba@example.com",
    phone: "+27 82 555 1234",
    avatar: null,
    savedBusinesses: 5,
  };

  const menuItems = [
    {
      icon: Heart,
      label: "Saved Businesses",
      value: `${user.savedBusinesses} saved`,
      onClick: () => toast({ title: "Saved Businesses", description: "Coming soon!" }),
    },
    {
      icon: MapPin,
      label: "Delivery Addresses",
      onClick: () => toast({ title: "Addresses", description: "Coming soon!" }),
    },
    {
      icon: Bell,
      label: "Notifications",
      onClick: () => toast({ title: "Notifications", description: "Coming soon!" }),
    },
    {
      icon: Shield,
      label: "Privacy & Security",
      onClick: () => toast({ title: "Privacy", description: "Coming soon!" }),
    },
    {
      icon: Settings,
      label: "Settings",
      onClick: () => toast({ title: "Settings", description: "Coming soon!" }),
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      onClick: () => toast({ title: "Support", description: "Coming soon!" }),
    },
  ];

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Profile" />

      <main className="px-4 py-4 page-enter">
        {/* Profile Card */}
        <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
              <User className="w-8 h-8 text-primary-foreground" strokeWidth={1.5} />
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-sm text-muted-foreground">{user.phone}</p>
            </div>
          </div>

          {/* Edit Profile Button */}
          <Button
            variant="outline"
            className="w-full mt-4"
            onClick={() => toast({ title: "Edit Profile", description: "Coming soon!" })}
          >
            Edit Profile
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-xl p-4 text-center shadow-card">
            <p className="text-2xl font-bold text-primary">12</p>
            <p className="text-xs text-muted-foreground">Orders</p>
          </div>
          <div className="bg-card rounded-xl p-4 text-center shadow-card">
            <p className="text-2xl font-bold text-accent">5</p>
            <p className="text-xs text-muted-foreground">Saved</p>
          </div>
          <div className="bg-card rounded-xl p-4 text-center shadow-card">
            <p className="text-2xl font-bold text-teal">4.8</p>
            <p className="text-xs text-muted-foreground">Rating</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.onClick}
                className={`w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors ${
                  index !== menuItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-foreground">{item.label}</p>
                  {item.value && (
                    <p className="text-xs text-muted-foreground">{item.value}</p>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full mt-6 text-destructive border-destructive/30 hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          KasiLink v1.0.0
        </p>
      </main>

      <BottomNav />
    </div>
  );
};

export default ProfilePage;
