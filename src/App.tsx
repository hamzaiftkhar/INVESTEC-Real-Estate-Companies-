import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, MapPin, Building, Search, Phone, MessageSquare, Briefcase, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { properties } from './data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const FormatNumber = ({ value }: { value: number | null | undefined }) => {
  if (value === null || value === undefined) return null;
  return new Intl.NumberFormat('en-US').format(value);
};

export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Filters for the lease section
  const [searchTerm, setSearchTerm] = useState('');
  const [maxSqft, setMaxSqft] = useState<number>(400000);
  
  const filteredLease = properties.filter(p => {
    if (!p.isLease) return false;
    if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase()) && !p.city.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (p.sqft !== null && p.sqft > maxSqft) return false;
    return true;
  });

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-text">
      {/* NAVBAR */}
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
          navScrolled ? "bg-surface/90 backdrop-blur-md shadow-sm text-navy" : "bg-transparent text-white"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-heading text-2xl font-bold tracking-wider">
              INVESTEC
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase opacity-80">
              Real Estate Companies
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 font-sans text-sm font-medium">
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#lease" className="hover:text-gold transition-colors">For Lease</a>
            <a href="#portfolio" className="hover:text-gold transition-colors">Portfolio</a>
            <a href="#about" className="hover:text-gold transition-colors">Corporate</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
            
            <button 
              onClick={() => setChatOpen(true)}
              className="bg-gold text-white px-5 py-2 rounded flex items-center gap-2 hover:bg-gold/90 transition-colors shadow-md"
            >
              <MessageSquare size={16} />
              <span>Talk to Our AI Agent</span>
            </button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-6 flex flex-col gap-6 font-heading text-2xl text-navy md:hidden"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#lease" onClick={() => setMobileMenuOpen(false)}>For Lease</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>Corporate</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden hero-gradient">
        <div className="absolute inset-0 bg-black/20" /> {/* Dimmer */}
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white mt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl mb-6 text-balance leading-tight"
          >
            Trusted. Experienced. Innovative.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl font-light text-white/90 mb-8 tracking-wide uppercase font-mono"
          >
            Real Estate Intelligence Starts Here.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto font-sans text-white/80 leading-relaxed mb-12"
          >
            Founded over 40 years ago in Santa Barbara, Investec has developed a wealth of experience in Southern California coastal investment real estate.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#portfolio" className="bg-gold text-white px-8 py-3 rounded text-sm font-medium tracking-wide hover:bg-gold/90 transition flex items-center gap-2">
              Explore Properties <ArrowRight size={16} />
            </a>
            <a href="#services" className="border border-white/30 text-white px-8 py-3 rounded text-sm font-medium tracking-wide hover:bg-white/10 transition">
              Our Services
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-0 left-0 w-full border-t border-white/10 backdrop-blur-sm bg-navy/40">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap justify-between gap-6 text-white font-sans text-sm">
            <div className="flex flex-col"><span className="text-gold font-bold text-2xl font-heading">40+</span><span className="text-white/70 uppercase text-xs tracking-wider">Years Experience</span></div>
            <div className="flex flex-col"><span className="text-gold font-bold text-2xl font-heading">38</span><span className="text-white/70 uppercase text-xs tracking-wider">Properties</span></div>
            <div className="flex flex-col"><span className="text-gold font-bold text-2xl font-heading">3</span><span className="text-white/70 uppercase text-xs tracking-wider">Core Services</span></div>
            <div className="flex flex-col"><span className="text-gold font-bold text-2xl font-heading">HQ</span><span className="text-white/70 uppercase text-xs tracking-wider">Santa Barbara</span></div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <h2 className="font-mono text-gold text-sm tracking-[0.2em] mb-4 uppercase">Our Expertise</h2>
            <h3 className="font-heading text-4xl md:text-5xl text-navy">Comprehensive Real Estate Solutions</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Investment",
              tagline: "Proven. Effective. Adaptive.",
              icon: <Briefcase className="text-gold mb-6" size={32} />,
              bg: 'bg-white',
              points: [
                "Property acquisition and purchase agreement negotiation",
                "Cash flow projections",
                "Financial structuring, modeling and return analysis",
                "Market evaluation",
                "Coordination of the due diligence process",
                "Arrangement of debt and equity financing",
                "Client communication and institutional investor reporting"
              ]
            },
            {
              title: "Management",
              tagline: "Flexible. Thoughtful. Conscientious.",
              icon: <Building className="text-gold mb-6" size={32} />,
              bg: 'bg-navy text-white',
              points: [
                "Creation of detailed budgets & projections",
                "Supervision of capital improvement programs",
                "Hiring, training and supervision of on-site staff",
                "Investor reporting & Acquisition due diligence",
                "Comprehensive lease administration",
                "Risk management analysis and implementation"
              ],
              footer: "IREM accredited | Certified Property Manager on staff | ICSC membership"
            },
            {
              title: "Development",
              tagline: "Strategic. Researched. Adaptive.",
              icon: <MapPin className="text-gold mb-6" size={32} />,
              bg: 'bg-white',
              points: [
                "Development feasibility analysis",
                "Site acquisition and purchase",
                "Coordination of project approval & entitlements",
                "Management of consultants and contracts",
                "Procurement of construction financing",
                "Licensed general contracting",
                "Development impact analysis, Smart Growth"
              ]
            }
          ].map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={cn("p-8 md:p-10 rounded-xl shadow-sm border border-border group hover:border-gold transition-colors duration-300", service.bg)}
            >
              {service.icon}
              <h4 className="font-heading text-2xl mb-2">{service.title}</h4>
              <p className={cn("font-mono text-xs uppercase tracking-wider mb-6", service.bg.includes('navy') ? 'text-gold' : 'text-muted')}>{service.tagline}</p>
              
              <ul className="space-y-3 font-sans text-sm opacity-90 leading-relaxed list-disc list-outside ml-4 marker:text-gold">
                {service.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
              {service.footer && (
                <div className="mt-8 pt-6 border-t border-white/20 text-xs text-white/70 italic">
                  {service.footer}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI FEATURES SHOWCASE */}
      <section className="bg-navy py-24 text-white relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="font-mono text-gold text-sm tracking-[0.2em] mb-4 uppercase">Next-Generation</h2>
            <h3 className="font-heading text-4xl md:text-5xl text-white mb-6">Powered by AI. Available 24/7.</h3>
            <p className="font-sans text-white/70">At Investec, we combine 40 years of trusted expertise with cutting-edge artificial intelligence to provide immediate, around-the-clock service to our tenants and investors.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-gold/50 transition-all group">
              <div className="bg-gold/20 p-4 rounded-full w-fit mb-6 text-gold relative">
                <MessageSquare size={28} className="relative z-10" />
                <div className="absolute inset-0 bg-gold/20 rounded-full animate-ping" />
              </div>
              <h4 className="font-heading text-2xl mb-4">24/7 AI Property Assistant</h4>
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                Instantly answer tenant inquiries, property questions, lease availability, and investment information — around the clock, without wait times. Our intelligent assistant knows your entire portfolio and is always ready.
              </p>
              <ul className="space-y-2 text-sm text-white/80 mb-8">
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Answer property & leasing questions instantly</li>
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Provide availability and square footage details</li>
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Qualify leads and capture contact info</li>
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Seamlessly escalate to a live agent</li>
              </ul>
              <button 
                onClick={() => setChatOpen(true)}
                className="text-gold font-mono text-sm tracking-widest uppercase group-hover:text-white transition-colors border-b border-gold/30 pb-1"
              >
                Try the Demo
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-xl hover:border-gold/50 transition-all group">
              <div className="bg-gold/20 p-4 rounded-full w-fit mb-6 text-gold relative overflow-hidden">
                <Phone size={28} className="relative z-10" />
                <div className="absolute inset-0 before:absolute before:border-2 before:border-gold/30 before:rounded-full before:-inset-2 before:animate-[pulse_1.5s_infinite]" />
              </div>
              <h4 className="font-heading text-2xl mb-4">AI Voice Agent — Always On Call</h4>
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                A conversational AI voice agent that handles inbound calls 24/7. It answers questions, schedules property tours and appointments, and routes complex calls to live brokers — ensuring no opportunity is ever missed.
              </p>
              <ul className="space-y-2 text-sm text-white/80 mb-8">
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Handles inbound calls around the clock</li>
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Books property tours & appointments automatically</li>
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Forwards urgent calls to live agents in real time</li>
                <li className="flex items-center gap-2"><ArrowRight size={14} className="text-gold" /> Natural voice, no hold music, no missed leads</li>
              </ul>
              <div className="flex flex-wrap items-center gap-6 mt-4">
                <a 
                  href="tel:+18056223862"
                  className="text-white font-mono text-sm tracking-widest uppercase transition-colors bg-gold/20 px-4 py-2 border border-gold/30 hover:bg-gold hover:text-navy rounded flex items-center gap-2"
                >
                  <Phone size={14} /> +1 (805) 622 3862
                </a>
                <a 
                  href="#contact"
                  className="text-gold font-mono text-sm tracking-widest uppercase group-hover:text-white transition-colors border-b border-gold/30 pb-1"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO / FOR LEASE */}
      <section id="lease" className="py-24 px-6 max-w-7xl mx-auto border-b border-border">
        <div className="mb-12">
          <h2 className="font-mono text-gold text-sm tracking-[0.2em] mb-4 uppercase">View Properties</h2>
          <h3 className="font-heading text-4xl text-navy mb-8">Available For Lease</h3>
          
          <div className="bg-bg border border-border p-4 rounded-xl flex flex-col md:flex-row gap-6 mb-8 text-sm items-end md:items-center">
             <div className="flex-1 w-full">
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">Search Location</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input 
                    type="text" 
                    placeholder="City or Property Name" 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-white border border-border rounded pl-10 pr-4 py-2 focus:border-gold outline-none transition"
                  />
                </div>
             </div>
             <div className="flex-1 w-full">
                <label className="block text-xs uppercase tracking-wider font-mono text-muted mb-2">Max Square Footage</label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="400000"
                    step="10000"
                    value={maxSqft}
                    onChange={e => setMaxSqft(Number(e.target.value))}
                    className="w-full accent-gold"
                  />
                  <span className="font-mono text-xs w-24 text-right">0 – {maxSqft >= 400000 ? "400k+" : `${maxSqft/1000}k`}</span>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLease.map((prop, i) => (
            <div key={i} className="bg-white border text-sm border-border p-6 rounded hover:shadow-lg transition-all group">
              <h4 className="font-heading font-bold text-lg text-navy mb-2 group-hover:text-gold transition-colors">{prop.name}</h4>
              <div className="text-muted flex flex-col gap-1 mb-4">
                <span className="flex items-center gap-2"><MapPin size={14} /> {prop.address}</span>
                <span className="pl-6">{prop.city}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-border">
                <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                  {prop.sqft ? `${FormatNumber({value: prop.sqft})} sq ft` : `${prop.units} Units`}
                </span>
                <button className="text-navy text-xs font-bold uppercase hover:text-gold tracking-wide transition-colors">
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FULL PORTFOLIO SECTION */}
      <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto bg-bg">
        <div className="mb-12">
          <h2 className="font-mono text-gold text-sm tracking-[0.2em] mb-4 uppercase">Our Reach</h2>
          <h3 className="font-heading text-4xl text-navy">Current Portfolio</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 text-sm font-sans">
          {properties.map((prop, i) => (
            <div key={i} className="flex justify-between py-3 border-b border-border">
              <div>
                <span className="block font-semibold text-navy">{prop.name}</span>
                <span className="text-muted text-xs">{prop.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CORPORATE / ABOUT */}
      <section id="about" className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto md:flex gap-16">
          <div className="md:w-1/3 mb-12 md:mb-0">
             <h2 className="font-mono text-gold text-sm tracking-[0.2em] mb-4 uppercase">Corporate</h2>
             <h3 className="font-heading text-4xl text-navy mb-6">Built on<br/>40 Years<br/>of Trust</h3>
          </div>
          <div className="md:w-2/3 space-y-12">
            <div>
              <h4 className="font-heading text-2xl mb-4">At a Glance</h4>
              <p className="text-muted leading-relaxed">Founded in Santa Barbara, CA. Specializing in Southern California coastal investment real estate. Our team of experienced brokers have a deep localized understanding of the market. We are IREM accredited and a proud ICSC member.</p>
            </div>
            <div>
              <h4 className="font-heading text-2xl mb-4">Our Mission</h4>
              <p className="text-muted leading-relaxed">"Throughout Investec's history, we have given top priority to our clients' needs and interests while seeking profitable investment opportunities that contribute to the quality of the communities in which we invest."</p>
            </div>
            <div>
              <h4 className="font-heading text-2xl mb-4">Community & Environment</h4>
              <p className="text-muted leading-relaxed mb-4">We believe in active community involvement and philanthropy. We also strongly support sustainable development and Smart Growth principles, minimizing environmental impact while maximizing utility and beauty.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER & CONTACT */}
      <footer id="contact" className="bg-navy text-white pb-6 pt-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 mb-24">
          <div>
            <h3 className="font-heading text-3xl mb-8">Get in Touch</h3>
            <div className="space-y-6 text-white/70 font-sans text-sm">
              <p className="flex items-start gap-4">
                <MapPin className="text-gold shrink-0 mt-1" size={20} />
                <span>200 E. Carrillo Street, Suite 200<br/>Santa Barbara, CA 93101</span>
              </p>
              <p className="flex items-center gap-4">
                <Phone className="text-gold shrink-0" size={20} />
                <span>805.962.8989 <br/><span className="text-xs opacity-60">Fax: 805.962.1918</span></span>
              </p>
              <p className="flex items-center gap-4">
                <Mail className="text-gold shrink-0" size={20} />
                <span>info@investecrealestate.com</span>
              </p>
            </div>
            
          </div>
          
          <div className="bg-white/5 p-8 rounded-xl border border-white/10">
            <form className="space-y-4 flex flex-col font-sans text-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="bg-transparent border border-white/20 rounded px-4 py-3 placeholder:text-white/40 focus:border-gold outline-none transition-colors" />
                <input type="text" placeholder="Last Name" className="bg-transparent border border-white/20 rounded px-4 py-3 placeholder:text-white/40 focus:border-gold outline-none transition-colors" />
              </div>
              <input type="email" required placeholder="Email Address" className="bg-transparent border border-white/20 rounded px-4 py-3 placeholder:text-white/40 focus:border-gold outline-none transition-colors" />
              <textarea required placeholder="How can we help?" rows={4} className="bg-transparent border border-white/20 rounded px-4 py-3 placeholder:text-white/40 focus:border-gold outline-none transition-colors resize-none"></textarea>
              <button className="bg-gold text-white font-bold tracking-wide uppercase font-mono text-xs py-3 rounded hover:bg-white hover:text-navy transition-colors mt-2">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 px-6 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 font-sans">
          <p>Investec Real Estate Companies © 2026. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-gold transition">Services</a>
             <a href="#" className="hover:text-gold transition">Portfolio</a>
             <a href="#" className="hover:text-gold transition">Privacy Policy</a>
          </div>
        </div>
      </footer>

      {/* Floating Chat Widget Context bounds */}
      <ChatWidget isOpen={chatOpen} setIsOpen={setChatOpen} />
    </div>
  );
}

// ----- Chat Widget Component -----
function ChatWidget({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (val: boolean) => void }) {
  const [messages, setMessages] = useState<{ sender: 'ai' | 'user', text: string }[]>([
    { sender: 'ai', text: "Hi! I'm Investec's AI assistant. I can help you with property availability, leasing inquiries, investment questions, or connect you with our team. How can I help you today?" }
  ]);
  const [inputVal, setInputVal] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // add user msg
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInputVal('');

    // simulated AI reply
    setTimeout(() => {
      let reply = "Thanks for your message! A member of our team will follow up shortly. You can also reach us at 805.962.8989.";
      const lower = text.toLowerCase();
      
      if (lower.includes('available properties') || lower.includes('lease')) {
         reply = "Here are a few notable available properties:\n• Downey Landing (376k sq ft)\n• Camarillo Town Center (345k sq ft)\n• Five Cities Center (308k sq ft)\nCan I answer specific questions about any of these?";
      } else if (lower.includes('book') || lower.includes('tour')) {
         reply = "Great! I can schedule a tour for you. Please share your preferred date and time, and a broker will confirm shortly.";
      } else if (lower.includes('contact') || lower.includes('broker')) {
         reply = "I'll connect you with our team. You can reach us at 805.962.8989 or I can have someone follow up. What's your name and email?";
      } else if (lower.includes('investment')) {
         reply = "Investec has over 40 years of experience in property acquisition, cash flow projections, financing arrangement, and financial structuring. Would you like me to have our investment team reach out?";
      }
      
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 800);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-navy text-gold rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-50 group border border-gold/30"
          >
            <div className="absolute inset-0 bg-gold/10 rounded-full animate-ping" />
            <MessageSquare size={28} />
            <span className="absolute -top-1 -right-1 bg-gold text-navy text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-navy">
              AI
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 md:w-[380px] w-[calc(100%-48px)] h-[520px] bg-surface rounded-2xl shadow-2xl z-50 flex flex-col border border-border overflow-hidden"
          >
            {/* Header */}
            <div className="bg-navy p-4 text-white flex justify-between items-center shadow-md z-10 shrink-0">
              <div className="flex items-center gap-3">
                 <div className="relative">
                   <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                      <Search size={16} />
                   </div>
                   <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-navy rounded-full" />
                 </div>
                 <div>
                   <h5 className="font-heading font-bold text-sm tracking-wide">Investec AI Assistant</h5>
                   <p className="text-[10px] text-white/70 font-mono tracking-wider">Online • 24/7</p>
                 </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-bg font-sans text-sm flex flex-col gap-4">
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex w-full items-end", msg.sender === 'user' ? "justify-end" : "justify-start")}>
                  {msg.sender === 'ai' && (
                     <div className="w-6 h-6 rounded-full bg-navy text-gold flex items-center justify-center mr-2 shrink-0 border border-gold/20">
                        <span className="font-heading text-[10px] font-bold">IN</span>
                     </div>
                  )}
                  <div 
                    className={cn(
                      "px-4 py-3 rounded-2xl whitespace-pre-wrap leading-relaxed max-w-[85%]", 
                      msg.sender === 'ai' 
                        ? "bg-white border border-border text-text rounded-bl-sm shadow-sm" 
                        : "bg-navy text-white rounded-br-sm shadow-md"
                    )}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {messages.length === 1 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {['Available Properties', 'Investment Info', 'Book a Tour', 'Contact a Broker'].map(chip => (
                    <button 
                      key={chip}
                      onClick={() => handleSend(chip)}
                      className="bg-white border border-gold/30 text-navy text-xs px-3 py-1.5 rounded-full hover:bg-gold/10 hover:border-gold transition-colors font-medium whitespace-nowrap"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-border shrink-0">
              <form 
                className="flex items-center gap-2 bg-bg border border-border rounded-full px-4 py-2 focus-within:border-gold/50 transition-colors"
                onSubmit={e => {
                  e.preventDefault();
                  handleSend(inputVal);
                }}
              >
                <input 
                  type="text" 
                  className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-muted"
                  placeholder="Ask about properties, leasing..."
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={!inputVal.trim()}
                  className="text-gold disabled:opacity-50 hover:text-navy transition-colors p-1"
                >
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
