import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import bookCover from "@/assets/book-cover.jpg";

const benefits = [
  "9-step sensual path to body sanctuary",
  "Art of Sensory Reclamation practices",
  "Daily Self-Cherishing rituals",
  "Transform self-criticism into devotion",
  "Embody pleasure as medicine",
  "Lifetime access to all materials",
];

const CTA = () => {
  return (
    <section id="cta" className="py-24 px-6 bg-gradient-to-b from-background to-card">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card border-2 border-primary/20 rounded-3xl p-10 md:p-16 shadow-[var(--shadow-elegant)] text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Don't Wait Until You're Ready.
            <br />
            Don't Wait Until You're <span className="text-primary">Perfect.</span>
          </h2>
          
          <p className="text-xl mb-12 text-foreground/80 leading-relaxed max-w-2xl mx-auto">
            Download 'The Sacred Path of Sensual Self-Love' now and start your homecoming today.
          </p>
          
          {/* Pricing Section with Book Cover */}
          <div className="grid md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto mb-10">
            <div className="flex justify-center">
              <img 
                src={bookCover} 
                alt="The Sacred Path of Sensual Self-Love ebook cover" 
                className="w-full max-w-sm rounded-lg shadow-[var(--shadow-elegant)]"
              />
            </div>
            
            <div className="bg-secondary/30 rounded-2xl p-8">
              <div className="mb-6">
                <div className="text-5xl font-bold text-primary mb-2">$11.11</div>
                <p className="text-muted-foreground">One-time investment in yourself</p>
              </div>
              
              <div className="space-y-3 text-left mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="hero" size="xl" className="w-full">
                Get The Complete Ebook Now
              </Button>
              
              <p className="text-sm text-muted-foreground mt-6">
                ✨ Special bonus for the first 48 hours: Daily Sensual Rituals Checklist
              </p>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 mt-8">
            <p className="text-lg text-foreground/70 italic">
              "The time has come to stop waiting and start cherishing. Your body is calling you home."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
