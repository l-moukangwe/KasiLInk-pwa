import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import BottomNav from "@/components/layout/BottomNav";
import OrderStatusTimeline from "@/components/orders/OrderStatusTimeline";
import { Button } from "@/components/ui/button";
import { mockOrders } from "@/data/mockData";
import { Order } from "@/types";
import { useToast } from "@/hooks/use-toast";

const DeliveryTrackingPage = () => {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const orderId = searchParams.get("order");

  // Find the order or show the most recent active order
  const activeOrders = mockOrders.filter(
    (o) => !["delivered", "cancelled"].includes(o.status)
  );

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (orderId) {
      const order = mockOrders.find((o) => o.id === orderId);
      setSelectedOrder(order || null);
    } else if (activeOrders.length > 0) {
      setSelectedOrder(activeOrders[0]);
    }
  }, [orderId]);

  const handleContact = (type: "call" | "message") => {
    toast({
      title: type === "call" ? "Calling..." : "Opening chat...",
      description: "Contact feature coming soon!",
    });
  };

  if (!selectedOrder && activeOrders.length === 0) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <PageHeader title="Track Order" showBack />

        <main className="px-4 py-8 page-enter">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-24 h-24 bg-muted rounded-3xl flex items-center justify-center mb-6">
              <MapPin className="w-12 h-12 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2 text-center">
              No Active Deliveries
            </h2>
            <p className="text-muted-foreground text-center max-w-xs">
              When you have orders being delivered, you can track them here in real-time
            </p>
          </div>
        </main>

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Track Order" showBack />

      <main className="px-4 py-4 page-enter space-y-4">
        {/* Order Selector (if multiple active orders) */}
        {activeOrders.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
            {activeOrders.map((order) => (
              <button
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedOrder?.id === order.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                #{order.id}
              </button>
            ))}
          </div>
        )}

        {/* Order Timeline */}
        {selectedOrder && (
          <>
            <OrderStatusTimeline
              currentStatus={selectedOrder.status}
              orderId={selectedOrder.id}
              businessName={selectedOrder.businessName}
              estimatedTime="15-20 mins"
            />

            {/* Delivery Address */}
            {selectedOrder.deliveryAddress && (
              <div className="bg-card rounded-2xl p-4 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Delivering to</p>
                    <p className="font-medium text-foreground">
                      {selectedOrder.deliveryAddress}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Order Details */}
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <h4 className="font-semibold text-foreground mb-3">Order Details</h4>
              <div className="space-y-2">
                {selectedOrder.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-medium text-foreground">
                      R{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-bold text-primary">
                      R{selectedOrder.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="py-6"
                onClick={() => handleContact("call")}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Driver
              </Button>
              <Button
                variant="outline"
                className="py-6"
                onClick={() => handleContact("message")}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Message
              </Button>
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default DeliveryTrackingPage;
