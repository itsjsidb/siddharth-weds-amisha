import { weddingData } from "@/data/weddingData";
import OrnateFrame from "./OrnateFrame";
import { Heart } from "lucide-react";

const CoupleSection = () => {
  return (
    <section id="couple" className="py-20 md:py-28 bg-gradient-ornate">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-lg text-secondary tracking-[0.2em] uppercase mb-2">
            The Couple
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Two Souls, One Journey
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-secondary" />
            <div className="w-3 h-3 bg-secondary rotate-45" />
            <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-secondary" />
          </div>
        </div>

        {/* Couple Cards */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 max-w-5xl mx-auto">
          {/* Groom */}
          <div className="flex flex-col items-center">
            <OrnateFrame className="w-full max-w-sm mb-8">
              <div className="aspect-[3/4] bg-gradient-to-br from-muted to-card flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <span className="text-6xl">🤵</span>
                  </div>
                  <p className="font-body text-muted-foreground italic">
                    Groom's Photo
                  </p>
                </div>
              </div>
            </OrnateFrame>
            
            <div className="text-center">
              <h3 className="font-script text-4xl md:text-5xl text-primary mb-2">
                {weddingData.couple.groom.name}
              </h3>
              <p className="font-body text-lg text-muted-foreground mb-4">
                {weddingData.couple.groom.parents}
              </p>
              <p className="font-body text-base text-secondary/80">
                Grandson of {weddingData.couple.groom.grandparents}
              </p>
            </div>
          </div>

          {/* Heart Connector (hidden on mobile) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Heart className="w-12 h-12 text-primary fill-primary animate-pulse-gold" />
          </div>

          {/* Bride */}
          <div className="flex flex-col items-center">
            <OrnateFrame className="w-full max-w-sm mb-8">
              <div className="aspect-[3/4] bg-gradient-to-br from-muted to-card flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <span className="text-6xl">👰</span>
                  </div>
                  <p className="font-body text-muted-foreground italic">
                    Bride's Photo
                  </p>
                </div>
              </div>
            </OrnateFrame>
            
            <div className="text-center">
              <h3 className="font-script text-4xl md:text-5xl text-primary mb-2">
                {weddingData.couple.bride.name}
              </h3>
              <p className="font-body text-lg text-muted-foreground">
                {weddingData.couple.bride.parents}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Heart */}
        <div className="flex md:hidden justify-center my-8">
          <Heart className="w-10 h-10 text-primary fill-primary animate-pulse-gold" />
        </div>
      </div>
    </section>
  );
};

export default CoupleSection;
