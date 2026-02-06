import { WifiOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const OfflinePage = () => {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-24 h-24 bg-muted rounded-3xl flex items-center justify-center mb-6">
        <WifiOff className="w-12 h-12 text-muted-foreground" strokeWidth={1.5} />
      </div>

      <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
        You're Offline
      </h1>
      <p className="text-muted-foreground text-center max-w-xs mb-8">
        It looks like you've lost your internet connection. Some features may not be available.
      </p>

      <Button onClick={handleRetry} className="gradient-primary text-primary-foreground px-8 py-6 rounded-xl">
        <RefreshCw className="w-4 h-4 mr-2" />
        Try Again
      </Button>

      <p className="text-xs text-muted-foreground mt-8 text-center max-w-xs">
        KasiLink works offline for previously viewed businesses. Your orders will sync when you're back online.
      </p>
    </div>
  );
};

export default OfflinePage;
