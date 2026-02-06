import { useState, useMemo } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import BottomNav from '@/components/layout/BottomNav';
import BusinessCard from '@/components/business/BusinessCard';
import CategoryFilter from '@/components/business/CategoryFilter';
import SearchBar from '@/components/business/SearchBar';
import { mockBusinesses, categories } from '@/data/mockData';
import { Business, BusinessCategory } from '@/types';
import { useToast } from '@/hooks/use-toast';

const BrowseBusinessesPage = () => {
  const { toast } = useToast();
  const [businesses, setBusinesses] = useState<Business[]>(mockBusinesses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory | 'all'>('all');

  // Filter businesses based on search and category
  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const matchesSearch = searchQuery === '' || 
        business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.description?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' || 
        business.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [businesses, searchQuery, selectedCategory]);

  // Group businesses by category
  const groupedBusinesses = useMemo(() => {
    if (selectedCategory !== 'all') {
      return { [selectedCategory]: filteredBusinesses };
    }

    return filteredBusinesses.reduce((acc, business) => {
      const category = business.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(business);
      return acc;
    }, {} as Record<BusinessCategory, Business[]>);
  }, [filteredBusinesses, selectedCategory]);

  // Methods for dynamic business management
  const addBusiness = (business: Business) => {
    setBusinesses((prev) => [...prev, business]);
    toast({
      title: 'Business added',
      description: `${business.name} has been added successfully.`,
    });
  };

  const removeBusiness = (businessId: string) => {
    setBusinesses((prev) => prev.filter((b) => b.id !== businessId));
    toast({
      title: 'Business removed',
      description: 'The business has been removed.',
    });
  };

  const handleBusinessClick = (business: Business) => {
    toast({
      title: business.name,
      description: business.status === 'open' 
        ? 'View details coming soon!'
        : 'This business is currently closed.',
    });
  };

  const getCategoryName = (categoryId: BusinessCategory) => {
    return categories.find((c) => c.id === categoryId)?.name || categoryId;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader 
        title="Browse Businesses" 
        rightAction={
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search businesses..."
          />
        }
      />

      <main className="px-4 py-4 page-enter">
        {/* Category Filter */}
        <div className="mb-6">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Results Count */}
        <div className="mb-4 px-1">
          <p className="text-sm text-muted-foreground">
            {filteredBusinesses.length} business{filteredBusinesses.length !== 1 ? 'es' : ''} found
          </p>
        </div>

        {/* Business List */}
        {Object.keys(groupedBusinesses).length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">No businesses found</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              Try adjusting your search or category filter to find what you're looking for
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedBusinesses).map(([category, categoryBusinesses]) => (
              <section key={category}>
                {/* Category Header */}
                {selectedCategory === 'all' && (
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 px-1">
                    {getCategoryName(category as BusinessCategory)}
                  </h3>
                )}

                {/* Business Cards */}
                <div className="space-y-3">
                  {categoryBusinesses.map((business, index) => (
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
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default BrowseBusinessesPage;
