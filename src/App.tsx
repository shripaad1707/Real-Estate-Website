import React, { useState, useEffect } from 'react';
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  Trash2, 
  Check, 
  Menu, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Compass, 
  ChevronRight,
  Send,
  Building
} from 'lucide-react';
import { residences, beliefs, amenities, faqItems } from './data';
import { Residence, ResidenceSlide } from './types';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from './components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);
import SplitText from './components/SplitText';
import ParallaxImage from './components/ParallaxImage';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';
import AnimatedList from './components/AnimatedList';
import FlowingMenu from './components/FlowingMenu';
import AnimatedContent from './components/AnimatedContent';

const flowingBeliefs = [
  {
    link: '#',
    text: 'Holistic well-being',
    tag: 'Vision 01',
    description: 'Bespoke spaces designed to nurture the mind, body, and soul.',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=90&w=1200'
  },
  {
    link: '#',
    text: 'Discretion & exclusivity',
    tag: 'Vision 02',
    description: 'Prestige coastal sanctuary with dedicated privacy safeguards.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=90&w=1200'
  },
  {
    link: '#',
    text: 'Cultural enrichment',
    tag: 'Vision 03',
    description: 'Curated social salons and library lounges for high dialogue.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=90&w=1200'
  },
  {
    link: '#',
    text: 'Community & connection',
    tag: 'Vision 04',
    description: 'Harmonious areas fostering genuine human synergy and discourse.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=90&w=1200'
  },
  {
    link: '#',
    text: 'Sustainable minimalism',
    tag: 'Vision 05',
    description: 'Eco-conscious planning: certified water filtration, local stone masonry, and passive solar shading.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=90&w=1200'
  }
];

// aboutStories removed for direct unified layout

