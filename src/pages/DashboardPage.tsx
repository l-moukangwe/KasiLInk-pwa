import { Bell, Store } from 'lucide-react';
import DashboardCard from '@/components/dashboard/DashboardCard';
import BottomNav from '@/components/layout/BottomNav';
import { dashboardItems } from '@/data/mockData';

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="gradient-primary pt-safe-top px-6 pb-8 pt-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-primary-foreground/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Store className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-primary-foreground">KasiLink</span>
          </div>
          <button className="w-11 h-11 bg-primary-foreground/20 rounded-xl flex items-center justify-center backdrop-blur-sm relative">
            <Bell className="w-5 h-5 text-primary-foreground" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-accent rounded-full border-2 border-primary" />
          </button>
        </div>

        <div>
          <p className="text-primary-foreground/80 text-sm mb-1">Welcome back,</p>
          <h1 className="text-2xl font-bold text-primary-foreground">
            Thabo 👋
          </h1>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="px-4 -mt-4">
        <div className="bg-background rounded-t-3xl pt-6">
          {/* Section Title */}
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-lg font-bold text-foreground">Quick Actions</h2>
            <span className="text-sm text-muted-foreground">
              {dashboardItems.length} options
            </span>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-2 gap-4">
            {dashboardItems.map((item, index) => (
              <DashboardCard
                key={item.id}
                item={item}
                delay={index * 100}
              />
            ))}
          </div>

          {/* Recent Activity Section */}
          <div className="mt-8 px-2">
            <h2 className="text-lg font-bold text-foreground mb-4">Recent Activity</h2>
            <div className="bg-card rounded-2xl p-6 shadow-card">
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Store className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">No Recent Activity</h3>
                <p className="text-sm text-muted-foreground">
                  Start browsing local businesses to see your activity here
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default DashboardPage;
