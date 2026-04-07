import { Tractor, FlaskConical, PackageCheck, Heart } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const points = [
  { icon: Tractor, title: "Farm Direct", desc: "No middlemen. Milk comes straight from our cattle to you." },
  { icon: FlaskConical, title: "Quality Tested", desc: "Every batch is lab-tested for purity and freshness." },
  { icon: PackageCheck, title: "Hygienic Packaging", desc: "Sealed and sanitised packaging for your safety." },
  { icon: Heart, title: "Trusted by Families", desc: "Hundreds of families in Hyderabad trust us daily." },
];

const WhyChooseUs = () => (
  <section id="why-us" className="py-24 bg-secondary">
    <div className="container mx-auto px-4 lg:px-8">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-gold">Why Us</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Why Choose PureDairy?
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {points.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 0.1}>
            <div className="rounded-2xl bg-background p-6 text-center shadow-soft hover:shadow-card transition-shadow duration-300 group">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors">
                <p.icon className="text-gold" size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{p.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{p.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
