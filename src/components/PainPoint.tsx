const PainPoint = () => {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What if Self-Love Isn't About Thinking Differently,
            <br />
            But About <span className="text-primary">Feeling More?</span>
          </h2>
        </div>
        
        <div className="prose prose-lg max-w-3xl mx-auto text-foreground/80 space-y-6">
          <p className="text-xl leading-relaxed">
            You've tried the affirmations. You've read the mindset books. Yet, you still feel disconnected, viewing your body as a problem to solve, a project to manage, or a barrier to overcome.
          </p>
          
          <p className="text-xl leading-relaxed">
            You live in your head, constantly judging, measuring your worth in reflections and numbers, and you've forgotten the innate wisdom that hums beneath your skin.
          </p>
          
          <div className="bg-secondary/30 border-l-4 border-primary p-8 my-8 rounded-r-lg">
            <p className="text-xl font-medium text-foreground">
              The truth: You are exhausted by the cycle of self-criticism, and waiting until you're "perfect" to offer yourself devotion is no longer an option.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoint;
