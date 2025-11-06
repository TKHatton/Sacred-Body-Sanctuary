const Author = () => {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 rounded-full bg-primary/10 mx-auto mb-6 flex items-center justify-center">
            <span className="text-5xl text-primary font-serif">C</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Your Guide</h2>
          <h3 className="text-2xl text-primary font-semibold mb-6">Chanelle</h3>
        </div>
        
        <div className="max-w-2xl mx-auto space-y-4 text-lg text-foreground/80 leading-relaxed">
          <p>
            As an Intimate Coach, Chanelle has dedicated her life to guiding women back to themselves, back to a life overflowing with passion, pleasure, and purpose.
          </p>
          <p>
            Her philosophy is simple yet profound: Your body is not a problem to be solved. It is a sanctuary to be cherished, a temple to be honored, and the gateway to your most authentic life.
          </p>
          <p className="text-foreground font-medium italic">
            "The journey home to yourself is the most important journey you'll ever take. And it begins right here, right now."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Author;
