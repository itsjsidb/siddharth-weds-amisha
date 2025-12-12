import CountdownTimer from "./CountdownTimer";
import { weddingData } from "@/data/weddingData";
import { Heart, ChevronDown } from "lucide-react";

const HeroSection = () => {
  const scrollToCouple = () => {
    const element = document.querySelector("#couple");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Decorative pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Om symbol */}
        <div className="text-secondary text-4xl md:text-5xl mb-4 animate-float">
          ॐ
        </div>

        {/* Shubh Vivah */}
        <p className="font-body text-lg md:text-xl text-secondary/90 tracking-[0.3em] uppercase mb-4">
          Shubh Vivah
        </p>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-secondary" />
          <Heart className="text-secondary w-5 h-5 fill-secondary" />
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-secondary" />
        </div>

        {/* Couple Names */}
        <h1 className="font-script text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-2">
          {weddingData.couple.groom.name}
        </h1>
        <p className="font-display text-2xl md:text-3xl text-secondary italic mb-2">
          weds
        </p>
        <h1 className="font-script text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-8">
          {weddingData.couple.bride.name}
        </h1>

        {/* Date */}
        <div className="mb-8">
          <p className="font-display text-xl md:text-2xl text-primary-foreground/90 mb-2">
            Thursday, 29th January 2026
          </p>
          <p className="font-body text-base md:text-lg text-secondary/80">
            {weddingData.vikramSamvat}
          </p>
        </div>

        {/* Countdown */}
        <div className="mb-12">
          <p className="font-body text-lg text-primary-foreground/80 mb-4 tracking-wide">
            Counting Down to Our Special Day
          </p>
          <CountdownTimer />
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToCouple}
          className="animate-bounce text-secondary hover:text-wedding-gold-light transition-colors"
          aria-label="Scroll to couple section"
        >
          <ChevronDown size={32} />
        </button>
      </div>

      {/* Bottom decorative border */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
