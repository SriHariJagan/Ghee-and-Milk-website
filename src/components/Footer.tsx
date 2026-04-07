import { Instagram, Facebook, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-foreground py-12">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <img src={logo} alt="PureDairy Farm Fresh" className="h-28" />
          <p className="font-body text-sm text-background/60 mt-1">Pure milk & ghee, delivered fresh.</p>
        </div>

        <div className="flex items-center gap-4">
          {[Instagram, Facebook, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background/70 hover:bg-background/20 hover:text-background transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 border-t border-background/10 pt-6 text-center">
        <p className="font-body text-xs text-background/50">
          © {new Date().getFullYear()} PureDairy. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
