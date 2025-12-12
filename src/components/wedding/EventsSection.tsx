import { weddingData } from "@/data/weddingData";
import { MapPin, Clock } from "lucide-react";

const EventsSection = () => {
  return (
    <section id="events" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-lg text-secondary tracking-[0.2em] uppercase mb-2">
            Celebration
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Wedding Events
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-secondary" />
            <div className="w-3 h-3 bg-secondary rotate-45" />
            <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-secondary" />
          </div>
        </div>

        {/* Venue Info */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <div className="bg-background/80 border-2 border-secondary/40 rounded-lg p-6">
            <MapPin className="w-8 h-8 text-secondary mx-auto mb-3" />
            <h3 className="font-display text-xl text-foreground mb-2">
              {weddingData.venues.main.name}
            </h3>
            <p className="font-body text-muted-foreground">
              {weddingData.venues.main.address}
            </p>
          </div>
        </div>

        {/* Events Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-secondary to-secondary/30 md:-translate-x-1/2" />

          {/* Events */}
          <div className="space-y-8">
            {weddingData.events.map((event, index) => (
              <div
                key={event.id}
                className={`relative flex items-start gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-background md:-translate-x-1/2 z-10" />

                {/* Event Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="bg-background border-2 border-secondary/30 rounded-lg p-6 hover:border-secondary/60 hover:shadow-lg transition-all duration-300">
                    {/* Event Icon */}
                    <span className="text-3xl mb-3 block">{event.icon}</span>

                    {/* Event Name */}
                    <h3 className="font-display text-xl text-foreground mb-2">
                      {event.name}
                    </h3>

                    {/* Date & Time */}
                    <div className="flex items-center gap-2 text-secondary mb-2">
                      <Clock className="w-4 h-4" />
                      <span className="font-body text-sm">
                        {event.date} • {event.time}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="font-body text-muted-foreground text-sm">
                      {event.description}
                    </p>

                    {/* Venue (if different) */}
                    {event.venue && (
                      <div className="flex items-center gap-2 text-muted-foreground mt-3 text-sm">
                        <MapPin className="w-4 h-4" />
                        <span className="font-body">{event.venue}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
