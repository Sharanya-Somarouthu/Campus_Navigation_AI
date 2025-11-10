import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Calendar, MessageSquare, Users, Building, Navigation } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
              Campus Navigator
              <span className="block text-primary mt-2">AI-Powered Guide</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Navigate your campus effortlessly with real-time directions, event updates, 
              and an intelligent AI assistant that knows your university inside out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Link to="/auth">
                <Button size="lg" className="text-lg px-8 py-6 shadow-glow">
                  Get Started
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Explore Campus
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-foreground">
            Everything You Need to Navigate Campus
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<MapPin className="w-10 h-10" />}
              title="Real-Time Navigation"
              description="Get turn-by-turn directions to any location on campus with live updates and optimal routes."
            />
            <FeatureCard
              icon={<MessageSquare className="w-10 h-10" />}
              title="AI Assistant"
              description="Ask questions about campus facilities, events, dining options, and get instant answers."
            />
            <FeatureCard
              icon={<Calendar className="w-10 h-10" />}
              title="Events Calendar"
              description="Stay updated with workshops, seminars, career fairs, and social events happening on campus."
            />
            <FeatureCard
              icon={<Building className="w-10 h-10" />}
              title="Department Directory"
              description="Find any department, office, or facility with detailed location information and contact details."
            />
            <FeatureCard
              icon={<Users className="w-10 h-10" />}
              title="Student Services"
              description="Quick access to counseling, health services, career support, and administrative offices."
            />
            <FeatureCard
              icon={<Navigation className="w-10 h-10" />}
              title="Smart Routing"
              description="Personalized routes based on your schedule, preferences, and favorite campus spots."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Ready to Explore Your Campus?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of students who navigate smarter with our AI-powered campus guide.
          </p>
          <Link to="/auth">
            <Button size="lg" className="text-lg px-10 py-6 shadow-glow">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => {
  return (
    <div className="p-6 rounded-lg border border-border bg-card hover:shadow-glow transition-all duration-300 hover:scale-105">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-card-foreground">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
};

export default Index;
