import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const contactInfo = [
  { icon: Phone, label: "+91 99999 99999", sub: "Call us anytime", href: "tel:+919999999999" },
  { icon: Mail, label: "info@puredairy.in", sub: "Email us your queries", href: "mailto:info@puredairy.in" },
  { icon: MapPin, label: "Hyderabad, Telangana", sub: "India", href: "#" },
  { icon: Clock, label: "6:00 AM – 9:00 PM", sub: "Mon – Sun", href: "#" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Enquiry from " + form.name);
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`);
    window.location.href = `mailto:info@puredairy.in?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition-all";

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-semibold tracking-widest uppercase text-gold">Get in Touch</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-3">Contact Us</h2>
            <p className="font-body text-muted-foreground">Have questions or want to place an order? We'd love to hear from you.</p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
          {/* Box 1: Details (left) + Map (right) */}
          <ScrollReveal>
            <div className="rounded-2xl bg-background shadow-soft overflow-hidden">
              <div className="grid md:grid-cols-2">
                {/* Left — Contact Details */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-8">Contact Details</h3>
                  <div className="space-y-6">
                    {contactInfo.map((item) => (
                      <a key={item.label} href={item.href} className="flex items-center gap-4 group">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <item.icon className="text-primary" size={20} />
                        </div>
                        <div>
                          <p className="font-body text-sm font-medium text-foreground">{item.label}</p>
                          <p className="font-body text-xs text-muted-foreground">{item.sub}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right — Map */}
                <div className="min-h-[300px] md:min-h-0">
                  <iframe
                    title="PureDairy Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.3170752842!2d78.24323119204592!3d17.412608515891447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: 300 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Box 2: Contact Form */}
          <ScrollReveal delay={0.15}>
            <form onSubmit={handleSubmit} className="rounded-2xl bg-background p-8 lg:p-10 shadow-soft">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-8">Send Us a Message</h3>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="font-body text-xs font-medium text-muted-foreground mb-1.5 block">Your Name</label>
                  <input type="text" placeholder="John Doe" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="font-body text-xs font-medium text-muted-foreground mb-1.5 block">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                </div>
              </div>

              <div className="mb-6">
                <label className="font-body text-xs font-medium text-muted-foreground mb-1.5 block">Your Message</label>
                <textarea placeholder="Tell us what you need..." rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
              </div>

              <button type="submit" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-body text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
                <Send size={16} />
                Send Message
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
