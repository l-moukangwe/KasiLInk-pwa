import { useEffect, useState } from 'react';
import { Store } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Start animation after mount
    const animationTimer = setTimeout(() => {
      setIsAnimating(true);
    }, 100);

    // Complete splash after 2 seconds
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => {
      clearTimeout(animationTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gradient-primary">
      <div 
        className={`flex flex-col items-center gap-6 transition-all duration-1000 ${
          isAnimating ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
        }`}
      >
        {/* Logo Icon */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary-foreground/20 rounded-full blur-xl animate-pulse-soft" />
          <div className="relative w-24 h-24 bg-primary-foreground/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
            <Store className="w-12 h-12 text-primary-foreground" strokeWidth={1.5} />
          </div>
        </div>

        {/* App Name */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary-foreground tracking-tight">
            KasiLink
          </h1>
          <p className="text-primary-foreground/80 text-sm mt-2 font-medium">
            Connecting Communities
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex gap-1.5 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary-foreground/60 rounded-full animate-pulse-soft"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      {/* Bottom tagline */}
      <p className="absolute bottom-12 text-primary-foreground/60 text-xs">
        Empowering Local Business
      </p>
    </div>
  );
};

export default SplashScreen;
