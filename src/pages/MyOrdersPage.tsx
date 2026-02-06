import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import BottomNav from "@/components/layout/BottomNav";
import OrderCard from "@/components/orders/OrderCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { mockOrders } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

type TabType = "active" | "completed";

const MyOrdersPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<TabType>("active");

  const activeOrders = mockOrders.filter(
    (o) => !["delivered", "cancelled"].includes(o.status)
  );
  const completedOrders = mockOrders.filter((o) =>
    ["delivered", "cancelled"].includes(o.status)
  );

  const displayedOrders = activeTab === "active" ? activeOrders : completedOrders;

  const handleOrderClick = (orderId: string) => {
    navigate(`/tracking?order=${orderId}`);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="My Orders" />

      <main className="px-4 py-4 page-enter">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("active")}
            className={`flex-1 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
              activeTab === "active"
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "bg-card text-muted-foreground hover:bg-muted"
            }`}
          >
            Active ({activeOrders.length})
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`flex-1 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
              activeTab === "completed"
                ? "bg-primary text-primary-foreground shadow-glow-primary"
                : "bg-card text-muted-foreground hover:bg-muted"
            }`}
          >
            Completed ({completedOrders.length})
          </button>
        </div>

        {/* Orders List */}
        {displayedOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-24 h-24 gradient-accent rounded-3xl flex items-center justify-center mb-6 shadow-lg">
              <ShoppingBag
                className="w-12 h-12 text-accent-foreground"
                strokeWidth={1.5}
              />
            </div>

            <h2 className="text-xl font-bold text-foreground mb-2 text-center">
              {activeTab === "active" ? "No Active Orders" : "No Completed Orders"}
            </h2>
            <p className="text-muted-foreground text-center max-w-xs mb-8">
              {activeTab === "active"
                ? "When you place orders from local businesses, they'll appear here for easy tracking"
                : "Your completed orders will appear here"}
            </p>

            {activeTab === "active" && (
              <Button
                onClick={() => navigate("/browse")}
                className="gradient-primary text-primary-foreground px-8 py-6 text-base font-semibold rounded-xl"
              >
                Start Shopping
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {displayedOrders.map((order, index) => (
              <div
                key={order.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <OrderCard
                  order={order}
                  onClick={() => handleOrderClick(order.id)}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default MyOrdersPage;
