/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MapPin, Star, ChevronRight, 
  ArrowRight, Instagram, Facebook, Mail, CheckCircle2,
  Gem, Palette, Hammer, Settings, Recycle, Wrench,
  ExternalLink
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center font-serif text-xl font-bold text-gold group-hover:bg-gold group-hover:text-black transition-all">
            C
          </div>
          <span className="text-2xl font-serif tracking-widest uppercase hidden sm:block">Carte Blanche</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[10px] uppercase tracking-[0.25em] font-bold text-gray-400 hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-6 py-2 border border-gold/50 text-gold text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all duration-300"
          >
            Inquire
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-100" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-50 flex flex-col p-10"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} className="text-gold" />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-serif text-gray-500 hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-auto pt-10 border-t border-white/10 flex flex-col gap-6">
              <a href="tel:+919886224333" className="flex items-center gap-4 text-gray-400">
                <Phone size={20} className="text-gold" />
                <span>+91 98862 24333</span>
              </a>
              <div className="flex gap-6">
                <Instagram size={24} className="text-gray-500 hover:text-gold cursor-pointer" />
                <Facebook size={24} className="text-gray-500 hover:text-gold cursor-pointer" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover grayscale opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6 block">
            Crafting Elegance in Bengaluru
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-[1.1] font-light">
            CARTE <span className="italic font-serif gold-gradient">BLANCHE</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg font-light leading-relaxed">
            We help you make your dream come true to reality. Luxury custom design, 
            exclusive art pieces, and architectural masterpieces.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="#portfolio" 
              className="px-10 py-4 bg-gold text-black font-semibold uppercase tracking-widest text-[10px] hover:bg-white transition-all duration-300 w-full sm:w-auto"
            >
              View Collection
            </a>
            <a 
              href="#contact" 
              className="px-10 py-4 border border-white/20 text-white font-semibold uppercase tracking-widest text-[10px] hover:border-gold hover:text-gold transition-all duration-300 w-full sm:w-auto backdrop-blur-sm"
            >
              Inquire Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Down arrow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold/50 to-transparent" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/5 relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1000" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover filter brightness-75"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-gold/10 -z-0 translate-x-4 translate-y-4" />
            
            <div className="absolute top-10 right-10 bg-black/80 backdrop-blur-md p-8 border border-white/10 z-20 hidden lg:block">
              <div className="flex gap-2 mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-gold text-gold" />)}
              </div>
              <p className="text-2xl font-serif text-white mb-2 italic">5.08 Rating</p>
              <p className="text-[10px] text-gray-400 tracking-widest uppercase">Elite Google Status</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6 block">Our Story</span>
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight font-light">
              THE <span className="italic">ART</span> OF<br />EXCELLENCE
            </h2>
            <div className="space-y-6 text-gray-400 font-light leading-relaxed">
              <p>
                It’s all in the design. A good design is a complete thought, a process, a path that helps in creating the best in form and function. A great creative idea should go from a thought to execution seamlessly to deliver excellence.
              </p>
              <p>
                We are a team of young and talented minds committed to making India not just a place with great resources but to help harness this talent to create the next generation of global brands that will emerge from India.
              </p>
              <p className="border-l-2 border-gold/30 pl-6 italic font-serif text-white text-xl">
                "Carte Blanche is a brand that is here to create an environment of excellence for people to indulge in the best."
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-10 border-t border-white/10 pt-10">
              <div>
                <h4 className="text-white text-4xl mb-2 font-serif">8+</h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Global Reviews</p>
              </div>
              <div>
                <h4 className="text-white text-4xl mb-2 font-serif">100%</h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Bespoke Design</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { 
      title: 'Interior Designer', 
      desc: 'Complete living space transformations with high-end luxury finishes.', 
      icon: Palette,
      img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'
    },
    { 
      title: 'Wall Jewelry Store', 
      desc: 'Exclusive architectural metal inlays and artistic decorative panels.', 
      icon: Gem,
      img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800'
    },
    { 
      title: 'Sculpture House', 
      desc: 'Bespoke metal sculptures, from automotive models to abstract art.', 
      icon: Hammer,
      img: 'https://images.unsplash.com/photo-1569429593410-b498b3fb3387?auto=format&fit=crop&q=80&w=800'
    },
    { 
      title: 'Luxury Metal Work', 
      desc: 'Master craftsmanship in gold, copper, and specialized alloy works.', 
      icon: Settings,
      img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800'
    },
    { 
      title: 'Sustainability Index', 
      desc: 'Eco-conscious design focusing on metal can recycling into art.', 
      icon: Recycle,
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800'
    },
    { 
      title: 'Restoration Services', 
      desc: 'Expert repair of luxury furniture and artistic design elements.', 
      icon: Wrench,
      img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800'
    },
  ];

  return (
    <section id="services" className="py-32 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 text-white">
          <div className="max-w-2xl">
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6 block">Our Capabilities</span>
            <h2 className="text-5xl md:text-7xl mb-0 leading-tight font-light whitespace-nowrap">
              BESPOKE <span className="italic">DESIGN</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm font-light leading-relaxed">
            From concept to reality, we deliver excellence through a meticulous design process.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="luxury-card group"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute top-6 right-6 w-12 h-12 bg-gold/10 backdrop-blur-md flex items-center justify-center rounded-full border border-gold/20">
                  <item.icon size={20} className="text-gold" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl text-white mb-4 group-hover:text-gold transition-colors">{item.title}</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed mb-8">
                  {item.desc}
                </p>
                <button className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-gold opacity-60 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const items = [
    { title: 'Gold Supercar Sculpture', category: 'Automotive Art', img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800' },
    { title: 'Kintsugi Stone Inlay', category: 'Zen Sculptures', img: 'https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&q=80&w=800' },
    { title: 'Molten Metal Crucible', category: 'Live Casting', img: 'https://images.unsplash.com/photo-1543083115-638c32cd3d58?auto=format&fit=crop&q=80&w=800' },
    { title: 'Red Metallic Concept', category: 'Custom Designs', img: 'https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&q=80&w=800' },
    { title: 'Brake Disc Wall Art', category: 'Wall Jewelry', img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800' },
    { title: 'Obsidian & Gold Table', category: 'Interior Decor', img: 'https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section id="portfolio" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 text-white">
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6 block">Masterpieces</span>
          <h2 className="text-5xl md:text-7xl font-light">LIMITED <span className="italic">COLLECTION</span></h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden break-inside-avoid shadow-2xl"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/80 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-white">
                <span className="text-gold text-[10px] uppercase tracking-widest mb-2">{item.category}</span>
                <h3 className="text-2xl mb-6 font-serif underline decoration-gold/30 underline-offset-8">{item.title}</h3>
                <div className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center">
                  <ChevronRight size={16} className="text-gold" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-[#050505] text-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6 block">Connect With Us</span>
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight font-light">START YOUR <br /><span className="italic">JOURNEY</span></h2>
            
            <div className="space-y-10 mt-16">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-surface flex items-center justify-center shrink-0 border border-white/5">
                  <MapPin size={24} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-serif mb-2">Our Studio</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    Shantingar, 388, 1st Cross Rd, Bangiyappa Garden, <br />
                    Bheemanna Garden, Shanti Nagar, Bengaluru, <br />
                    Karnataka 560027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-surface flex items-center justify-center shrink-0 border border-white/5">
                  <Phone size={24} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-white text-lg font-serif mb-2">Call Inquiries</h4>
                  <p className="text-gray-400 font-light leading-relaxed mb-4">Monday – Saturday: 10:00 AM – 7:00 PM</p>
                  <a href="tel:+919886224333" className="text-2xl text-gold hover:underline underline-offset-8 transition-all">+91 98862 24333</a>
                </div>
              </div>

              <div className="pt-10 border-t border-white/10">
                <h4 className="text-white text-[10px] uppercase tracking-widest mb-6 block font-bold">Follow the Design</h4>
                <div className="flex gap-6">
                  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:bg-gold hover:text-black transition-all">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:bg-gold hover:text-black transition-all">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:bg-gold hover:text-black transition-all">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-surface p-10 md:p-16 border border-white/5 relative"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <CheckCircle2 className="text-gold" size={64} />
            </div>
            
            <h3 className="text-3xl font-serif mb-10">Inquiry Form</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Full Name</label>
                  <input type="text" className="w-full bg-black/40 border-b border-white/10 py-3 px-4 focus:border-gold outline-none transition-all placeholder:text-gray-700 text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email Address</label>
                  <input type="email" className="w-full bg-black/40 border-b border-white/10 py-3 px-4 focus:border-gold outline-none transition-all placeholder:text-gray-700 text-sm" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Inquiry Type</label>
                <select className="w-full bg-black/40 border-b border-white/10 py-3 px-4 focus:border-gold outline-none transition-all appearance-none cursor-pointer text-sm">
                  <option>Interior Design Consultation</option>
                  <option>Custom Sculpture Inquiry</option>
                  <option>Wall Jewelry Bespoke Order</option>
                  <option>Repair & Restoration</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Message</label>
                <textarea rows={4} className="w-full bg-black/40 border-b border-white/10 py-3 px-4 focus:border-gold outline-none transition-all placeholder:text-gray-700 text-sm" placeholder="Tell us about your dream project..." />
              </div>

              <button className="w-full py-5 bg-gold text-black uppercase tracking-[0.3em] font-bold text-[10px] hover:bg-white transition-all duration-300">
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 bg-black border-t border-white/5 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-20 text-center md:text-left">
          <div>
            <a href="#home" className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <div className="w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center font-serif text-2xl font-bold text-gold">
                C
              </div>
              <span className="text-3xl font-serif tracking-[0.2em] uppercase">Carte Blanche</span>
            </a>
            <p className="text-gray-500 max-w-sm font-light text-sm italic">
              "We help you make your dream come true to reality."
            </p>
          </div>
          
          <div className="flex gap-12 text-center md:text-left">
            <div className="flex flex-col gap-3">
              <span className="text-gold text-[10px] uppercase tracking-widest font-bold mb-2">Explore</span>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">About</a>
              <a href="#services" className="text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">Services</a>
              <a href="#portfolio" className="text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">Portfolio</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-gold text-[10px] uppercase tracking-widest font-bold mb-2">Legal</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs uppercase tracking-widest">Cookie Settings</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10 gap-6 text-[10px] text-gray-600 uppercase tracking-widest font-medium">
          <p>© 2026 Carte Blanche Studio. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span>Built for Excellence in Bengaluru</span>
            <ArrowRight size={10} className="text-gold" />
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-black text-white selection:bg-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating WhatsApp Action */}
      <a 
        href="https://wa.me/919886224333" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center gap-2 group hover:scale-110 transition-transform"
      >
        <div className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold text-[10px] uppercase tracking-widest whitespace-nowrap px-0 group-hover:px-2">
          Chat with Us
        </div>
        <ExternalLink size={20} />
      </a>
    </div>
  );
}
