import { useState } from "react";
import { weddingData } from "@/data/weddingData";
import { Send, Phone, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface RSVPForm {
  name: string;
  guests: number;
  message: string;
}

const RSVPSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<RSVPForm>({
    name: "",
    guests: 1,
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Please enter your name",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call - in production, this would connect to a backend
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: "RSVP Submitted!",
        description: "Thank you for confirming your attendance. We look forward to celebrating with you!",
      });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? parseInt(value) || 1 : value,
    }));
  };

  return (
    <section id="rsvp" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-lg text-secondary tracking-[0.2em] uppercase mb-2">
            Respond
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            RSVP
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-secondary" />
            <div className="w-3 h-3 bg-secondary rotate-45" />
            <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-secondary" />
          </div>
          <p className="font-body text-lg text-muted-foreground mt-6 max-w-xl mx-auto">
            Please let us know if you'll be joining us for our special day
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {isSubmitted ? (
            <div className="bg-background border-2 border-secondary rounded-lg p-8 md:p-12 text-center">
              <CheckCircle className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h3 className="font-display text-2xl text-foreground mb-4">
                Thank You!
              </h3>
              <p className="font-body text-lg text-muted-foreground">
                Your RSVP has been received. We can't wait to celebrate with you!
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-background border-2 border-secondary/30 rounded-lg p-8 md:p-12 space-y-6"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block font-body text-lg text-foreground mb-2"
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-card border-2 border-secondary/30 rounded-lg font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary transition-colors"
                  required
                  maxLength={100}
                />
              </div>

              {/* Number of Guests */}
              <div>
                <label
                  htmlFor="guests"
                  className="block font-body text-lg text-foreground mb-2"
                >
                  Number of Guests
                </label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  min="1"
                  max="10"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-card border-2 border-secondary/30 rounded-lg font-body text-foreground focus:outline-none focus:border-secondary transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block font-body text-lg text-foreground mb-2"
                >
                  Wishes for the Couple
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your blessings and wishes..."
                  className="w-full px-4 py-3 bg-card border-2 border-secondary/30 rounded-lg font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary transition-colors resize-none"
                  maxLength={500}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground py-4 px-8 rounded-lg font-display text-lg hover:bg-wedding-red-dark transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send RSVP</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Contact Info */}
          <div className="mt-12 text-center">
            <h3 className="font-display text-xl text-foreground mb-6">
              Or Call Us Directly
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {weddingData.contacts.map((contact) => (
                <a
                  key={contact.phone}
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2 px-6 py-3 bg-secondary/10 border border-secondary/30 rounded-full font-body text-foreground hover:bg-secondary/20 transition-colors"
                >
                  <Phone className="w-4 h-4 text-secondary" />
                  <span>{contact.name}: {contact.phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RSVPSection;
