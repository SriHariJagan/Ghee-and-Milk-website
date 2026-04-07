import { Leaf, ShieldCheck, Truck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const features = [
  { icon: Leaf, title: "100% Natural", desc: "No chemicals, no additives — just pure milk and ghee." },
  { icon: ShieldCheck, title: "No Preservatives", desc: "We never add preservatives. What you get is real dairy." },
  { icon: Truck, title: "Farm Fresh", desc: "Delivered straight from our farm every single morning." },
];

const About = () => (
  <section id="about" className="py-24 bg-secondary">
    <div className="container mx-auto px-4 lg:px-8">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-gold">Our Story</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Rooted in Purity & Trust
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            For generations, our family has nurtured cattle with love and care on our organic farms in Hyderabad. Every drop of milk and spoon of ghee carries our promise of purity.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <ScrollReveal key={f.title} delay={i * 0.15}>
            <div className="rounded-2xl bg-background p-8 text-center shadow-soft hover:shadow-card transition-shadow duration-300">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <f.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{f.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
