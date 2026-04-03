import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, 
  Waves, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  Clock,
  Star,
  Wrench,
  Zap,
  ThermometerSun,
  Filter,
  PaintBucket,
  Leaf,
  ChevronDown,
  Quote,
  ArrowRight,
  BadgeCheck,
  Lightbulb,
  GlassWater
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

  return (
    <nav className={`fixed top-4 left-4 right-4 z-50 rounded-2xl transition-all duration-500 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-lg py-4 shadow-lg shadow-slate-950/50' : 'bg-slate-950/60 backdrop-blur-md py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
            <Waves className="text-slate-950 size-6" />
          </div>
          <span className="text-2xl font-light tracking-tighter text-white">
            COCONUT<span className="font-bold text-cyan-400">POOL</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Portfolio', 'Reviews', 'Process', 'FAQ'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors uppercase tracking-widest"
            >
              {item}
            </a>
          ))}
          <a href="#contact" className="px-6 py-2 bg-cyan-500 text-slate-950 rounded-full text-sm font-bold hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
            FREE ESTIMATE
          </a>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-slate-900 border-b border-white/10 p-6 flex flex-col gap-4 md:hidden rounded-b-2xl"
          >
            {['Services', 'Portfolio', 'Reviews', 'Process', 'FAQ', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-lg font-medium text-slate-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── HERO ───────────────────────────────────────────────

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop" 
          alt="Crystal clear pool maintained by Coconut Pool Care in Fresno"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 azure-gradient" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Social proof badge */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-slate-300 font-medium">5.0 Stars — 193+ Google Reviews</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white leading-none mb-6">
            Is Your Pool <br />
            <span className="text-cyan-400 italic">Green Again?</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-md mb-8 font-light leading-relaxed">
            We'll have it sparkling in 24 hours. Madera, Fresno & Clovis's top-rated pool care — from weekly cleaning to full equipment repair.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="px-8 py-4 bg-cyan-500 text-slate-950 rounded-full font-bold flex items-center gap-2 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
              GET FREE ESTIMATE <ChevronRight size={20} />
            </a>
            <a href="tel:5595458080" className="px-8 py-4 glass text-white rounded-full font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
              <Phone size={20} /> (559) 545-8080
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-10 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-cyan-400" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-cyan-400" />
              <span>Same-Day Service</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-cyan-400" />
              <span>Satisfaction Guaranteed</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:block"
        >
          <div className="glass p-8 rounded-3xl max-w-sm ml-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center">
                <Clock className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-white font-bold">Call For Service</h3>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Mon–Sun 7am – 6pm</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Don't wait days for a callback. Text or call us and get a quote within minutes — not hours.
            </p>
            <a href="sms:5595458080?body=Hi Coconut Pool Care, I'd like a pool quote for my address:" className="w-full py-4 bg-white text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-cyan-50 transition-all">
              <MessageSquare size={20} /> TEXT US NOW
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: 3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};

// ─── WHY US ────────────────────────────────────────────────

const WhyUs = () => {
  const pillars = [
    {
      number: "193+",
      label: "5-Star Reviews",
      description: "The highest-rated independent pool service in the Central Valley. Our customers speak for themselves."
    },
    {
      number: "500+",
      label: "Pools Maintained",
      description: "From backyard oases in Madera to commercial complexes in Fresno and Clovis."
    },
    {
      number: "100%",
      label: "Satisfaction Guarantee",
      description: "Not happy? We come back and make it right — no questions asked. That's our promise."
    },
    {
      number: "5.0",
      label: "Star Rating",
      description: "Perfect 5-star Google rating backed by 193+ verified reviews from real homeowners."
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-900/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">Why the Valley Chooses Us</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">
            Results You Can <span className="italic text-cyan-400">See.</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-cyan-400 mb-2">{p.number}</div>
              <div className="text-white font-bold text-sm uppercase tracking-widest mb-3">{p.label}</div>
              <p className="text-slate-400 text-sm font-light leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICES ────────────────────────────────────────────

const ServiceCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="glass p-8 rounded-[2rem] group hover:bg-white/5 transition-all duration-500"
  >
    <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-all duration-300">
      <Icon className="text-cyan-400 size-7" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-light text-sm">{description}</p>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: Droplets,
      title: "Weekly Pool Service",
      description: "Meticulous skimming, vacuuming, and chemical balancing every week. Your pool is always ready for a swim."
    },
    {
      icon: Wrench,
      title: "Equipment Repair",
      description: "Pumps, filters, heaters, and automation — we diagnose and fix it all so every splash is satisfying."
    },
    {
      icon: Leaf,
      title: "Green to Clean",
      description: "Algae invasion? We turn even the most neglected pools from murky green to crystal clear in 24-48 hours."
    },
    {
      icon: GlassWater,
      title: "Drain Service",
      description: "Need a complete water change? Our team safely and efficiently replaces your pool water for a fresh start."
    },
    {
      icon: Lightbulb,
      title: "Pool Lighting",
      description: "Illuminate your night swims with ambient and safety lighting that transforms your pool into a luminous oasis."
    },
    {
      icon: PaintBucket,
      title: "Pool Painting",
      description: "Revitalize your pool's appeal with a fresh coat — select from a spectrum of colors for a finish that protects and personalizes."
    }
  ];

  return (
    <section id="services" className="py-32 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">
              Everything Your Pool <span className="italic text-cyan-400">Needs.</span>
            </h3>
          </div>
          <p className="text-slate-400 max-w-sm font-light">
            Central Valley heat and long swim seasons demand the right care. We handle it all — so you just enjoy the water.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={i} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── PORTFOLIO ─────────────────────────────────────────

const Portfolio = () => {
  const projects = [
    {
      image: "https://images.unsplash.com/photo-1562184552-997c461abbe6?q=80&w=2070&auto=format&fit=crop",
      label: "Green to Clean",
      location: "Madera, CA"
    },
    {
      image: "https://images.unsplash.com/photo-1534430480872-3498386e7a56?q=80&w=2070&auto=format&fit=crop",
      label: "Weekly Maintenance",
      location: "Fresno, CA"
    },
    {
      image: "https://images.unsplash.com/photo-1560067174-c5a3a8f37060?q=80&w=1974&auto=format&fit=crop",
      label: "Equipment Overhaul",
      location: "Clovis, CA"
    },
    {
      image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=2070&auto=format&fit=crop",
      label: "Pool Lighting Install",
      location: "Fresno, CA"
    }
  ];

  return (
    <section id="portfolio" className="py-32 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">Our Work</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">Dive Into Our Work.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] group"
            >
              <img 
                src={proj.image} 
                alt={`${proj.label} — ${proj.location}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                <div>
                  <p className="text-cyan-400 font-bold text-sm uppercase tracking-widest mb-2">{proj.label}</p>
                  <h4 className="text-2xl text-white font-light">{proj.location}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ───────────────────────────────────────

const Testimonials = () => {
  const reviews = [
    {
      name: "Maria G.",
      location: "Fresno",
      text: "Coconut Pool Care is hands down the best pool service we've ever used. Our pool has never looked better — crystal clear every single week. Highly recommend!",
      rating: 5
    },
    {
      name: "James W.",
      location: "Clovis",
      text: "Called them about my green pool on a Monday — it was crystal clear by Tuesday afternoon. These guys are fast, professional, and fairly priced.",
      rating: 5
    },
    {
      name: "Angela T.",
      location: "Madera",
      text: "We've tried 3 other pool companies in the Valley. Coconut Pool Care is the only one that actually shows up on time, every single week. The difference is night and day.",
      rating: 5
    },
    {
      name: "Robert S.",
      location: "Fresno",
      text: "They diagnosed a pump issue that two other companies missed. Saved me thousands in potential damage. The team at Coconut Pool Care really knows their stuff!",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-32 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">What Our Clients Say</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">
            Don't Take Our Word <span className="italic text-cyan-400">For It.</span>
          </h3>
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-slate-300 font-medium">5.0 out of 5 — Based on 193+ Google Reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-8 rounded-[2rem]"
            >
              <Quote size={32} className="text-cyan-400/30 mb-4" />
              <p className="text-slate-200 font-light leading-relaxed mb-6 italic">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 font-bold text-sm">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{review.name}</div>
                    <div className="text-slate-400 text-xs">{review.location}, CA</div>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <div className="text-center mt-12">
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Coconut%20Pool%20Care&query_place_id=ChIJuZfRbO440QARy_gSJQO4hiE" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
          >
            Read all 193+ reviews on Google <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── PROCESS ────────────────────────────────────────────

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Free Inspection",
      description: "We visit your property, assess your pool's condition, equipment, and water chemistry — completely free."
    },
    {
      number: "02",
      title: "Custom Plan",
      description: "Based on your pool's size, surface type, and usage, we build a maintenance plan tailored to Central Valley's climate."
    },
    {
      number: "03",
      title: "Expert Execution",
      description: "Our trained technicians arrive on schedule, every week. Skimming, vacuuming, brushing, chemical balancing — done right."
    },
    {
      number: "04",
      title: "Ongoing Protection",
      description: "We proactively monitor equipment health and water chemistry trends so problems get caught before they become expensive."
    }
  ];

  return (
    <section id="process" className="py-32 px-6 bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">How It Works</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">
            Get Your Pool Back in <span className="italic text-cyan-400">Perfect Shape.</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <div className="text-7xl font-bold text-cyan-500/10 mb-4">{step.number}</div>
              <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
              <p className="text-slate-400 font-light text-sm leading-relaxed">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 right-0 translate-x-1/2 w-8 text-white/10">
                  <ChevronRight size={32} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="px-8 py-4 bg-cyan-500 text-slate-950 rounded-full font-bold inline-flex items-center gap-2 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
            SCHEDULE FREE INSPECTION <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

// ─── FAQ ────────────────────────────────────────────────

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left"
        aria-expanded={isOpen}
      >
        <span className="text-lg text-white font-medium pr-4">{question}</span>
        <ChevronDown size={20} className={`text-cyan-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 font-light leading-relaxed pb-6">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "How much does weekly pool service cost?",
      answer: "Weekly pool maintenance typically starts at $120–$180/month depending on pool size, surface type, and whether you need chemical-only or full-service. We provide a free on-site estimate so the price is tailored to your exact pool."
    },
    {
      question: "How quickly can you clean a green pool?",
      answer: "In most cases, we can turn a green pool crystal clear in 24–48 hours. Severe algae blooms may take up to 72 hours. We use a multi-stage shock and filtration process specific to Central Valley water chemistry."
    },
    {
      question: "Do I need to be home during service?",
      answer: "Nope. Most of our clients give us gate access. We service your pool on a set day each week and send you a completion update so you always know the status."
    },
    {
      question: "What areas do you serve?",
      answer: "We proudly serve Madera, Fresno, and Clovis — including all surrounding Central Valley communities. If you're in our service area, we'll be happy to come out for a free estimate."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Yes. Coconut Pool Care is fully licensed, bonded, and insured in the state of California. We carry both general liability and workers' compensation coverage for your peace of mind."
    },
    {
      question: "What happens if I'm not satisfied with the service?",
      answer: "We have a 100% satisfaction guarantee. If something doesn't meet your standards, we'll come back and make it right — same day if possible. No arguments, no extra charge."
    }
  ];

  return (
    <section id="faq" className="py-32 px-6 bg-slate-950">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">Common Questions</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">
            Frequently <span className="italic text-cyan-400">Asked.</span>
          </h3>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── AI EXPERT ──────────────────────────────────────────
import { generatePoolAdvice } from './services/geminiService';

const AIExpert = () => {
  const [query, setQuery] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const result = await generatePoolAdvice(query);
      setAdvice(result);
    } catch (error) {
      setAdvice("Our experts are currently balancing water elsewhere. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 px-6 bg-slate-900/30">
      <div className="max-w-4xl mx-auto">
        <div className="glass p-12 rounded-[3rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles size={120} className="text-cyan-400" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">AI Concierge</h2>
            <h3 className="text-4xl font-light text-white tracking-tighter mb-3">Got a Pool Question?</h3>
            <p className="text-slate-400 font-light mb-8">Ask our AI expert about algae, pH balance, equipment issues, or anything pool-related.</p>
            
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <input 
                type="text" 
                aria-label="Ask our pool expert a question"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                placeholder="e.g., My pool water is cloudy after shocking..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
              <button 
                onClick={handleAsk}
                disabled={loading}
                className="px-8 py-4 bg-white text-slate-950 rounded-2xl font-bold hover:bg-cyan-50 transition-all disabled:opacity-50"
              >
                {loading ? 'ANALYZING...' : 'ASK EXPERT'}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {advice && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-6 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-slate-200 font-light leading-relaxed"
                >
                  <p className="italic">"{advice}"</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── SERVICE AREA ───────────────────────────────────────

const ServiceArea = () => {
  const areas = [
    "Madera", "Fresno", "Clovis", "Woodward Park", "Fig Garden", 
    "Old Fig Garden", "Tower District", "Sunnyside", "Roosevelt", 
    "McLane", "North Fresno", "Central Fresno"
  ];

  return (
    <section className="py-20 px-6 bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-6">Proudly Serving</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {areas.map((area, i) => (
            <span key={i} className="px-4 py-2 glass rounded-full text-sm text-slate-300 font-light">
              <MapPin size={12} className="inline mr-1 text-cyan-400" />{area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CONTACT FORM ─────────────────────────────────────────
const WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Pool Quote Request from ${formData.name}`,
          from_name: formData.name,
          ...formData,
        }),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', service: '', message: '' });
      } else { setStatus('error'); }
    } catch { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyan-500/5" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-[0.3em] mb-4">Get Your Free Estimate</h2>
          <h3 className="text-4xl md:text-6xl font-light text-white tracking-tighter">
            Your pool deserves <span className="text-cyan-400 italic">better.</span>
          </h3>
          <p className="text-xl text-slate-400 mt-6 font-light max-w-2xl mx-auto">
            Stop settling for unreliable service. Fill out the form below and we'll get back to you within hours — not days.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact Form — 3 columns */}
          <div className="md:col-span-3 glass p-10 rounded-[2rem]">
            {status === 'success' ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
                <CheckCircle2 size={64} className="text-cyan-400 mx-auto mb-6" />
                <h4 className="text-2xl text-white font-bold mb-3">Quote Request Received!</h4>
                <p className="text-slate-400 font-light">We'll get back to you within a few hours. Check your phone — we respond fast.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="text-xs text-slate-400 uppercase tracking-widest mb-2 block">Full Name *</label>
                    <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="John Smith" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-xs text-slate-400 uppercase tracking-widest mb-2 block">Phone Number *</label>
                    <input id="phone" type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="(559) 555-0000" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="text-xs text-slate-400 uppercase tracking-widest mb-2 block">Email</label>
                    <input id="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="john@email.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="service" className="text-xs text-slate-400 uppercase tracking-widest mb-2 block">Service Needed</label>
                    <select id="service" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors appearance-none">
                      <option value="" className="bg-slate-900">Select a service...</option>
                      <option value="Weekly Pool Service" className="bg-slate-900">Weekly Pool Service</option>
                      <option value="Green to Clean" className="bg-slate-900">Green to Clean</option>
                      <option value="Equipment Repair" className="bg-slate-900">Equipment Repair</option>
                      <option value="Drain Service" className="bg-slate-900">Drain Service</option>
                      <option value="Pool Lighting" className="bg-slate-900">Pool Lighting</option>
                      <option value="Pool Painting" className="bg-slate-900">Pool Painting</option>
                      <option value="Other" className="bg-slate-900">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-xs text-slate-400 uppercase tracking-widest mb-2 block">Message</label>
                  <textarea id="message" rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="Tell us about your pool and what you need help with..." className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-none" />
                </div>
                <button type="submit" disabled={status === 'sending'} className="w-full py-4 bg-cyan-500 text-slate-950 rounded-xl font-bold text-lg hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                  {status === 'sending' ? 'SENDING...' : <><ChevronRight size={20} /> GET FREE ESTIMATE</>}
                </button>
                {status === 'error' && <p className="text-red-400 text-sm text-center">Something went wrong. Please call us directly at (559) 545-8080.</p>}
                <p className="text-slate-500 text-xs text-center font-light">We'll respond within a few hours • No spam, ever</p>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar — 2 columns */}
          <div className="md:col-span-2 space-y-6">
            <a href="tel:5595458080" className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-all block">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="text-cyan-400" size={22} />
              </div>
              <div>
                <div className="text-white font-bold">Call Us</div>
                <div className="text-cyan-400 font-medium">(559) 545-8080</div>
              </div>
            </a>

            <a href="sms:5595458080?body=Hi Coconut Pool Care, I'd like a pool quote." className="glass p-6 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-all block">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <MessageSquare className="text-cyan-400" size={22} />
              </div>
              <div>
                <div className="text-white font-bold">Text Us</div>
                <div className="text-cyan-400 font-medium">(559) 545-8080</div>
              </div>
            </a>

            <div className="glass p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="text-cyan-400" size={22} />
              </div>
              <div>
                <div className="text-white font-bold">Hours</div>
                <div className="text-slate-400 font-light">Mon–Sun: 7am – 6pm</div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="text-cyan-400" size={22} />
              </div>
              <div>
                <div className="text-white font-bold">Service Area</div>
                <div className="text-slate-400 font-light">Madera, Fresno & Clovis, CA</div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-slate-300 text-sm font-light italic">"Coconut Pool Care is hands down the best pool service we've ever used. Crystal clear every single week!"</p>
              <p className="text-slate-500 text-xs mt-2">— Maria G., Fresno</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── FOOTER ─────────────────────────────────────────────

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
                <Waves className="text-slate-950 size-6" />
              </div>
              <span className="text-2xl font-light tracking-tighter text-white">
                COCONUT<span className="font-bold text-cyan-400">POOL</span>
              </span>
            </div>
            <h4 className="text-3xl font-light text-white tracking-tighter mb-8 leading-tight">
              The Valley's Most Trusted <br />
              <span className="text-cyan-400 italic">Pool Care Service.</span>
            </h4>
            <div className="flex gap-4">
              <a href="https://instagram.com/coconut_pool_care" target="_blank" rel="noopener noreferrer" aria-label="Coconut Pool Care Instagram" className="w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-cyan-500 hover:text-slate-950 transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com/coconutpoolcare" target="_blank" rel="noopener noreferrer" aria-label="Coconut Pool Care Facebook" className="w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-cyan-500 hover:text-slate-950 transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Contact</h5>
            <ul className="space-y-4 text-slate-400 font-light">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-cyan-400 flex-shrink-0" /> 
                <a href="tel:5595458080" className="hover:text-cyan-400 transition-colors">(559) 545-8080</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={16} className="text-cyan-400 flex-shrink-0" /> 
                <a href="sms:5595458080" className="hover:text-cyan-400 transition-colors">Text: (559) 545-8080</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-cyan-400 flex-shrink-0" /> Madera, Fresno & Clovis, CA
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-cyan-400 flex-shrink-0" /> Mon–Sun: 7am – 6pm
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Quick Links</h5>
            <ul className="space-y-4 text-slate-400 font-light">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-cyan-400 transition-colors">Our Work</a></li>
              <li><a href="#reviews" className="hover:text-cyan-400 transition-colors">Reviews</a></li>
              <li><a href="#faq" className="hover:text-cyan-400 transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Get a Quote</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-light">
          <p>© 2026 Coconut Pool Care Service. All rights reserved.</p>
          <p>Licensed & Insured — Serving Madera, Fresno & Clovis, CA</p>
        </div>
      </div>
    </footer>
  );
};

// ─── FLOATING CTA ───────────────────────────────────────

const SMSSticky = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-8 right-8 z-50"
    >
      <a 
        href="tel:5595458080"
        className="w-16 h-16 bg-cyan-500 text-slate-950 rounded-full shadow-2xl shadow-cyan-500/20 flex items-center justify-center hover:bg-cyan-400 transition-all active:scale-95"
        aria-label="Call Coconut Pool Care"
      >
        <Phone size={28} />
      </a>
    </motion.div>
  );
};

// ─── MAIN APP ───────────────────────────────────────────

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Services />
        <Portfolio />
        <Testimonials />
        <Process />
        <AIExpert />
        <FAQ />
        <ServiceArea />
        <ContactForm />
      </main>
      <Footer />
      <SMSSticky />
    </div>
  );
}