export default function App() {
  // Cinematic Introduction State
  const [introPlaying, setIntroPlaying] = useState(false);

  const heroStaticSrc = '/final%20image.png';

  // Navigation & Scroll State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active Residence ID for Detailed Gallery Modal
  const [selectedResidence, setSelectedResidence] = useState<Residence | null>(null);
  const [activeModalSlide, setActiveModalSlide] = useState(0);

  // Living Spaces Slider State
  const [activeLivingIndex, setActiveLivingIndex] = useState(0);



  // Amenities state (Active tab/item representation)
  const [activeAmenityIndex, setActiveAmenityIndex] = useState(0);

  // FAQ Accordion State (hover based)
  const [hoveredFaqId, setHoveredFaqId] = useState<number | null>(null);

  // Booking Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Stats Counters
  const [counters, setCounters] = useState({ green: 0, homes: 0, area: 0 });

  // Beliefs section scroll parallax reference
  const beliefsRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: beliefsRef,
    offset: ["start end", "end start"]
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  // Toggle Header background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and set viewport constraints while cinematic intro plays
  useEffect(() => {
    if (introPlaying) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.height = 'auto';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.height = 'auto';
    };
  }, [introPlaying]);

  useEffect(() => {
    if (introPlaying) {
      setMobileMenuOpen(false);
    }
  }, [introPlaying]);



  // Stats numerical increase simulation on load
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setCounters({
        green: Math.min(Math.round((60 / steps) * currentStep), 60),
        homes: Math.min(Math.round((30 / steps) * currentStep), 30),
        area: Math.min(Math.round((150 / steps) * currentStep), 150)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // Auto transition for amenities image layout just to keep the visual fresh
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAmenityIndex((prev) => (prev + 1) % amenities.length);
    }, 8500);
    return () => clearInterval(timer);
  }, []);

  // Recalculate ScrollTrigger positions after initial render and when intro completes
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!introPlaying) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [introPlaying]);



  // Handle contact form submission
  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) {
      setFormError('Please fulfill all required fields.');
      return;
    }

    setFormLoading(true);
    setFormError('');

    // Simulate authentic server latency
    setTimeout(() => {
      setFormLoading(false);
      setFormSuccess(true);
      // Reset form fields
      setFormName('');
      setFormEmail('');
      setFormPhone('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-gold selection:text-black overflow-x-hidden">
      
      {/* HEADER NAV Bar */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 ease-out ${
        isScrolled 
          ? 'bg-[#050505]/45 backdrop-blur-md border-b border-white/10 py-4' 
          : 'bg-[#050505]/35 backdrop-blur-md border-b border-white/5 py-5'
      }`}>
        <div className="w-full px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo container */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="text-lg md:text-[21px] font-display font-medium uppercase tracking-[0.25em] text-white group-hover:text-white/80 transition-colors">
              Walen
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10 text-[11px] tracking-[0.25em] uppercase font-medium">
            <a href="#about" className="text-white hover:text-gold transition-colors duration-300">About</a>
            <a href="#livings" className="text-white hover:text-gold transition-colors duration-300">Living Spaces</a>
            <a href="#beliefs" className="text-white hover:text-gold transition-colors duration-300">Vision</a>
            <a href="#amenities" className="text-white hover:text-gold transition-colors duration-300">Amenities</a>
            <a href="#faq" className="text-white hover:text-gold transition-colors duration-300">FAQ</a>
          </nav>

          {/* Visit Scheduling button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#book-a-visit" 
              className="px-6 py-2 bg-white hover:bg-neutral-100 text-neutral-950 font-sans font-semibold text-[10px] tracking-[0.18em] uppercase rounded-full shadow-lg transition-all duration-350 ease-in-out"
            >
              BOOK A VISIT
            </a>
          </div>

          {/* Mobile hamburger menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/85 hover:text-gold focus:outline-none"
            aria-label="Toggle Menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0D0D0D]/98 border-b border-white/10 backdrop-blur-lg flex flex-col px-8 py-8 gap-6 animate-fadeIn">
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/80 font-medium tracking-widest text-xs uppercase py-2 hover:text-gold transition-colors"
            >
              About
            </a>
            <a 
              href="#livings" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/80 font-medium tracking-widest text-xs uppercase py-2 hover:text-gold transition-colors"
            >
              Living Spaces
            </a>
            <a 
              href="#beliefs" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/80 font-medium tracking-widest text-xs uppercase py-2 hover:text-gold transition-colors"
            >
              Vision
            </a>
            <a 
              href="#amenities" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/80 font-medium tracking-widest text-xs uppercase py-2 hover:text-gold transition-colors"
            >
              Amenities
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/80 font-medium tracking-widest text-xs uppercase py-2 hover:text-gold transition-colors"
            >
              FAQ
            </a>
            <a 
              href="#book-a-visit" 
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 bg-white hover:bg-neutral-100 text-neutral-950 font-sans font-semibold text-xs tracking-[0.18em] uppercase rounded-full transition-all duration-300 shadow-md"
            >
              BOOK A VISIT
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className={`relative min-h-screen w-full flex items-end pt-28 pb-32 md:pb-40 overflow-hidden bg-[#050505] ${introPlaying ? 'pointer-events-none' : 'pointer-events-auto'}`}>
        
        {/* Full screen Background Static Hero */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroStaticSrc}
            alt="Walen Residence"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-transparent to-transparent" />
          <div className="absolute inset-y-0 left-0 top-0 bottom-0 w-full md:w-2/5 bg-gradient-to-r from-[#050505]/75 via-[#050505]/30 to-transparent" />
        </div>

        {/* Content wrap grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative z-10 w-full px-6 md:px-12 xl:px-20 max-w-7xl mx-auto"
        >
          <div className="flex min-h-[calc(100vh-7rem)] flex-col items-center justify-center text-center">
            <AnimatedContent
              distance={60}
              direction="vertical"
              duration={1.4}
              delay={0.2}
            >
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8rem] font-display font-normal uppercase tracking-[0.18em] leading-none text-white select-none whitespace-nowrap">
                WALEN
              </h1>
            </AnimatedContent>
            <AnimatedContent
              distance={40}
              direction="vertical"
              duration={1.2}
              delay={0.45}
            >
              <h2 className="mt-6 text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] uppercase tracking-[0.35em] text-white/80 font-display italic font-light max-w-3xl">
                A VISION OF INSPIRED LIVING
              </h2>
            </AnimatedContent>
          </div>
        </motion.div>

      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="pt-16 md:pt-24 pb-10 md:pb-14 relative overflow-hidden bg-gradient-to-b from-[#050505] to-[#080808]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            
            {/* Left Column: Visual Anchor (60% width on lg) - Elegant Luxury Estate Image */}
            <div className="md:col-span-6 lg:col-span-7 space-y-4">
              <AnimatedContent
                distance={50}
                duration={1.2}
                delay={0.1}
                animateOpacity={false}
                className="relative w-full aspect-[4/3] overflow-hidden bg-secondary-surface group"
              >
                <img 
                  src="/sec1.png" 
                  alt="Walen Premium Coastal Residence"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                

              </AnimatedContent>
            </div>

            {/* Right Column: Narrative & Statistics (40% width on lg) */}
            <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-center space-y-4">
              
              {/* Headline & Eyebrow */}
              <div className="space-y-1">
                <ScrollReveal
                  as="span"
                  baseOpacity={0.15}
                  enableBlur={true}
                  blurStrength={4}
                  textClassName="text-[9px] uppercase tracking-[0.3em] text-[#D4B483] font-mono block font-semibold"
                >
                  ABOUT
                </ScrollReveal>
                <ScrollReveal
                  as="h2"
                  baseOpacity={0.15}
                  enableBlur={true}
                  blurStrength={6}
                  textClassName="text-2xl sm:text-3xl lg:text-[2.25rem] font-display font-medium uppercase tracking-wide leading-tight text-white block"
                >
                  The Walen Estate
                </ScrollReveal>
              </div>

              {/* Description */}
              <ScrollReveal
                as="p"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={4}
                textClassName="text-xs text-white/75 leading-relaxed font-normal tracking-wide block"
              >
                Nestled along the breathtaking Mediterranean coastline, Walen is an exclusive residential enclave of bespoke luxury. Crafted with uncompromising attention to detail, the estate balances majestic mountain backdrops with panoramic ocean views, offering residents a sanctuary of quiet privacy, natural harmony, and enduring architectural craftsmanship.
              </ScrollReveal>

              {/* Horizontal Compact Statistics Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 select-none text-left">
                
                {/* Stat 1 */}
                <AnimatedContent
                  distance={30}
                  delay={0.4}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-[#D4B483] font-mono block font-semibold">
                      GREEN SPACES
                    </span>
                    <div className="text-2xl sm:text-3xl font-medium font-display text-white tracking-tight">
                      {counters.green}<span className="text-xs text-[#D4B483] ml-0.5 font-medium">%</span>
                    </div>
                    <p className="text-[10px] text-white/50 font-normal leading-snug">
                      Coastal nature paths & quiet gardens.
                    </p>
                  </div>
                </AnimatedContent>

                {/* Stat 2 */}
                <AnimatedContent
                  distance={30}
                  delay={0.5}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-[#D4B483] font-mono block font-semibold">
                      EXCLUSIVITY
                    </span>
                    <div className="text-2xl sm:text-3xl font-medium font-display text-white tracking-tight">
                      {counters.homes}<span className="text-[9px] text-[#D4B483] ml-0.5 font-medium">UNITS</span>
                    </div>
                    <p className="text-[10px] text-white/50 font-normal leading-snug">
                      Boutique private estate units.
                    </p>
                  </div>
                </AnimatedContent>

                {/* Stat 3 */}
                <AnimatedContent
                  distance={30}
                  delay={0.6}
                >
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider text-[#D4B483] font-mono block font-semibold">
                      SANCTUARY
                    </span>
                    <div className="text-2xl sm:text-3xl font-medium font-display text-white tracking-tight flex items-baseline">
                      <span>{Math.round(counters.area)}</span>
                      <span className="text-[9px] text-[#D4B483] ml-0.5 font-medium">K</span>
                    </div>
                    <p className="text-[10px] text-white/50 font-normal leading-snug">
                      Reflective courtyards & tracks.
                    </p>
                  </div>
                </AnimatedContent>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* LIVING SPACES SECTION (Rich ScrollStack) */}
      <section id="livings" className="py-24 md:py-32 bg-[#080808] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col items-center text-center justify-center mb-12">
            <div className="space-y-2">
              <ScrollReveal
                as="span"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={4}
                textClassName="text-[9px] uppercase tracking-[0.3em] text-[#D4B483] font-mono block font-semibold text-center"
              >
                LIVING SPACES
              </ScrollReveal>
              <ScrollReveal
                baseOpacity={0.15}
                enableBlur={true}
                baseRotation={0.5}
                blurStrength={8}
                textClassName="text-4xl md:text-5xl lg:text-6xl font-display font-medium uppercase tracking-wide text-white leading-none text-center"
              >
                The Living Spaces
              </ScrollReveal>
              <ScrollReveal
                as="p"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={4}
                textClassName="text-xs md:text-sm text-white/50 tracking-[0.15em] uppercase font-mono max-w-lg mx-auto leading-relaxed block text-center"
              >
                Immersive luxury environments designed for the modern lifestyle, crafted with natural materials and passive airflow.
              </ScrollReveal>
            </div>
          </div>



          {/* Active Living Detail layout */}
          <ScrollStack itemDistance={120} itemScale={0.03} itemStackDistance={30} baseScale={0.88} useWindowScroll={true}>
            {residences.map((res, idx) => (
              <ScrollStackItem key={res.id} itemClassName="group select-none relative !m-0 overflow-hidden cursor-pointer">
                {/* Card Background image with smooth scale-on-hover effect */}
                <div 
                  className="absolute inset-0 z-0 overflow-hidden"
                  onClick={() => {
                    setSelectedResidence(res);
                    setActiveModalSlide(0);
                  }}
                >
                  <img 
                    src={res.image} 
                    alt={res.title} 
                    className="w-full h-full object-cover transition-transform duration-[12000ms] ease-out scale-100 group-hover:scale-108 filter brightness-95 group-hover:brightness-100 transition-all"
                  />
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>

          <div className="hidden grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Slide Image component - large aspect */}
            <div className="lg:col-span-7 relative group">
              <div className="overflow-hidden rounded-none border border-white/10 relative aspect-[16/10] bg-secondary-surface">
                {residences.map((res, idx) => (
                  <div 
                    key={res.id} 
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                      idx === activeLivingIndex ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-98 pointer-events-none'
                    }`}
                  >
                    <ParallaxImage
                      src={res.image}
                      alt={res.title}
                      speed={-10}
                      aspectRatio=""
                      containerClassName="absolute inset-0 w-full h-full"
                      className="select-none filter brightness-95"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/50 to-transparent p-6 md:p-8 flex justify-between items-end z-10">
                      <div>
                        <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-bronze font-mono block mb-1.5">WALEN SUITE TYPE</span>
                        <h3 className="text-xl md:text-2xl font-medium uppercase text-white tracking-widest font-display leading-none">{res.title}</h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Information Panel */}
            <div className="lg:col-span-5 space-y-8">
              {residences.map((res, idx) => (
                <div 
                  key={res.id}
                  className={`transition-all duration-500 ${
                    idx === activeLivingIndex ? 'opacity-100 block' : 'opacity-0 hidden'
                  }`}
                >
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#B08D57] block mb-2 font-semibold">
                    Premium Space 0{idx + 1}
                  </span>
                  
                  <h3 className="text-3xl md:text-4xl font-medium font-display uppercase tracking-wider mb-4 text-white animate-float-2 will-change-transform">
                    {res.title}
                  </h3>
                  
                  <p className="text-white/75 text-sm leading-relaxed mb-6 font-normal tracking-wide">
                    {res.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pb-8 border-b border-white/10">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-white/40 block">Availability</span>
                      <span className="text-xs font-semibold uppercase text-gold">Strictly Preserved</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-white/40 block">Suite Structure</span>
                      <span className="text-xs font-semibold uppercase text-gold">Multi-Terraces</span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button 
                      onClick={() => {
                        setSelectedResidence(res);
                        setActiveModalSlide(0);
                      }}
                      className="px-8 py-4 border border-bronze bg-transparent text-white font-semibold text-xs tracking-widest uppercase rounded-none hover:bg-bronze hover:text-black transition-all duration-500 ease-in-out"
                    >
                      Learn More &amp; View Gallery
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Miniature index grid */}
          <div className="hidden grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/5">
            {residences.map((res, idx) => (
              <button 
                key={res.id}
                onClick={() => setActiveLivingIndex(idx)}
                className={`text-left p-6 border transition-all duration-500 rounded-none ${
                  idx === activeLivingIndex 
                    ? 'border-bronze bg-card-surface/70 shadow-[0_4px_25px_rgba(176,141,87,0.04)] translate-y-[-2px]' 
                    : 'border-white/5 hover:border-bronze/35 bg-transparent'
                }`}
              >
                <span className="text-xs font-mono text-bronze block mb-1">0{idx + 1}.</span>
                <span className="font-semibold text-xs uppercase tracking-wider block text-white">{res.title}</span>
                <span className="text-[11px] text-white/60 block mt-2 font-normal line-clamp-1">{res.shortDescription}</span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* BELIEFS SECTION */}
      <section 
        id="beliefs" 
        ref={beliefsRef} 
        className="py-24 md:py-32 relative overflow-hidden bg-[#050505]"
      >
        {/* Parallax Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <motion.div 
            style={{ y: bgY }} 
            className="absolute -inset-y-24 inset-x-0 w-full h-[125%] scale-110"
          >
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
              alt="Sophisticated modernist living room inside a high-end residence"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.16] contrast-[1.05] saturate-[0.75]"
            />
          </motion.div>
          {/* Gradients to merge seamlessly and keep readability pristine */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/45 to-[#050505] z-1" />
          <div className="absolute inset-0 bg-black/55 z-1" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          {/* Section Header Row */}
          <div className="flex flex-col items-center text-center border-b border-white/5 pb-8 mb-10 max-w-3xl mx-auto gap-2">
            {/* Centered Eyebrow */}
            <ScrollReveal
              as="span"
              baseOpacity={0.15}
              enableBlur={true}
              blurStrength={4}
              textClassName="text-[9px] uppercase tracking-[0.3em] text-[#D4B483] font-mono block font-semibold text-center"
            >
              VISION
            </ScrollReveal>
            {/* Centered Heading */}
            <ScrollReveal
              as="h2"
              baseOpacity={0.15}
              enableBlur={true}
              blurStrength={6}
              textClassName="text-4xl md:text-5xl lg:text-[3.5rem] font-display font-medium uppercase tracking-wide leading-tight text-white block text-center"
            >
              A Vision of Inspired Living
            </ScrollReveal>
            
            {/* Centered Paragraph Description below it */}
            <ScrollReveal
              as="p"
              baseOpacity={0.15}
              enableBlur={true}
              blurStrength={4}
              textClassName="text-white/80 text-sm md:text-base leading-relaxed text-center block font-normal tracking-wide max-w-2xl [text-shadow:_0_2px_4px_rgba(0,0,0,0.4)]"
            >
              At Walen Residence, we hold the conviction that a genuine home is more than physical boundaries — it’s an extension of your legacy, wellness, and holistic values. Our goal is to immerse residents in a highly safe, aesthetically pristine lifestyle that balances architectural perfection, coastal peace, and premium wellness spaces.
            </ScrollReveal>
          </div>

          {/* Section Content Row: High-end Flowing Menu */}
          <AnimatedContent
            distance={50}
            duration={1.4}
            delay={0.4}
            className="w-full"
          >
            <FlowingMenu 
              items={flowingBeliefs}
              speed={12}
              textColor="#ffffff"
              bgColor="transparent"
              marqueeBgColor="#D4B483"
              marqueeTextColor="#050505"
              borderColor="rgba(255, 255, 255, 0.08)"
            />
          </AnimatedContent>

        </div>
      </section>

      {/* AMENITIES SECTION (Split Screen Luxury Layout) */}
      <section id="amenities" className="bg-[#050505] border-y border-white/10 relative overflow-hidden">
        {/* Subtle glowing circular accents */}
        <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-bronze/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="w-full min-h-[550px] lg:min-h-[650px] flex flex-col lg:flex-row relative">
          
          {/* Left panel: Full height/bleed Image */}
          <div className="w-full lg:w-1/2 h-[350px] lg:h-auto relative overflow-hidden lg:min-h-[650px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAmenityIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <img 
                  src={amenities[activeAmenityIndex].bigImage} 
                  alt={amenities[activeAmenityIndex].title}
                  className="w-full h-full object-cover filter brightness-[0.78]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/25 to-black/10" />
              </motion.div>
            </AnimatePresence>
            
            {/* Elegant overlay shadow when transitioning to mobile stacking */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#050505] to-transparent lg:hidden" />
          </div>

          {/* Right panel: Solid dark block */}
          <div className="w-full lg:w-1/2 bg-[#080808] relative p-8 md:p-16 lg:p-24 flex flex-col justify-end lg:min-h-[650px] border-t lg:border-t-0 lg:border-l border-white/5">
            
            {/* Section Eyebrow Label */}
            <div className="absolute top-8 left-8 md:top-12 md:left-16 lg:top-16 lg:left-24">
              <ScrollReveal
                as="span"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={4}
                textClassName="text-[9px] uppercase tracking-[0.3em] text-[#D4B483] font-mono block font-semibold"
              >
                AMENITIES
              </ScrollReveal>
            </div>
            
            {/* Text description placed in the lower-right area of the dark container */}
            <div className="max-w-[400px] lg:max-w-[340px] xl:max-w-[380px] space-y-8 lg:ml-auto w-full">
              <AnimatedContent
                distance={30}
                duration={1.2}
                delay={0.1}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAmenityIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    <p className="text-xs md:text-sm text-white/80 font-normal leading-relaxed tracking-wide">
                      {amenities[activeAmenityIndex].description}
                    </p>
                    
                    {/* Subtle navigation lines or indicators to let them know there are 3 parts, completely integrated quietly */}
                    <div className="flex gap-4 items-center pt-2">
                      {amenities.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveAmenityIndex(idx)}
                          className={`h-1.5 transition-all duration-300 relative rounded-full ${
                            idx === activeAmenityIndex ? 'w-10 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'
                          }`}
                          aria-label={`Go to amenity slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </AnimatedContent>
              
              {/* Visit Invitation */}
              <AnimatedContent
                distance={20}
                duration={1.2}
                delay={0.3}
              >
                <div className="pt-8 border-t border-white/5 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-bronze/30" />
                  <a 
                    id="amenities-appointment-link"
                    href="#book-a-visit" 
                    className="text-xs font-semibold uppercase tracking-widest text-[#B08D57] hover:text-white transition-colors flex items-center gap-2 font-sans"
                  >
                    Schedule an exclusive view <ChevronRight size={14} />
                  </a>
                </div>
              </AnimatedContent>
            </div>
          </div>

          {/* Overlapping Headline Layer: Centered vertically across the entire container */}
          <div className="absolute inset-0 pointer-events-none flex items-center z-10 hidden lg:flex">
            <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative h-full flex items-center">
              {/* Positioned exactly crossing the 50/50 boundary of the screen */}
              <div className="absolute left-[30px] md:left-[100px] lg:left-[20%] xl:left-[24%] max-w-4xl">
                <AnimatePresence mode="wait">
                  <div className="space-y-1">
                    {(activeAmenityIndex === 0 
                      ? ["WELLNESS-", "CENTERED", "AMENITIES"]
                      : activeAmenityIndex === 1 
                      ? ["ART", "INSPIRED", "SPACES"]
                      : ["NATURE-", "INFUSED", "RETREATS"]
                    ).map((line, lIdx) => (
                      <div key={lIdx} className="overflow-hidden">
                        <motion.span 
                          key={`${activeAmenityIndex}-${lIdx}`}
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          exit={{ y: "-100%" }}
                          transition={{ duration: 0.65, delay: lIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                          className="text-4xl md:text-6xl lg:text-[4.2rem] xl:text-[5.2rem] font-display font-medium uppercase tracking-wide text-white leading-[1.0] block [text-shadow:_0_4px_24px_rgba(0,0,0,0.5)]"
                        >
                          {line}
                        </motion.span>
                      </div>
                    ))}
                  </div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Overlapping Headline layer for Mobile View */}
          <div className="absolute top-[260px] left-8 right-8 z-10 pointer-events-none lg:hidden">
            <AnimatePresence mode="wait">
              <div className="space-y-0.5">
                {(activeAmenityIndex === 0 
                  ? ["WELLNESS-", "CENTERED", "AMENITIES"]
                  : activeAmenityIndex === 1 
                  ? ["ART", "INSPIRED", "SPACES"]
                  : ["NATURE-", "INFUSED", "RETREATS"]
                ).map((line, lIdx) => (
                  <div key={lIdx} className="overflow-hidden">
                    <motion.span 
                      key={`${activeAmenityIndex}-${lIdx}`}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.65, delay: lIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="text-3xl md:text-4xl font-display font-medium uppercase tracking-wide text-white leading-[1.05] block [text-shadow:_0_4px_16px_rgba(0,0,0,0.6)]"
                    >
                      {line}
                    </motion.span>
                  </div>
                ))}
              </div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* FAQ SECTION (Accordion dropdown mechanics) */}
      <section id="faq" className="py-24 md:py-32 relative bg-[#050505]">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center space-y-2 mb-16">
            <ScrollReveal
              as="span"
              baseOpacity={0.15}
              enableBlur={true}
              blurStrength={4}
              textClassName="text-[9px] uppercase tracking-[0.3em] text-[#D4B483] font-mono block font-semibold text-center"
            >
              FAQ
            </ScrollReveal>
            <ScrollReveal
              as="h2"
              baseOpacity={0.15}
              enableBlur={true}
              blurStrength={6}
              textClassName="text-3xl md:text-4xl lg:text-5xl font-display font-medium uppercase tracking-wide text-white leading-tight block text-center"
            >
              Your Questions, Answered
            </ScrollReveal>
            <ScrollReveal
              as="p"
              baseOpacity={0.15}
              enableBlur={true}
              blurStrength={4}
              textClassName="text-xs text-white/50 tracking-[0.15em] block text-center font-mono font-medium"
            >
              RELIABLE DETAILS ON ELIGIBILITY, SCHEDULING AND ESTATE PLANNING
            </ScrollReveal>
          </div>

          {/* Accordion List container with AnimatedList from React Bits */}
          <div className="border-y border-white/10 py-8">
            <AnimatedList
              items={faqItems}
              showGradients={false}
              enableArrowNavigation={true}
              displayScrollbar={false}
              renderItem={(faq, idx) => {
                const isOpen = hoveredFaqId === faq.id;
                return (
                  <div 
                    onMouseEnter={() => setHoveredFaqId(faq.id)}
                    onMouseLeave={() => setHoveredFaqId(null)}
                    className={`border transition-all duration-500 rounded-none text-left w-full cursor-default ${
                      isOpen ? 'bg-card-surface/70 border-bronze/30 shadow-[0_4px_25px_rgba(176,141,87,0.02)]' : 'bg-transparent border-white/5 hover:border-bronze/20'
                    }`}
                  >
                    <div className="w-full text-left px-6 py-6 flex justify-between items-center gap-4 text-white">
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-bronze font-medium">0{idx + 1}</span>
                        <h3 className="font-medium text-sm md:text-base font-display uppercase tracking-wider">
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{ 
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0
                      }}
                      transition={{ 
                        duration: 0.35, 
                        ease: [0.25, 1, 0.5, 1] 
                      }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 text-xs md:text-sm text-white/70 leading-relaxed bg-[#0a0a0a]/20 font-normal border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  </div>
                );
              }}
            />
          </div>

        </div>
      </section>

      {/*cta OR SCHEDULING FORM SECTION */}
      <section id="book-a-visit" className="py-24 md:py-32 relative overflow-hidden bg-[#0d0d0d]">
        
        {/* Full-width premium real estate background image with dark overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=95&w=2560" 
            alt="Walen Premium Coastal Estate View"
            className="w-full h-full object-cover filter brightness-[0.48] saturate-[0.95] contrast-[1.05]"
          />
          {/* Multi-layered overlays to allow the magnificent architecture to stand out, while guaranteeing pristine text legibility */}
          <div className="absolute inset-0 bg-[#0d0d0d]/55 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-transparent to-[#050505]/95" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Abstract background graphics representing layout architecture */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] border border-bronze/5 rounded-full translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-10 left-10 w-[300px] h-[300px] border border-bronze/5 rounded-full -translate-x-1/2" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left pitch information */}
            <div className="lg:col-span-6 space-y-8">
              <ScrollReveal
                as="h2"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={6}
                textClassName="text-4xl sm:text-5xl lg:text-6xl font-display font-medium uppercase tracking-wide text-white leading-tight block text-left"
              >
                Discover the Essence of Calm Living
              </ScrollReveal>
              
              <ScrollReveal
                as="p"
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={4}
                textClassName="text-white/75 text-sm md:text-base leading-relaxed max-w-xl text-left block font-normal"
              >
                Experience the harmony of timeless premium design and wellness-centered luxury living. Schedule a discrete private viewing on-site or request an administrative brochure package to begin your personal transition.
              </ScrollReveal>
 
              {/* Direct helpline details */}
              <div className="space-y-4 pt-4 border-t border-white/5 max-w-md">
                <AnimatedContent
                  distance={30}
                  duration={1.2}
                  delay={0.3}
                >
                  <div className="flex items-center gap-4 text-white/85">
                    <div className="p-3.5 border border-bronze/15 rounded-none bg-card-surface/50 text-gold shadow-sm">
                      <Phone size={18} className="text-gold" />
                    </div>
                    <div>
                      <span className="text-[10px] block uppercase tracking-widest text-white/40 font-mono">Direct Concierge Hotline</span>
                      <a href="tel:+3901874522900" className="text-sm font-semibold hover:text-gold transition-colors font-display tracking-wide">+39 0187 4522900</a>
                    </div>
                  </div>
                </AnimatedContent>
 
                <AnimatedContent
                  distance={30}
                  duration={1.2}
                  delay={0.4}
                >
                  <div className="flex items-center gap-4 text-white/85">
                    <div className="p-3.5 border border-bronze/15 rounded-none bg-card-surface/50 text-gold shadow-sm">
                      <Mail size={18} className="text-gold" />
                    </div>
                    <div>
                      <span className="text-[10px] block uppercase tracking-widest text-white/40 font-mono">Official Inquiries Email</span>
                      <a href="mailto:info@walenresidence.com" className="text-sm font-semibold hover:text-gold transition-colors font-display tracking-wide">info@walenresidence.com</a>
                    </div>
                  </div>
                </AnimatedContent>
              </div>
            </div>

            {/* Right Booking Interactive Card */}
            <div className="lg:col-span-6">
              <div
                className="border border-bronze/30 p-8 sm:p-10 rounded-none bg-[#050505]/95 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] relative transition-all duration-500 hover:border-bronze/50"
              >
                
                {!formSuccess ? (
                  <form onSubmit={handleSubmitBooking} className="space-y-6">
                    <div>
                      <h3 className="text-xl md:text-2xl font-medium font-display uppercase text-white tracking-wider mb-1 animate-float-1 will-change-transform">
                        Envision Your Life at Walen
                      </h3>
                      <p className="text-[10px] text-bronze/70 tracking-wide uppercase font-semibold font-mono">
                        Our management team will contact you within 24 hours.
                      </p>
                    </div>

                    {formError && (
                      <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-200 text-xs rounded-none">
                        {formError}
                      </div>
                    )}

                    {/* Form Input elements */}
                    <div className="space-y-4 pt-2">
                      <div className="relative group font-normal">
                        <label className="text-[10px] uppercase tracking-widest text-white/60 font-mono block mb-2 font-semibold">
                          Full Name *
                        </label>
                        <input 
                          type="text" 
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Lord Randolph"
                          className="w-full bg-black/60 border border-bronze/25 px-4 py-3.5 rounded-none text-sm text-white focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze placeholder:text-white/25 tracking-wide transition-all duration-300 font-medium"
                        />
                        {formName && (
                          <button 
                            type="button"
                            onClick={() => setFormName('')}
                            className="absolute right-3 bottom-3.5 text-white/45 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>

                      <div className="relative font-normal">
                        <label className="text-[10px] uppercase tracking-widest text-white/60 font-mono block mb-2 font-semibold">
                          Email Address *
                        </label>
                        <input 
                          type="email" 
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="randolph@residence.com"
                          className="w-full bg-black/60 border border-bronze/25 px-4 py-3.5 rounded-none text-sm text-white focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze placeholder:text-white/25 tracking-wide transition-all duration-300 font-medium"
                        />
                        {formEmail && (
                          <button 
                            type="button"
                            onClick={() => setFormEmail('')}
                            className="absolute right-3 bottom-3.5 text-white/45 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>

                      <div className="relative font-normal">
                        <label className="text-[10px] uppercase tracking-widest text-white/50 font-mono block mb-2 font-semibold">
                          Phone Contact
                        </label>
                        <input 
                          type="tel" 
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          placeholder="+39 333 456 789"
                          className="w-full bg-black/60 border border-bronze/25 px-4 py-3.5 rounded-none text-sm text-white focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze placeholder:text-white/20 tracking-wide transition-all duration-300"
                        />
                        {formPhone && (
                          <button 
                            type="button"
                            onClick={() => setFormPhone('')}
                            className="absolute right-3 bottom-3.5 text-white/45 hover:text-white"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
 
                    <div className="pt-4">
                      <button 
                        type="submit"
                        disabled={formLoading}
                        className="w-full py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-sans font-semibold text-xs tracking-[0.18em] uppercase rounded-full shadow-lg transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer"
                      >
                        {formLoading ? (
                          <span className="h-4 w-4 border-2 border-neutral-950 border-r-transparent rounded-full animate-spin" />
                        ) : (
                          <>
                            CONFIRM BOOKING <Send size={14} />
                          </>
                        )}
                      </button>
                    </div>
 
                    <p className="text-[9px] text-white/30 leading-relaxed font-mono">
                      By submitting your inquiry, you agree to our confidential privacy standards. Your personal data is handled exclusively for private communications regarding the estate.
                    </p>
                  </form>
                ) : (
                  <div className="py-12 text-center space-y-6 animate-fadeIn">
                    <div className="h-16 w-16 bg-bronze text-black rounded-none flex items-center justify-center mx-auto shadow-lg">
                      <Check size={32} />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-medium font-display uppercase tracking-wider text-white">
                        Submission Received
                      </h3>
                      <p className="text-xs text-white/70 max-w-sm mx-auto font-normal">
                        Thank you for your interest in Walen Residence. A luxury consultant will coordinate with you at the specified timing.
                      </p>
                    </div>
 
                    <button 
                      onClick={() => setFormSuccess(false)}
                      className="px-6 py-3 border border-bronze text-[#F5F3EE] text-xs tracking-[0.2em] uppercase rounded-none hover:bg-bronze hover:text-black transition-colors"
                    >
                      Submit Another
                    </button>
                  </div>
                )}
 
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Top column splits */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
            
            {/* Branding column */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <span className="text-2xl font-medium font-display uppercase tracking-[0.3em] text-white block">
                WALEN
              </span>
              <p className="text-xs text-white/70 leading-relaxed max-w-sm font-normal">
                Designed for those who appreciate exceptional architecture, enduring craftsmanship, and spaces that inspire a lifetime of remarkable living.
              </p>
            </div>

            {/* Links and values */}
            <div className="md:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze font-mono">ESTATE DETAILS</h3>
              <div className="text-xs text-white/80 space-y-2 leading-relaxed font-normal">
                <p>Private Residential Collection</p>
                <p>Curated Architectural Development</p>
                <p>Available by Private Invitation</p>
              </div>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze font-mono">PRIVATE VIEWINGS</h3>
              <p className="text-xs text-white/70 leading-relaxed max-w-xs font-normal">
                Experience Walen through an exclusive, appointment-only consultation. Every visit is tailored to provide an uninterrupted journey through our collection of luxury residences.
              </p>
            </div>

          </div>

          {/* Bottom attribution copyright section */}
          <div className="pt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            
            <p className="text-[10px] font-mono tracking-wider text-white/30 uppercase">
              &copy; 2026 WALEN COLLECTION. ALL RIGHTS RESERVED.
            </p>

            <div className="flex gap-6 text-[10px] font-mono text-white/30 uppercase tracking-wider">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span className="text-white/10">|</span>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
              <span className="text-white/10">|</span>
              <span className="text-white/30">Designed for Exceptional Living</span>
            </div>

          </div>

        </div>
      </footer>

      {/* POLISHED MODAL PORTAL (Renders Residence detailed slides) */}
      {selectedResidence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/95 backdrop-blur-lg animate-fadeIn overflow-hidden">
          
          <div className="relative w-full h-full max-w-6xl bg-[#090909] border border-bronze/15 rounded-none flex flex-col md:grid md:grid-cols-12 overflow-y-auto md:overflow-hidden">
            
            {/* Close trigger button */}
            <button 
              onClick={() => setSelectedResidence(null)}
              className="absolute top-4 right-4 z-50 p-2.5 bg-[#050505] text-gold hover:text-white hover:bg-bronze hover:border-bronze rounded-none border border-bronze/20 transition-all duration-300"
              aria-label="Close Portal"
            >
              <X size={20} />
            </button>

            {/* Left slide presentation viewer (Image) */}
            <div className="md:col-span-7 relative h-[250px] sm:h-[400px] md:h-full bg-black/40 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src={selectedResidence.slides[activeModalSlide]?.main} 
                  alt={selectedResidence.slides[activeModalSlide]?.label}
                  className="w-full h-full object-cover animate-scaleUp text-transparent filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/50 to-[#050505]/30 z-10" />
              </div>

              {/* Top spec layout overlay */}
              <div className="relative z-20 p-6 flex justify-between items-start">
                <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] bg-neutral-950/80 border border-bronze/20 px-4 py-2 rounded-none text-white">
                  {selectedResidence.slides[activeModalSlide]?.label} Concept
                </span>
                
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-gold">WALEN SPEC SPEC-E04</span>
              </div>

              {/* Bottom detail statistics layout overlay within visual display */}
              <div className="relative z-20 p-6 md:p-8 space-y-2 mt-auto">
                <span className="text-[10px] font-mono text-bronze font-medium block uppercase tracking-widest">
                  {selectedResidence.title} SPECIFICATION
                </span>
                
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-medium font-display tracking-tight text-white">
                    {selectedResidence.slides[activeModalSlide]?.area}
                  </span>
                  <span className="text-xs uppercase tracking-[0.15em] font-mono text-gold opacity-90">Square Feet</span>
                </div>
                
                <p className="text-xs text-white/85 max-w-sm uppercase tracking-wide font-normal">
                  {selectedResidence.slides[activeModalSlide]?.areaText}
                </p>
              </div>
            </div>

            {/* Right details content pane */}
            <div className="md:col-span-5 p-8 sm:p-10 md:p-12 flex flex-col justify-between h-full bg-[#0c0c0c] border-t md:border-t-0 md:border-l border-white/10 overflow-y-auto">
              
              <div className="space-y-8">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B08D57] block mb-2 font-semibold">
                    RESIDENCE PORTAL
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-medium font-display uppercase tracking-wider text-white mb-4 animate-float-3 will-change-transform">
                    {selectedResidence.title}
                  </h2>
                  <div className="h-[1px] w-full bg-white/5" />
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                  {selectedResidence.description}
                </p>

                {/* Micro metrics */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-4 border border-bronze/10 rounded-none bg-card-surface/40">
                    <span className="text-[9px] uppercase tracking-widest text-[#B08D57] block font-mono mb-1">Terrace Level</span>
                    <span className="text-xs font-medium uppercase text-white font-display">{selectedResidence.id === 1 ? 'High Penthouse' : 'Integrated Garden'}</span>
                  </div>
                  <div className="p-4 border border-bronze/10 rounded-none bg-card-surface/40">
                    <span className="text-[9px] uppercase tracking-widest text-[#B08D57] block font-mono mb-1">Structural Frame</span>
                    <span className="text-xs font-medium uppercase text-white font-display">Steel &amp; Coastal Quartz</span>
                  </div>
                </div>

                {/* Slider Miniature list selection mechanism */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">
                    Select Interior Perspective ({selectedResidence.slides.length})
                  </span>
                  
                  <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-3 lg:grid-cols-6 gap-2">
                    {selectedResidence.slides.map((sl, index) => (
                      <button 
                        key={index}
                        onClick={() => setActiveModalSlide(index)}
                        className={`aspect-square rounded-none overflow-hidden border transition-all ${
                          index === activeModalSlide 
                            ? 'border-bronze scale-102 saturate-100 ring-1 ring-bronze/30' 
                            : 'border-white/10 saturate-50 hover:saturate-100 hover:border-bronze/30'
                        }`}
                      >
                        <img 
                          src={sl.thumb} 
                          alt={sl.label} 
                          className="w-full h-full object-cover select-none"
                        />
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal footer call to action */}
              <div className="pt-8 border-t border-white/5 mt-8 space-y-4">
                <a 
                  href="#book-a-visit" 
                  onClick={() => setSelectedResidence(null)}
                  className="w-full py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-sans font-semibold text-xs tracking-[0.18em] uppercase rounded-full transition-all duration-300 text-center block cursor-pointer"
                >
                  REQUEST PRIVATE TOUR
                </a>
                
                <button 
                  onClick={() => setSelectedResidence(null)}
                  className="w-full py-3.5 border border-white/25 text-white hover:bg-white/10 font-sans font-semibold text-xs tracking-[0.15em] uppercase rounded-full transition-all duration-300 cursor-pointer"
                >
                  Return to Overview
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
