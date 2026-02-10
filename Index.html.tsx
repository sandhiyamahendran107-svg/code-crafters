import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GraduationCap, Sparkles, ArrowRight, BookOpen, Code2, Trophy } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background animated-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-neon-violet/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-green/5 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 py-20 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-4 rounded-3xl bg-gradient-to-br from-neon-blue to-neon-violet shadow-glow">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Learn & Lead</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 flex items-center justify-center gap-3">
            <Sparkles className="h-6 w-6 text-neon-green" />
            Study • Practice • Get Placed
            <Sparkles className="h-6 w-6 text-neon-green" />
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Your personalized learning platform to master skills, practice coding, 
            and prepare for your dream career. Powered by real AI assistance.
          </p>

          <Button 
            onClick={() => navigate('/auth')}
            className="btn-neon text-white text-lg px-12 py-6 gap-3"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card p-8 rounded-2xl text-center hover-glow animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 rounded-2xl bg-neon-blue/20 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-neon-blue" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Personalized Learning</h3>
            <p className="text-muted-foreground">
              Choose your career path and get a custom curriculum with all required skills
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl text-center hover-glow animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="w-16 h-16 rounded-2xl bg-neon-green/20 flex items-center justify-center mx-auto mb-4">
              <Code2 className="h-8 w-8 text-neon-green" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real Practice</h3>
            <p className="text-muted-foreground">
              Solve coding challenges with real code execution and instant feedback
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl text-center hover-glow animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="w-16 h-16 rounded-2xl bg-neon-violet/20 flex items-center justify-center mx-auto mb-4">
              <Trophy className="h-8 w-8 text-neon-violet" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Get Placed</h3>
            <p className="text-muted-foreground">
              Track progress, complete your path, and become job-ready
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-muted-foreground mb-4">
            Join thousands of students preparing for their dream careers
          </p>
          <Button 
            variant="outline" 
            onClick={() => navigate('/auth')}
            className="gap-2"
          >
            Already have an account? Sign In
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
