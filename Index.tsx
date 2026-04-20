import { motion } from "framer-motion";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import ShootingStars from "@/components/ShootingStars";
import VideoGallery from "@/components/VideoGallery";
import ServicesSection from "@/components/ServicesSection";
import logo from "@/assets/logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ShootingStars />

      <div className="relative z-10">
        {/* Hero */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <img
              src={logo}
              alt="Smoked Out Garage"
              className="w-[280px] sm:w-[400px] md:w-[500px] lg:w-[600px] h-auto drop-shadow-[0_0_40px_rgba(236,72,153,0.4)]"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-muted-foreground text-lg sm:text-xl md:text-2xl tracking-[0.3em] uppercase text-center font-light"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Professional Window Tinting
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex items-center gap-2 mt-4 text-muted-foreground text-sm"
          >
            <MapPin className="w-4 h-4 text-primary" />
            <span>Omaha, NE</span>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex gap-6 mt-10"
          >
            <a
              href="https://www.facebook.com/p/Smoked-Out-Garage-61556277909833/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-14 h-14 rounded-full border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Facebook className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.instagram.com/smoked.out.garage"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-14 h-14 rounded-full border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Instagram className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1"
            >
              <motion.div className="w-1.5 h-2.5 rounded-full bg-primary" />
            </motion.div>
          </motion.div>
        </section>

        {/* Our Work - Video Gallery */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-center mb-4 tracking-wider"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our <span className="text-primary">Work</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-center mb-12 max-w-lg mx-auto"
            >
              Check out some of our recent builds and tint jobs. Tap any video to watch.
            </motion.p>
            <VideoGallery />
          </div>
        </section>

        {/* Services */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-center mb-4 tracking-wider"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Tinting <span className="text-primary">Services</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-center mb-12 max-w-lg mx-auto"
            >
              Professional window tinting for all vehicles. Contact us for a custom quote.
            </motion.p>
            <ServicesSection />
          </div>
        </section>

        {/* Contact */}
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-center mb-4 tracking-wider"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Get In <span className="text-primary">Touch</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-center mb-12 max-w-lg mx-auto"
            >
              Ready to get your windows tinted? Reach out for a quote.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: <Phone className="w-6 h-6" />, label: "Call Us", value: "(402) 709-4352", href: "tel:+14027094352" },
                { icon: <Mail className="w-6 h-6" />, label: "Email", value: "jose.jfm11@gmail.com", href: "mailto:jose.jfm11@gmail.com" },
                { icon: <MapPin className="w-6 h-6" />, label: "Visit Us", value: "1929 S 20th St, Omaha, NE 68108", href: "https://maps.google.com/?q=1929+S+20th+St+Omaha+NE+68108" },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center p-6 rounded-lg border border-border bg-card/20 hover:border-primary/40 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-semibold tracking-wider mb-1 text-foreground" style={{ fontFamily: "var(--font-heading)" }}>{item.label}</h3>
                  <p className="text-muted-foreground text-sm">{item.value}</p>
                </motion.a>
              ))}
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-10 rounded-lg overflow-hidden border border-border bg-card/20"
            >
              <iframe
                title="Smoked Out Garage location map"
                src="https://www.google.com/maps?q=1929+S+20th+St,+Omaha,+NE+68108&output=embed"
                width="100%"
                height="400"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full border-0 grayscale-[30%] contrast-110"
              />
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-border">
          <div className="max-w-4xl mx-auto text-center">
            <img src={logo} alt="Smoked Out Garage" className="w-40 h-auto mx-auto opacity-60 mb-6" />
            <div className="flex justify-center gap-6 mb-4">
              <a href="https://www.facebook.com/p/Smoked-Out-Garage-61556277909833/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/smoked.out.garage" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="text-muted-foreground/50 text-xs mb-1">1929 S 20th St, Omaha, NE 68108 · (402) 709-4352</p>
            <p className="text-muted-foreground/40 text-xs tracking-wider">
              © {new Date().getFullYear()} Smoked Out Garage. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
