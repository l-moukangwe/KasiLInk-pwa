import { Lightbulb, BookOpen, TrendingUp, Users, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import BottomNav from '@/components/layout/BottomNav';

const resources = [
  {
    id: '1',
    title: 'Starting Your Spaza Shop',
    description: 'A complete guide to opening your own local shop',
    icon: BookOpen,
    category: 'Guide',
    color: 'bg-primary/10 text-primary',
  },
  {
    id: '2',
    title: 'Financial Literacy Basics',
    description: 'Learn to manage money and grow your business',
    icon: TrendingUp,
    category: 'Course',
    color: 'bg-teal/10 text-teal',
  },
  {
    id: '3',
    title: 'Community Networking',
    description: 'Connect with other entrepreneurs in your area',
    icon: Users,
    category: 'Network',
    color: 'bg-accent/10 text-accent',
  },
];

const EmpowermentHubPage = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Empowerment Hub" />

      <main className="px-4 py-6 page-enter">
        {/* Hero Section */}
        <div className="gradient-hub rounded-2xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="w-14 h-14 bg-primary-foreground/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm">
              <Lightbulb className="w-7 h-7 text-primary-foreground" strokeWidth={1.5} />
            </div>
            <h2 className="text-xl font-bold text-primary-foreground mb-2">
              Grow Your Business
            </h2>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Access resources, courses, and support designed to help township entrepreneurs thrive
            </p>
          </div>
        </div>

        {/* Resources Section */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4 px-1">
            Featured Resources
          </h3>

          <div className="space-y-3">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <button
                  key={resource.id}
                  className="w-full business-card flex items-center gap-4 text-left animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${resource.color}`}>
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {resource.category}
                      </span>
                    </div>
                    <h4 className="font-semibold text-foreground truncate">
                      {resource.title}
                    </h4>
                    <p className="text-sm text-muted-foreground truncate">
                      {resource.description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="bg-card rounded-2xl p-6 shadow-card">
          <h3 className="font-semibold text-foreground mb-2">More Coming Soon</h3>
          <p className="text-sm text-muted-foreground mb-4">
            We're working on more resources including video tutorials, mentorship programs, and funding opportunities.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Video Courses', 'Mentorship', 'Funding', 'Workshops'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default EmpowermentHubPage;
