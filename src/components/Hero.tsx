import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          filter: 'brightness(0.7)'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background/90" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Stop Fixing Your Body.
          <br />
          <span className="text-primary">Start Loving Your Self.</span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl mb-8 font-light text-foreground/90">
          The 9-Step Sensual Path to Transform Your Body from Project to Sanctuary
        </h2>
        
        <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-foreground/80 font-light">
          From Chanelle, Intimate Coach who guides women back to a life of passion, pleasure, and purpose.
        </p>
        
        <Button 
          variant="hero" 
          size="xl"
          className="animate-slide-up"
          onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Begin Your Homecoming
        </Button>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
