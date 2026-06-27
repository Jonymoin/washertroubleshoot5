import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, Mail, MapPin, Clock, CheckCircle, MessageCircle, 
  Wrench, AlertCircle, Droplets, Zap, ShieldCheck, Star, 
  Menu, X, ChevronRight 
} from "lucide-react";

declare function gtag(...args: unknown[]): void;

const BASE = import.meta.env.BASE_URL;

function trackConversion(label: string) {
  if (typeof gtag !== "undefined") {
    gtag("event", "conversion", { send_to: `AW-17619132152/${label}` });
  }
}
function trackClick(action: string) {
  if (typeof gtag !== "undefined") {
    gtag("event", action, { event_category: "engagement" });
  }
}

// --- ANIMATION VARIANTS ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

// --- NAVBAR ---
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Brands", href: "#brands" },
    { name: "Why Us", href: "#why-us" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-dark py-3" : "py-5 bg-transparent"}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-1 text-xl font-display tracking-tight z-50">
          <Wrench className="text-primary w-6 h-6" />
          <span className="text-foreground">WasherTroubleshoot</span>
          <span className="gradient-text">SG</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {links.map(link => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-muted hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4 border-l border-border pl-6">
            <a href="tel:+6584130016" onClick={() => { trackConversion("call_click"); trackClick("phone_call"); }} className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary" />
              +65 8413 0016
            </a>
            <a href="https://wa.me/6585413001" target="_blank" rel="noreferrer" onClick={() => { trackConversion("whatsapp_click"); trackClick("whatsapp_nav"); }} className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all glow-green">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-foreground z-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 glass-dark pt-24 px-6 flex flex-col gap-6 lg:hidden"
          >
            {links.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-display font-bold text-foreground"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-8 pt-8 border-t border-border flex flex-col gap-4">
              <a href="tel:+6584130016" onClick={() => { trackConversion("call_click"); trackClick("phone_call_mobile"); }} className="flex items-center gap-3 text-xl font-bold text-foreground">
                <div className="bg-primary/20 p-3 rounded-full text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                +65 8413 0016
              </a>
              <a href="https://wa.me/6585413001" target="_blank" rel="noreferrer" onClick={() => { trackConversion("whatsapp_click"); trackClick("whatsapp_mobile"); }} className="flex items-center gap-3 text-xl font-bold text-foreground">
                <div className="bg-[#25D366]/20 p-3 rounded-full text-[#25D366]">
                  <MessageCircle className="w-6 h-6" />
                </div>
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// --- HERO ---
function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={BASE + "hero-bg.png"} alt="Washer repair professional" className="w-full h-full object-cover object-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.15)_0%,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold text-primary">Emergency Technicians Available Now</span>
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-display font-extrabold leading-tight mb-6">
            Fast, Expert Washer Repair. <br />
            <span className="gradient-text">Done Right The First Time.</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted mb-10 max-w-2xl leading-relaxed">
            Stop dealing with unreliable technicians. We show up fast, diagnose accurately, and carry the right parts. Servicing all major brands across Singapore.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <a href="https://wa.me/6585413001" target="_blank" rel="noreferrer" onClick={() => { trackConversion("whatsapp_click"); trackClick("whatsapp_hero"); }} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl text-lg font-bold flex items-center gap-2 transition-all glow-green">
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </a>
            <a href="tel:+6584130016" onClick={() => { trackConversion("call_click"); trackClick("phone_hero"); }} className="glass hover:bg-white/5 text-foreground px-8 py-4 rounded-xl text-lg font-bold flex items-center gap-2 transition-all">
              <Phone className="w-5 h-5 text-primary" />
              Call +65 8413 0016
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-16 flex flex-wrap items-center gap-6">
            <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
              <ShieldCheck className="text-primary w-6 h-6" />
              <div className="text-sm">
                <div className="font-bold text-foreground">30-Day Warranty</div>
                <div className="text-muted">On same issue</div>
              </div>
            </div>
            <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
              <Zap className="text-primary w-6 h-6" />
              <div className="text-sm">
                <div className="font-bold text-foreground">Same-Day Service</div>
                <div className="text-muted">All over Singapore</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// --- SERVICES ---
const problems = [
  { icon: AlertCircle, title: "Not Spinning / Slow Spin" },
  { icon: Droplets, title: "Water Not Draining or Leaking" },
  { icon: Zap, title: "Machine Not Starting" },
  { icon: Wrench, title: "Unusual Noise or Vibration" },
  { icon: ShieldCheck, title: "Door or Lid Won't Lock" },
  { icon: MessageCircle, title: "Error Codes on Display" },
  { icon: AlertCircle, title: "Overheating / Stops Mid-Cycle" },
  { icon: Droplets, title: "Clothes Still Wet After Wash" },
  { icon: Zap, title: "Foul Smell from Drum" },
  { icon: Wrench, title: "All Other Problems — We Fix Everything" },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Problems We Fix</h2>
          <p className="text-lg text-muted">Whatever the issue, our expert technicians have seen it and solved it. We diagnose quickly and get your machine running like new.</p>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {problems.map((problem, i) => (
            <motion.div 
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6, boxShadow: "0 0 30px rgba(16,185,129,0.2)" }}
              className="glass p-6 rounded-2xl flex flex-col items-start gap-4 transition-all duration-300 group"
            >
              <div className="bg-gradient-to-br from-primary/20 to-accent/10 p-4 rounded-xl text-primary group-hover:scale-110 transition-transform">
                <problem.icon className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold leading-tight">{problem.title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- BRANDS ---
const brands = [
  { name: "Samsung", from: "#1428A0", to: "#0072C6" },
  { name: "LG", from: "#A50034", to: "#D80032" },
  { name: "Panasonic", from: "#0055A5", to: "#0088D6" },
  { name: "Bosch", from: "#C3002F", to: "#F0003C" },
  { name: "Electrolux", from: "#011A32", to: "#00478F" },
  { name: "Whirlpool", from: "#FDB813", to: "#F2A900" },
  { name: "Mitsubishi", from: "#E50012", to: "#FF2B38" },
  { name: "Sharp", from: "#E60012", to: "#FF3344" },
  { name: "Toshiba", from: "#FF0000", to: "#E60000" },
  { name: "Hitachi", from: "#E4002B", to: "#C80024" },
  { name: "Haier", from: "#005AAB", to: "#003A6F" },
  { name: "Midea", from: "#0092D0", to: "#006FA3" },
  { name: "Fisher & Paykel", from: "#000000", to: "#333333" },
  { name: "Candy", from: "#00A1E0", to: "#0081B4" },
  { name: "Beko", from: "#005187", to: "#003D66" },
  { name: "All Other Brands", from: "#10B981", to: "#34D399" },
];

function Brands() {
  return (
    <section id="brands" className="py-24 bg-card/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Brands We Service</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto mb-16">From standard top-loaders to high-end front-loading smart washers, we have the genuine parts and expertise for every brand.</p>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto"
        >
          {brands.map((brand, i) => (
            <motion.div 
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
              className="px-6 py-3 rounded-full font-bold text-sm md:text-base text-white shadow-lg transition-all"
              style={{ background: `linear-gradient(135deg, ${brand.from}, ${brand.to})` }}
            >
              {brand.name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- WHY US ---
function WhyUs() {
  const stats = [
    { value: "7+", label: "Years Experience" },
    { value: "2000+", label: "Repairs Completed" },
    { value: "30", label: "Days Warranty" },
    { value: "100%", label: "Singapore Coverage" },
  ];

  return (
    <section id="why-us" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-display font-bold mb-6">
              Why Choose <span className="gradient-text">WasherTroubleshootSG?</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted mb-8">
              We are a modern repair service that prioritizes transparency, speed, and quality. No hidden fees, no guessing games — just professional repairs that last.
            </motion.p>
            
            <div className="flex flex-col gap-6">
              {[
                { title: "Transparent Pricing", desc: "You'll know exactly what you're paying for before we start." },
                { title: "Genuine Parts", desc: "We use high-quality replacement parts to ensure longevity." },
                { title: "Expert Technicians", desc: "Highly trained professionals who respect your home." }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="flex gap-4">
                  <div className="mt-1 bg-primary/20 p-2 rounded-lg text-primary h-fit">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-muted">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div 
                key={i} variants={fadeUp}
                className="glass p-8 rounded-2xl text-center flex flex-col items-center justify-center aspect-square"
              >
                <div className="text-4xl md:text-5xl font-display font-extrabold gradient-text-warm mb-2">{stat.value}</div>
                <div className="font-medium text-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- HOW IT WORKS ---
function HowItWorks() {
  const steps = [
    { num: "01", title: "Contact Us", desc: "Reach out via WhatsApp or call. Tell us the brand and the issue." },
    { num: "02", title: "Fast Diagnosis", desc: "We arrive promptly, inspect your machine, and provide a clear quote." },
    { num: "03", title: "Expert Repair", desc: "We fix the issue on the spot, test the machine, and clean up." },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">How It Works</h2>
          <p className="text-lg text-muted">A seamless, hassle-free repair experience.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-3xl overflow-hidden relative aspect-square lg:aspect-[4/3]"
          >
            <img src={BASE + "section-image.png"} alt="Washer components" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 glass-dark p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-3 rounded-full text-primary-foreground">
                  <Wrench className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Equipped For Success</h4>
                  <p className="text-sm text-muted">We carry 90% of common parts in our vans.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            {steps.map((step, i) => (
              <motion.div 
                key={i} 
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                className="glass p-6 rounded-2xl flex gap-6 items-start group"
              >
                <div className="text-3xl font-display font-extrabold text-primary/30 group-hover:text-primary transition-colors">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- TESTIMONIALS ---
function Testimonials() {
  const reviews = [
    { name: "David L.", area: "Sengkang", text: "Incredible service. My LG washer stopped spinning entirely. They came within 2 hours, diagnosed a broken belt, and replaced it on the spot. Highly professional." },
    { name: "Sarah Wong", area: "Tampines", text: "Finally, a repair company that doesn't feel sketchy. The technician was polite, explained exactly what was wrong with the drainage pump, and the price was fair." },
    { name: "Michael T.", area: "Jurong East", text: "My Samsung machine was leaking everywhere. WasherTroubleshootSG arrived the same day and fixed the seal. No mess left behind. Worth every penny." },
  ];

  return (
    <section className="py-24 bg-card/30 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">What Our Clients Say</h2>
          <div className="flex justify-center gap-1 mb-4 text-primary">
            {[1,2,3,4,5].map(i => <Star key={i} className="fill-current w-6 h-6" />)}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div 
              key={i} 
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp}
              className="glass p-8 rounded-2xl flex flex-col gap-6"
            >
              <p className="text-lg italic text-muted-foreground flex-grow">"{review.text}"</p>
              <div>
                <div className="font-bold text-foreground">{review.name}</div>
                <div className="text-sm text-primary">{review.area}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- GALLERY ---
function Gallery() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Professionals You Can <span className="gradient-text">Trust</span>
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto">Our certified technicians bring the right tools and genuine parts on every visit.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] group"
          >
            <img src={BASE + "technician.png"} alt="Certified technician repairing washing machine" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 glass-dark px-5 py-3 rounded-xl">
              <div className="text-sm font-semibold text-primary">On-Site Repair</div>
              <div className="font-display font-bold">Certified Technicians</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.15 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] group"
          >
            <img src={BASE + "drum.png"} alt="Washing machine drum close-up" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 glass-dark px-5 py-3 rounded-xl">
              <div className="text-sm font-semibold text-primary">Deep Inspection</div>
              <div className="font-display font-bold">Drum &amp; Internal Components</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- CONTACT ---
function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [issue, setIssue] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !issue) return;

    // Track conversion
    trackConversion("form_submit");
    trackClick("contact_form_whatsapp");

    // Show success modal
    setShowSuccess(true);

    // Open WhatsApp
    const text = `Hello WasherTroubleshootSG! I need washing machine repair.\n\nName: ${name}\nPhone: ${phone}\nIssue: ${issue}`;
    const url = `https://wa.me/6585413001?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");

    // Reset form after delay
    setTimeout(() => {
      setName("");
      setPhone("");
      setIssue("");
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            className="glass-dark p-8 md:p-12 rounded-3xl flex flex-col justify-between"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Get In Touch</h2>
              <p className="text-muted mb-8">We're ready to fix your washing machine today. Reach out for a fast quote.</p>
              
              <div className="flex flex-col gap-6">
                <a href="tel:+6584130016" onClick={() => { trackConversion("call_click"); trackClick("phone_contact"); }} className="flex items-center gap-4 hover:text-primary transition-colors group">
                  <div className="bg-primary/20 p-3 rounded-xl text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Call or WhatsApp</div>
                    <div className="font-bold text-lg">+65 8413 0016</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-xl text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Email</div>
                    <div className="font-bold">WasherTroubleshootsg@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-xl text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Service Area</div>
                    <div className="font-bold">All over Singapore</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-xl text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted">Operating Hours</div>
                    <div className="font-bold">Mon-Sun: 8am - 10pm</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            className="gradient-border"
          >
            <div className="bg-card h-full p-8 md:p-12 rounded-[15px]">
              <h3 className="text-2xl font-display font-bold mb-6">Request Service</h3>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2 text-muted-foreground">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-muted-foreground">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="9123 4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-muted-foreground">Describe the Issue</label>
                  <textarea 
                    required
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all min-h-[120px] resize-none"
                    placeholder="E.g. LG front load washer not spinning and making loud noise..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-black font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-2 transition-all mt-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass p-8 rounded-3xl max-w-sm w-full text-center relative"
            >
              <div className="mx-auto w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-2">Request Sent!</h3>
              <p className="text-muted mb-8">WhatsApp has been opened with your details. We will respond shortly!</p>
              <button 
                onClick={() => setShowSuccess(false)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-xl transition-all"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// --- FOOTER ---
function Footer() {
  return (
    <footer className="bg-[#04080B] py-12 border-t border-border">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div>
          <a href="#home" className="flex items-center gap-1 text-xl font-display font-bold justify-center md:justify-start mb-2">
            <Wrench className="text-primary w-5 h-5" />
            <span className="text-foreground">WasherTroubleshoot</span>
            <span className="gradient-text">SG</span>
          </a>
          <p className="text-sm text-muted">Professional washing machine repair in Singapore.</p>
        </div>
        <div className="text-sm text-muted">
          &copy; {new Date().getFullYear()} WasherTroubleshootSG. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// --- FLOATING WHATSAPP ---
function FloatingWhatsApp() {
  return (
    <a 
      href="https://wa.me/6585413001" 
      target="_blank" 
      rel="noreferrer"
      onClick={() => { trackConversion("whatsapp_click"); trackClick("whatsapp_float"); }}
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <motion.div
        animate={{ scale: [1, 1.5], opacity: [1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
        className="absolute inset-0 bg-[#25D366] rounded-full z-[-1]"
      />
      <MessageCircle className="w-8 h-8" />
    </a>
  );
}

// --- MAIN APP ---
export default function App() {
  return (
    <div className="dark bg-background text-foreground min-h-screen font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Brands />
        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
