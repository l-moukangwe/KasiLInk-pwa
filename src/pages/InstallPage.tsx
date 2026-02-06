import { useState, useEffect } from "react";
import { Download, Share, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const InstallPage = () => {
  const { toast } = useToast();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(isIOSDevice);

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      toast({
        title: "Installation not available",
        description: "Please use your browser menu to install the app.",
      });
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setIsInstalled(true);
      toast({
        title: "KasiLink installed!",
        description: "You can now access KasiLink from your home screen.",
      });
    }

    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 bg-teal/10 rounded-3xl flex items-center justify-center mb-6">
          <CheckCircle className="w-12 h-12 text-teal" strokeWidth={1.5} />
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
          Already Installed!
        </h1>
        <p className="text-muted-foreground text-center max-w-xs">
          KasiLink is already installed on your device. Look for it on your home screen.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* App Icon */}
      <div className="w-24 h-24 gradient-primary rounded-3xl flex items-center justify-center mb-6 shadow-glow-primary">
        <span className="text-4xl">🏪</span>
      </div>

      <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
        Install KasiLink
      </h1>
      <p className="text-muted-foreground text-center max-w-xs mb-8">
        Add KasiLink to your home screen for quick access and a native app experience.
      </p>

      {/* Install Benefits */}
      <div className="w-full max-w-sm space-y-3 mb-8">
        {[
          "Works offline",
          "Faster loading",
          "Get notifications",
          "No app store needed",
        ].map((benefit, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-card rounded-xl p-3 shadow-card"
          >
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-primary" />
            </div>
            <span className="font-medium text-foreground">{benefit}</span>
          </div>
        ))}
      </div>

      {/* Install Button */}
      {isIOS ? (
        <div className="text-center">
          <div className="bg-card rounded-2xl p-4 shadow-card mb-4">
            <p className="text-sm text-muted-foreground mb-2">
              To install on iPhone/iPad:
            </p>
            <div className="flex items-center justify-center gap-2 text-foreground">
              <Share className="w-5 h-5" />
              <span className="font-medium">Tap Share → "Add to Home Screen"</span>
            </div>
          </div>
        </div>
      ) : (
        <Button
          onClick={handleInstall}
          className="gradient-primary text-primary-foreground px-8 py-6 text-base font-semibold rounded-xl w-full max-w-sm"
        >
          <Download className="w-5 h-5 mr-2" />
          Install App
        </Button>
      )}
    </div>
  );
};

export default InstallPage;
