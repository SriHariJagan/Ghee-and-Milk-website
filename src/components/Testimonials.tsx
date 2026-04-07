import { Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reviews = [
  {
    name: "Priya Sharma",
    text: "The milk is incredibly fresh and tastes just like we used to get in our village. My kids love it!",
  },
  {
    name: "Rajesh Kumar",
    text: "The desi ghee is absolutely authentic. You can smell the purity. Highly recommended for every home.",
  },
  {
    name: "Fatima Begum",
    text: "We've been ordering for 6 months now. The quality is consistent and delivery is always on time.",
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-24">
    <div className="container mx-auto px-4 lg:px-8">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-gold">Testimonials</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            What Our Customers Say
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <ScrollReveal key={r.name} delay={i * 0.15}>
            <div className="rounded-2xl bg-card p-8 shadow-soft hover:shadow-card transition-shadow duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground mb-6 italic">"{r.text}"</p>
              <p className="font-heading text-base font-semibold text-foreground">{r.name}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
