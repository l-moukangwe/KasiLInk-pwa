import { Check, Clock, Package, Truck, CheckCircle2 } from "lucide-react";
import { OrderStatus } from "@/types";

interface TimelineStep {
  status: OrderStatus;
  label: string;
  icon: React.ElementType;
  time?: string;
}

const timelineSteps: TimelineStep[] = [
  { status: "pending", label: "Order Placed", icon: Clock },
  { status: "confirmed", label: "Confirmed", icon: Check },
  { status: "preparing", label: "Preparing", icon: Package },
  { status: "delivering", label: "On the Way", icon: Truck },
  { status: "delivered", label: "Delivered", icon: CheckCircle2 },
];

const statusOrder: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "delivering",
  "delivered",
];

interface OrderStatusTimelineProps {
  currentStatus: OrderStatus;
  orderId: string;
  businessName: string;
  estimatedTime?: string;
}

const OrderStatusTimeline = ({
  currentStatus,
  orderId,
  businessName,
  estimatedTime,
}: OrderStatusTimelineProps) => {
  const currentIndex = statusOrder.indexOf(currentStatus);

  const getStepState = (stepStatus: OrderStatus) => {
    const stepIndex = statusOrder.indexOf(stepStatus);
    if (stepIndex < currentIndex) return "completed";
    if (stepIndex === currentIndex) return "current";
    return "upcoming";
  };

  return (
    <div className="bg-card rounded-2xl p-6 shadow-card">
      {/* Order Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Order #{orderId}</span>
          {estimatedTime && (
            <span className="text-xs font-medium text-primary">
              ETA: {estimatedTime}
            </span>
          )}
        </div>
        <h3 className="font-semibold text-foreground">{businessName}</h3>
      </div>

      {/* Timeline */}
      <div className="relative">
        {timelineSteps.map((step, index) => {
          const state = getStepState(step.status);
          const Icon = step.icon;
          const isLast = index === timelineSteps.length - 1;

          return (
            <div key={step.status} className="flex items-start gap-4 relative">
              {/* Connector Line */}
              {!isLast && (
                <div
                  className={`absolute left-5 top-10 w-0.5 h-8 transition-colors duration-300 ${
                    state === "completed" ? "bg-primary" : "bg-border"
                  }`}
                />
              )}

              {/* Icon Circle */}
              <div
                className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  state === "completed"
                    ? "bg-primary text-primary-foreground"
                    : state === "current"
                    ? "bg-primary/20 text-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={state === "current" ? 2.5 : 1.5} />
              </div>

              {/* Content */}
              <div className={`flex-1 pb-8 ${isLast ? "pb-0" : ""}`}>
                <p
                  className={`font-medium transition-colors ${
                    state === "current"
                      ? "text-foreground"
                      : state === "completed"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </p>
                {state === "current" && (
                  <p className="text-sm text-primary mt-0.5 animate-pulse">
                    In progress...
                  </p>
                )}
                {state === "completed" && step.time && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {step.time}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatusTimeline;
