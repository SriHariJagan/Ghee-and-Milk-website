import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroBg} alt="Dairy farm at sunrise" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
    </div>

    <div className="container relative z-10 mx-auto px-4 lg:px-8 py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-block rounded-full bg-gold/20 px-4 py-1.5 text-sm font-medium text-gold mb-6"
        >
          🥛 Farm Fresh Goodness
        </motion.span>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-background mb-6">
          Pure Farm Fresh Milk &{" "}
          <span className="text-gradient-gold">Authentic Ghee</span>
        </h1>

        <p className="font-body text-lg text-background/80 mb-10 max-w-lg">
          Delivered fresh from our farms to your home. 100% natural, no preservatives — just pure dairy goodness.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://wa.me/919999999999?text=I%20want%20to%20order%20milk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-gold hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={20} />
            Order on WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-background/40 px-7 py-3.5 text-base font-semibold text-background hover:bg-background/10 transition-colors"
          >
            <Phone size={20} />
            Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
