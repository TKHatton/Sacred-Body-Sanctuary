const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-6">
          <h3 className="text-2xl font-serif font-bold text-primary mb-2">
            The Sacred Path
          </h3>
          <p className="text-muted-foreground">of Sensual Self-Love</p>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          © {new Date().getFullYear()} Chanelle, Intimate Coach. All rights reserved.
        </p>
        
        <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
          This ebook and all its contents are protected by copyright. Your journey to self-cherishing begins here.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
