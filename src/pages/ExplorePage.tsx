import { TrendingUp, Star, Sparkles } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import BottomNav from "@/components/layout/BottomNav";
import BusinessCard from "@/components/business/BusinessCard";
import { featuredBusinesses, trendingBusinesses, categories } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Business } from "@/types";

const ExplorePage = () => {
  const { toast } = useToast();

  const handleBusinessClick = (business: Business) => {
    toast({
      title: business.name,
      description:
        business.status === "open"
          ? "View details coming soon!"
          : "This business is currently closed.",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Explore" />

      <main className="px-4 py-4 page-enter space-y-8">
        {/* Featured Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Star className="w-4 h-4 text-accent" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Featured</h2>
          </div>

          <div className="space-y-3">
            {featuredBusinesses.map((business, index) => (
              <div
                key={business.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <BusinessCard
                  business={business}
                  onClick={() => handleBusinessClick(business)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Trending Section */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Trending Near You</h2>
          </div>

          <div className="space-y-3">
            {trendingBusinesses.map((business, index) => (
              <div
                key={business.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <BusinessCard
                  business={business}
                  onClick={() => handleBusinessClick(business)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Categories Highlight */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-teal/10 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-teal" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Browse Categories</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {categories.map((category, index) => (
              <button
                key={category.id}
                className="bg-card p-4 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 text-left animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => {
                  toast({
                    title: category.name,
                    description: "Navigate to category filter",
                  });
                }}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                    category.color === "primary"
                      ? "bg-primary/10 text-primary"
                      : category.color === "accent"
                      ? "bg-accent/10 text-accent"
                      : category.color === "teal"
                      ? "bg-teal/10 text-teal"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  <span className="text-xl">{getCategoryEmoji(category.id)}</span>
                </div>
                <h3 className="font-semibold text-foreground">{category.name}</h3>
              </button>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
};

const getCategoryEmoji = (id: string): string => {
  const emojis: Record<string, string> = {
    spaza: "🏪",
    food: "🍔",
    services: "🔧",
    retail: "🛍️",
    health: "💊",
    transport: "🚗",
  };
  return emojis[id] || "📦";
};

export default ExplorePage;
