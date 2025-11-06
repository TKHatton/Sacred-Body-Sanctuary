import { Heart, Eye, Sparkles, Wind, Home } from "lucide-react";

const pillars = [
  {
    icon: Heart,
    title: "Reclaim Pleasure as Medicine",
    description: "Discover why deep, embodied pleasure is your birthright and the most radical act of self-love you could ever practice.",
  },
  {
    icon: Eye,
    title: "Rewrite the Mirror Narrative",
    description: "Replace 'I need to fix' with 'I choose to cherish,' by adoring the flaws, scars, and curves that tell the magnificent story of your becoming.",
  },
  {
    icon: Sparkles,
    title: "Transform Self-Care into Devotion",
    description: "Shift from productivity-driven self-care to Self-Cherishing, creating daily rituals of touch, breath, and sensation that consecrate every moment of your life.",
  },
  {
    icon: Wind,
    title: "Practice Sensory Reclamation",
    description: "Learn to use the Art of Sensory Reclamation (Sight, Sound, Touch, Smell, Taste) to transition from living half-asleep to fully inhabiting your life.",
  },
  {
    icon: Home,
    title: "Embody Spirituality",
    description: "Understand that the most profound spiritual path is not transcendence, but descent: sinking into the wisdom of your bones and treating your body as a temple.",
  },
];

const Pillars = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Inside the Sacred Path,
          <br />
          You Will Learn To:
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{pillar.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 bg-accent/20 border-l-4 border-accent p-8 rounded-r-2xl max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">The Only Path That Begins Exactly Where You Are</h3>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Love is not a reward for transformation; it is the catalyst for it. You are not broken, you are not a project that needs completing. The practice is gentleness, the practice is returning, again and again, without judgment.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pillars;
