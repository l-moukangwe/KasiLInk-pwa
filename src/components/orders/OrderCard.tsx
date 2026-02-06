import { Package, ChevronRight } from "lucide-react";
import { Order, OrderStatus } from "@/types";
import { format } from "date-fns";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500/10 text-yellow-600",
  confirmed: "bg-blue-500/10 text-blue-600",
  preparing: "bg-accent/10 text-accent",
  ready: "bg-teal/10 text-teal",
  delivering: "bg-primary/10 text-primary",
  delivered: "bg-green-500/10 text-green-600",
  cancelled: "bg-destructive/10 text-destructive",
};

const statusLabels: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready: "Ready",
  delivering: "On the Way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

interface OrderCardProps {
  order: Order;
  onClick?: () => void;
}

const OrderCard = ({ order, onClick }: OrderCardProps) => {
  return (
    <button
      onClick={onClick}
      className="w-full bg-card rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all duration-300 text-left"
    >
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
          <Package className="w-6 h-6 text-primary" strokeWidth={1.5} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">
            {order.businessName}
          </h4>
          <p className="text-xs text-muted-foreground">
            {order.items.length} item{order.items.length !== 1 ? "s" : ""} •{" "}
            {format(order.createdAt, "MMM d, h:mm a")}
          </p>
        </div>

        {/* Arrow */}
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            statusColors[order.status]
          }`}
        >
          {statusLabels[order.status]}
        </span>
        <span className="font-semibold text-foreground">
          R{order.total.toFixed(2)}
        </span>
      </div>
    </button>
  );
};

export default OrderCard;
