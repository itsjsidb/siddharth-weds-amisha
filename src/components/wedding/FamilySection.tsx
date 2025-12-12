import { weddingData } from "@/data/weddingData";
import { Users, Heart } from "lucide-react";

const FamilySection = () => {
  return (
    <section id="family" className="py-20 md:py-28 bg-gradient-ornate">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-lg text-secondary tracking-[0.2em] uppercase mb-2">
            With Love
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Our Family
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-secondary" />
            <div className="w-3 h-3 bg-secondary rotate-45" />
            <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-secondary" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* Parents Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Groom's Family */}
            <div className="bg-card border-2 border-secondary/30 rounded-lg p-8 text-center hover:border-secondary/60 transition-colors">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-2">
                Groom's Parents
              </h3>
              <p className="font-body text-lg text-secondary mb-1">
                Binduben & Hanumanprasad Jaiswal
              </p>
              <p className="font-body text-muted-foreground text-sm">
                (Grandparents: Late Jashodaben & Maharajdin Jaiswal)
              </p>
            </div>

            {/* Bride's Family */}
            <div className="bg-card border-2 border-secondary/30 rounded-lg p-8 text-center hover:border-secondary/60 transition-colors">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-2">
                Bride's Parents
              </h3>
              <p className="font-body text-lg text-secondary mb-1">
                Kusum & Premlal Bhagwatiprasad Shahu
              </p>
            </div>
          </div>

          {/* Brothers */}
          <div className="bg-card border-2 border-secondary/30 rounded-lg p-8 text-center">
            <h3 className="font-display text-2xl text-foreground mb-4">
              Brothers
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {weddingData.family.brothers.map((brother) => (
                <span
                  key={brother}
                  className="px-6 py-2 bg-secondary/10 border border-secondary/30 rounded-full font-body text-lg text-foreground"
                >
                  {brother}
                </span>
              ))}
            </div>
          </div>

          {/* Uncles & Aunts */}
          <div className="bg-card border-2 border-secondary/30 rounded-lg p-8 text-center">
            <h3 className="font-display text-2xl text-foreground mb-4">
              Respected Elders
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {weddingData.family.unclesAunts.map((member) => (
                <span
                  key={member.name}
                  className="px-6 py-2 bg-primary/10 border border-primary/30 rounded-full font-body text-lg text-foreground"
                >
                  {member.name} ({member.relation})
                </span>
              ))}
            </div>
          </div>

          {/* Tahuko */}
          <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-8 text-center">
            <Heart className="w-8 h-8 text-primary mx-auto mb-4 fill-primary" />
            <h3 className="font-display text-2xl text-foreground mb-4">
              With Special Thanks
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {weddingData.family.tahuko.map((name) => (
                <span
                  key={name}
                  className="px-6 py-2 bg-background border border-secondary/30 rounded-full font-body text-lg text-foreground"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilySection;
