import { weddingData } from "@/data/weddingData";
import { Heart, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        {/* Tahuko Message */}
        <div className="text-center mb-12">
          <div className="inline-block bg-background/10 backdrop-blur-sm border-2 border-secondary/40 rounded-lg p-8 max-w-2xl">
            <p className="font-script text-3xl md:text-4xl text-secondary mb-2">
              ~ तहुको ~
            </p>
            <p className="font-body text-xl md:text-2xl italic">
              "{weddingData.tahukoMessage}"
            </p>
          </div>
        </div>

        {/* Venue */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-secondary" />
            <h3 className="font-display text-xl">{weddingData.venues.main.name}</h3>
          </div>
          <p className="font-body text-primary-foreground/80">
            {weddingData.venues.main.address}
          </p>
        </div>

        {/* Decorative Separator */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-secondary/50" />
          <Heart className="w-6 h-6 text-secondary fill-secondary" />
          <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-secondary/50" />
        </div>

        {/* Couple Names */}
        <div className="text-center">
          <p className="font-script text-4xl md:text-5xl text-secondary mb-4">
            Siddharth & Amisha
          </p>
          <p className="font-body text-lg text-primary-foreground/80">
            29th January 2026
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="font-body text-sm text-primary-foreground/60">
            Made with <Heart className="w-4 h-4 inline text-secondary fill-secondary" /> for our special day
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
