import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import milkImg from "@/assets/milk-product.jpg";
import gheeImg from "@/assets/ghee-product.jpg";

const products = [
  {
    name: "Fresh Farm Milk",
    desc: "Pure, unprocessed cow milk delivered fresh every morning. Rich in calcium and natural nutrients.",
    price: "₹60 / Litre",
    image: milkImg,
  },
  {
    name: "Desi Ghee",
    desc: "Traditional bilona-method ghee made from pure cow milk. Golden, aromatic, and incredibly rich.",
    price: "₹700 / Kg",
    image: gheeImg,
  },
];

const Products = () => (
  <section id="products" className="py-24">
    <div className="container mx-auto px-4 lg:px-8">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase text-gold">Our Products</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Pure Dairy, Straight From the Farm
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {products.map((p, i) => (
          <ScrollReveal key={p.name} delay={i * 0.15}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group rounded-2xl overflow-hidden bg-card shadow-soft hover:shadow-card transition-shadow duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">{p.name}</h3>
                <p className="font-body text-sm text-muted-foreground mb-4">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-gold">{p.price}</span>
                  <a
                    href={`https://wa.me/919999999999?text=I%20want%20to%20order%20${encodeURIComponent(p.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle size={16} />
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Products;
