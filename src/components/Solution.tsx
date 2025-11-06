import bookCover from "@/assets/book-cover.jpg";

const Solution = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-card to-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Welcome Home: The Sacred Path of
          <br />
          <span className="text-primary">Sensual Self-Love</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img 
              src={bookCover} 
              alt="The Sacred Path of Sensual Self-Love ebook cover" 
              className="w-full max-w-md rounded-lg shadow-[var(--shadow-elegant)]"
            />
          </div>
          
          <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
            <p className="text-xl">
              This ebook is your urgent invitation to come home to your body. It is the guide to stop abandoning yourself and start arriving, moment by moment, in the truth of your own flesh.
            </p>
            
            <p className="text-xl font-medium text-foreground">
              This is not self-care as maintenance on a machine; it is{" "}
              <span className="text-primary font-bold">Self-Cherishing</span>, treating yourself as a beloved to be honored.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
