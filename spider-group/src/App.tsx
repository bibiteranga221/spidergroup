/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Fingerprint,
  Coins,
  CreditCard,
  Users,
  Clock,
  ShieldCheck,
  Check,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  ArrowRight,
  Search,
  BookOpen,
  Layers,
  ChevronDown,
  Printer,
  ShieldAlert,
  HelpCircle
} from "lucide-react";
import { SOLUTIONS, PRODUCTS, TIMELINE, Product, Solution } from "./data";

// Animated counter component that triggers when inside view
function StatCounter({ target, suffix, title }: { target: number | string; suffix: string; title: string }) {
  const [count, setCount] = useState<number>(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    // Handle non-numeric stats like "24/7"
    if (typeof target === "string" || isNaN(Number(target))) {
      return;
    }

    const start = 0;
    const end = Number(target);
    const duration = 1500; // ms
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, target]);

  const displayVal = typeof target === "string" ? target : count;

  return (
    <div ref={elementRef} className="text-center p-6 border-r border-[#1C2940] last:border-r-0 md:border-r" id={`stat-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="font-display text-4xl lg:text-5xl font-extrabold text-spider-text mb-2 tracking-tight">
        {displayVal}
        <span className="text-spider-red">{suffix}</span>
      </div>
      <div className="font-sans text-xs lg:text-sm text-spider-muted uppercase tracking-wider font-medium">
        {title}
      </div>
    </div>
  );
}

// Vector Category Icon for product mock images
function ProductImage({ category, name }: { category: string; name: string }) {
  const getCategoryIcon = () => {
    switch (category) {
      case "Scanners de Chèques":
        return <Search className="text-spider-red w-12 h-12 stroke-[1.5]" />;
      case "Compteuses & Trieuses":
        return <Coins className="text-spider-red w-12 h-12 stroke-[1.5]" />;
      case "Accessoires & Consommables":
        return <Printer className="text-spider-red w-12 h-12 stroke-[1.5]" />;
      case "Détection":
        return <ShieldCheck className="text-spider-red w-12 h-12 stroke-[1.5]" />;
      default:
        return <Layers className="text-spider-red w-12 h-12 stroke-[1.5]" />;
    }
  };

  return (
    <div className="relative w-full h-[200px] bg-spider-bg-sec flex flex-col items-center justify-center p-4 overflow-hidden border-b border-spider-border group-hover:border-spider-red transition-colors duration-300">
      {/* Decorative Blueprint Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1C2940_1px,transparent_1px)] [background-size:16px_16px]" />
      
      {/* Hologram Circle */}
      <div className="relative z-10 w-20 h-20 rounded-full border border-spider-border bg-spider-bg flex items-center justify-center mb-3">
        <div className="absolute inset-0 rounded-full bg-spider-red/5 animate-ping opacity-75" />
        {getCategoryIcon()}
      </div>

      <div className="relative z-10 text-center px-4">
        <div className="font-display font-bold text-sm tracking-wider text-spider-text">
          {name}
        </div>
        <div className="font-sans text-[10px] uppercase text-spider-steel tracking-widest mt-1 font-medium">
          DÉTAIL DIAGRAMME PHYSIQUE UEMOA
        </div>
      </div>

      {/* Decorative Scanner Line */}
      <div className="absolute left-0 right-0 h-[1px] bg-spider-red/20 top-1/2 -translate-y-1/2 group-hover:animate-pulse" />
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Tous");
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Parallax coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Form State
  const [formState, setFormState] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    subject: "Demande de devis",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isGlowActive, setIsGlowActive] = useState(false);

  // References
  const contactFormSectionRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver for custom fade-in scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Initial trigger for Scroll Animations
    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    
    const elementObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            elementObserver.unobserve(entry.target); // Trigger only once
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    animatedElements.forEach((el) => {
      elementObserver.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      elementObserver.disconnect();
    };
  }, []);

  // Parallax Event Handler for the Spider Web background
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Normalize coordinates from -1 to 1
    const x = (clientX - width / 2) / (width / 2);
    const y = (clientY - height / 2) / (height / 2);

    setMousePos({ x, y });
  };

  // Helper mapping string to Lucide React Icons
  const renderSolutionIcon = (iconName: string) => {
    const styleString = "text-white w-6 h-6 stroke-[2]";
    switch (iconName) {
      case "fingerprint":
        return <Fingerprint className={styleString} />;
      case "coins":
        return <Coins className={styleString} />;
      case "credit-card":
        return <CreditCard className={styleString} />;
      case "users":
        return <Users className={styleString} />;
      case "clock":
        return <Clock className={styleString} />;
      case "shield-alert":
        return <ShieldCheck className={styleString} />;
      default:
        return <ShieldCheck className={styleString} />;
    }
  };

  // Trigger filling form when "Demander un devis" is clicked
  const handleRequestQuote = (prodName: string) => {
    setFormState((prev) => ({
      ...prev,
      subject: "Demande de devis",
      message: `Bonjour,\nJe souhaite recevoir un devis personnalisé pour le produit suivant : ${prodName}.\nMerci de me recontacter avec vos tarifs et délais applicables en Afrique de l'Ouest.`
    }));

    // Trigger form highlight animation
    setIsGlowActive(true);
    setTimeout(() => setIsGlowActive(false), 2000);

    // Scroll to contact form smoothly
    if (contactFormSectionRef.current) {
      contactFormSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API Submission
    setFormSubmitted(true);
    setTimeout(() => {
      // Clear inputs except backup feedback state
      setFormState({
        fullName: "",
        company: "",
        email: "",
        phone: "",
        subject: "Demande de devis",
        message: ""
      });
    }, 4000);
  };

  // Filters setup
  const tabs = ["Tous", "Compteuses & Trieuses", "Scanners de Chèques", "Accessoires & Consommables", "Détection"];

  const filteredProducts = activeTab === "Tous" 
    ? PRODUCTS 
    : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <div className="min-h-screen bg-spider-bg text-white font-sans flex flex-col" onMouseMove={handleMouseMove}>
      
      {/* 1. NAVBAR (Sticky & Premium Backdrop Filter) */}
      <nav 
        id="navbar-portal"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? "bg-[#0A0E1A]/95 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-spider-red/40" 
            : "bg-[#0A0E1A]/80 py-5 border-spider-border"
        } backdrop-blur-md`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          {/* Stylized display Logo */}
          <a href="#accueil" className="flex items-center space-x-2 focus:outline-none" id="nav-logo">
            <span className="font-display font-extrabold text-2xl tracking-tight text-white flex items-center">
              SP
              <span className="inline-block w-[3px] h-7 bg-spider-red mx-0.5 self-center"></span>
              DER
            </span>
            <span className="font-display tracking-[0.2em] text-xs text-spider-muted uppercase font-bold self-end mb-[3px] ml-1">
              Group
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#accueil" className="font-sans text-sm font-medium text-white hover:text-spider-red transition-colors duration-200">Accueil</a>
            <a href="#solutions" className="font-sans text-sm font-medium text-white hover:text-spider-red transition-colors duration-200">Solutions</a>
            <a href="#produits" className="font-sans text-sm font-medium text-white hover:text-spider-red transition-colors duration-200">Produits</a>
            <a href="#partenaires" className="font-sans text-sm font-medium text-white hover:text-spider-red transition-colors duration-200">Partenaires</a>
            <a href="#apropos" className="font-sans text-sm font-medium text-white hover:text-spider-red transition-colors duration-200">À Propos</a>
            <a href="#contact" className="font-sans text-sm font-medium text-white hover:text-spider-red transition-colors duration-200">Contact</a>
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center">
            <a 
              href="#contact" 
              className="bg-spider-red hover:bg-[#A60D23] text-white font-sans text-xs font-semibold uppercase tracking-wider py-2.5 px-6 transition-all duration-300 shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
              style={{ borderRadius: "2px" }}
              id="cta-nav-button"
            >
              Nous Contacter
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button 
            type="button" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 focus:outline-none"
            aria-label="Toggle navigation menu"
            id="mobile-menu-burger"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu container */}
        {mobileMenuOpen && (
          <div 
            id="mobile-drawer"
            className="md:hidden absolute top-full left-0 w-full bg-[#0A0E1A] border-b border-spider-border py-6 px-6 shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex flex-col space-y-4"
          >
            <a 
              href="#accueil" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-base font-semibold text-white border-b border-spider-border/30 pb-2"
            >
              Accueil
            </a>
            <a 
              href="#solutions" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-base font-semibold text-white border-b border-spider-border/30 pb-2"
            >
              Solutions
            </a>
            <a 
              href="#produits" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-base font-semibold text-white border-b border-spider-border/30 pb-2"
            >
              Produits
            </a>
            <a 
              href="#partenaires" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-base font-semibold text-white border-b border-spider-border/30 pb-2"
            >
              Partenaires
            </a>
            <a 
              href="#apropos" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-base font-semibold text-white border-b border-spider-border/30 pb-2"
            >
              À Propos
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-base font-semibold text-[#A8B2C4] pb-2"
            >
              Contact
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="bg-spider-red text-center text-white py-3 font-sans text-sm font-bold uppercase tracking-widest block"
              style={{ borderRadius: "2px" }}
            >
              NOUS CONTACTER
            </a>
          </div>
        )}
      </nav>

      {/* Spacer to push content down past fixed navbar */}
      <div className="pt-20"></div>

      {/* 2. HERO SECTION */}
      <section 
        id="accueil" 
        className="relative min-h-[85vh] flex flex-col justify-between overflow-hidden py-16 px-6 lg:px-8 border-b border-spider-border"
      >
        {/* Parallax mathematical Spiderweb SVG background */}
        <div 
          className="absolute inset-0 pointer-events-none transition-transform duration-500 ease-out z-0 flex items-center justify-center"
          style={{
            transform: `translate3d(${mousePos.x * -12}px, ${mousePos.y * -12}px, 0)`,
          }}
        >
          {/* SVG representation of highly high-tech spider network mesh */}
          <svg className="w-[120%] h-[120%] opacity-[0.06] text-white" viewBox="0 0 1000 1000" fill="none" stroke="currentColor" strokeWidth="1.2">
            {/* Concentric polygons representing the web */}
            <polygon points="500,200 760,350 760,650 500,800 240,650 240,350" />
            <polygon points="500,300 690,410 690,590 500,700 310,590 310,410" />
            <polygon points="500,400 620,470 620,530 500,600 380,530 380,470" />
            
            {/* Radial Support Lines */}
            <line x1="500" y1="500" x2="500" y2="100" />
            <line x1="500" y1="500" x2="846" y2="300" />
            <line x1="500" y1="500" x2="846" y2="700" />
            <line x1="500" y1="500" x2="500" y2="900" />
            <line x1="500" y1="500" x2="154" y2="700" />
            <line x1="500" y1="500" x2="154" y2="300" />

            {/* Additional complex geometric grid linkages */}
            <path d="M500,200 L690,410 M760,350 L690,590 M760,650 L500,700 M500,800 L310,590 M240,650 L310,410 M240,350 L500,300" />
            <circle cx="500" cy="500" r="10" fill="currentColor" className="text-spider-red" />
          </svg>
        </div>

        {/* Ambient background glow gradient */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-spider-steel/10 rounded-full blur-[140px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto w-full relative z-10 flex-grow flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-8 space-y-8 text-left">
              {/* Regional subtitle pill */}
              <div 
                className="inline-flex items-center space-x-2 bg-spider-steel/20 border border-spider-steel/55 py-1 px-3 text-[11px] font-sans font-bold uppercase tracking-widest text-[#B3C3DB]"
                style={{ borderRadius: "2px" }}
              >
                <span className="w-1.5 h-1.5 bg-spider-red rounded-full" />
                <span>DAKAR, SÉNÉGAL — AFRIQUE DE L'OUEST</span>
              </div>

              {/* Spectacular Typography Header */}
              <h1 className="font-display font-extrabold text-white leading-[1.1] tracking-tight text-4xl sm:text-5xl lg:text-7xl">
                Solutions Technologiques <br className="hidden lg:inline" />
                de <span className="text-spider-red">Sécurité</span> & d'Entreprise
              </h1>

              {/* Clean Explanatory Subparagraph */}
              <p className="font-sans text-spider-muted text-base sm:text-lg max-w-2xl leading-relaxed">
                SPIDER Group déploie des solutions intégrées pour les banques, institutions financières et entreprises en Afrique de l'Ouest. Depuis Dakar, nous automatisons et sécurisons vos flux sensibles.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <a 
                  href="#solutions" 
                  className="bg-spider-red hover:bg-[#A60D23] text-white text-center font-sans text-xs font-bold uppercase tracking-widest py-4 px-8 transition-colors duration-300"
                  style={{ borderRadius: "2px" }}
                  id="hero-primary-cta"
                >
                  Découvrir nos solutions
                </a>
                <a 
                  href="#contact" 
                  className="border border-white hover:border-spider-red hover:text-spider-red text-white text-center font-sans text-xs font-bold uppercase tracking-widest py-4 px-8 transition-all duration-300"
                  style={{ borderRadius: "2px" }}
                  id="hero-secondary-cta"
                >
                  Nous contacter
                </a>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-4 hidden lg:block relative">
              <div className="bg-spider-card/90 border border-spider-border p-8 relative shadow-2xl overflow-hidden">
                {/* Visual red left strip */}
                <div className="absolute top-0 left-0 w-1 h-full bg-spider-red" />
                
                {/* Subtle web animation element overlay */}
                <div className="absolute top-4 right-4 text-spider-steel opacity-30">
                  <Fingerprint size={80} strokeWidth={1} />
                </div>

                <div className="space-y-6">
                  <div className="font-display font-bold text-xs uppercase tracking-widest text-spider-red">
                    ÉQUIPEMENTIER AGRÉÉ
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white">
                    Optimisation Monétique & Traitement Fiduciaire
                  </h3>
                  <div className="h-[1px] bg-spider-border w-2/3" />
                  <p className="text-xs text-spider-muted leading-relaxed">
                    Nous fournissons aux institutions bancaires de premier plan de l'UEMOA des compteuses, trieuses de billets certifiées BCEAO ainsi que des solutions d'accès biométrique.
                  </p>
                  
                  {/* Decorative digital status logs to represent the enterprise tech theme natively */}
                  <div className="bg-spider-bg-sec p-4 text-[10px] space-y-2 border border-spider-border font-mono text-spider-steel">
                    <div>SYSTEM: ACTIVE [WEST_AFRICA_GRID]</div>
                    <div>DISTRIBUTION: MAGNER CO. OFFICIAL</div>
                    <div>SLA ASSURED: UP TO 24HR PART REPLACEMENT</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer / Info Indicators bottom of HERO */}
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-12 mt-auto flex flex-col md:flex-row justify-between items-start md:items-center border-t border-spider-border/30">
          <div className="flex items-center space-x-3 mb-4 md:mb-0 bg-spider-card border border-spider-border py-2 px-4">
            <span className="block w-2.5 h-2.5 bg-spider-red animate-pulse-slow font-sans" />
            <span className="font-sans font-semibold text-xs tracking-wide text-white uppercase">
              Partenaire Officiel — Magner International Afrique de l'Ouest
            </span>
          </div>
          <span className="font-mono text-[10px] text-spider-steel tracking-widest uppercase">
            REGULATORY COMPLIANT BCEAO / SECURE HARDWARE
          </span>
        </div>
      </section>

      {/* 2.1 STATS STRIP (Directly separated with a red top-line) */}
      <div className="relative bg-spider-bg-sec border-t-2 border-spider-red z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-0 py-2">
          <StatCounter target={15} suffix="+" title="Années d'expérience" />
          <StatCounter target={200} suffix="+" title="Clients actifs" />
          <StatCounter target={10} suffix="+" title="Solutions déployées" />
          <StatCounter target="24/7" suffix="" title="Support technique" />
        </div>
      </div>

      {/* 3. SECTION : NOS SOLUTIONS */}
      <section 
        id="solutions" 
        className="py-24 px-6 lg:px-8 bg-spider-bg border-b border-spider-border relative"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="max-w-3xl text-left mb-16 animate-on-scroll">
            <div className="inline-block bg-spider-red w-8 h-[2px] mb-4" />
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
              Ce que nous faisons
            </h2>
            <p className="font-sans text-spider-muted text-base sm:text-lg leading-relaxed">
              Des solutions clés en main pour sécuriser, automatiser et optimiser vos opérations financières et d'entreprise.
            </p>
          </div>

          {/* Grille des 6 solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map((sol) => (
              <div 
                key={sol.id}
                className="bg-spider-card border border-spider-border p-8 group transition-all duration-300 hover:border-spider-red hover:shadow-[0_4px_25px_rgba(200,16,46,0.15)] flex flex-col justify-between animate-on-scroll"
                id={`sol-card-${sol.id}`}
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-12 h-12 bg-spider-red flex items-center justify-center rounded-full mb-6 shadow-md transition-transform duration-300 group-hover:scale-105">
                    {renderSolutionIcon(sol.iconName)}
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-4 group-hover:text-spider-red transition-colors duration-200">
                    {sol.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-spider-muted leading-relaxed">
                    {sol.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-spider-border flex items-center justify-between text-xs font-sans font-bold uppercase tracking-wider text-spider-steel group-hover:text-spider-red transition-colors duration-300">
                  <span>En savoir plus</span>
                  <ArrowRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. SECTION : POURQUOI SPIDER GROUP */}
      <section 
        id="pourquoi" 
        className="py-24 px-6 lg:px-8 bg-spider-bg-sec border-b border-spider-border"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column (Core Arguments) */}
            <div className="lg:col-span-7 space-y-8 text-left animate-on-scroll">
              <div className="inline-block bg-spider-red w-8 h-[2px] mb-4" />
              
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                La Confiance des Leaders Financiers
              </h2>
              
              <p className="font-sans text-spider-muted text-base leading-relaxed">
                Notre engagement envers l'excellence technique et le respect scrupuleux des normes des banques centrales nous positionne comme le premier partenaire hardware fiduciaire d'Afrique de l'Ouest.
              </p>

              {/* 4 Points forts lists with checkboxes */}
              <div className="space-y-6 pt-4">
                <div className="flex items-start">
                  <div className="w-5 h-5 bg-spider-red flex items-center justify-center mr-3 mt-1 rounded-full">
                    <Check size={12} className="text-white font-extrabold" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Expertise certifiée</h4>
                    <p className="font-sans text-xs text-spider-muted mt-1 leading-relaxed">Équipe hautement qualifiée en nouvelles technologies de l'information, ingénierie informatique et télécommunications internationales.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-5 h-5 bg-spider-red flex items-center justify-center mr-3 mt-1 rounded-full">
                    <Check size={12} className="text-white font-extrabold" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Partenaire Magner International</h4>
                    <p className="font-sans text-xs text-spider-muted mt-1 leading-relaxed">Représentants officiels certifiés pour la distribution de tout le catalogue et l'entretien en Afrique de l'Ouest des compteuses-trieuses.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-5 h-5 bg-spider-red flex items-center justify-center mr-3 mt-1 rounded-full">
                    <Check size={12} className="text-white font-extrabold" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Solutions sur mesure</h4>
                    <p className="font-sans text-xs text-spider-muted mt-1 leading-relaxed">Respect absolu des cahiers des charges et garantie de continuité de service via une équipe de support réactive.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-5 h-5 bg-spider-red flex items-center justify-center mr-3 mt-1 rounded-full">
                    <Check size={12} className="text-white font-extrabold" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Agence IATA certifiée</h4>
                    <p className="font-sans text-xs text-spider-muted mt-1 leading-relaxed">Structure professionnelle réglementée complémentaire garantissant des processus administratifs solides.</p>
                  </div>
                </div>
              </div>

              {/* Call to action button */}
              <div className="pt-4">
                <a 
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-spider-red hover:text-white font-sans text-xs font-extrabold uppercase tracking-widest group transition-colors duration-200"
                >
                  <span>Demander un devis personnalisé</span>
                  <ArrowRight size={14} className="transform transition-transform duration-200 group-hover:translate-x-1.5" />
                </a>
              </div>
            </div>

            {/* Right Column (Visual dark panel with red border left) */}
            <div className="lg:col-span-5 animate-on-scroll">
              <div className="bg-spider-card border border-spider-border p-8 relative shadow-xl">
                {/* Accent line left */}
                <div className="absolute top-0 left-0 w-1 h-full bg-spider-red" />
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-spider-border">
                    <span className="font-display font-extrabold text-sm tracking-widest text-white">SPIDER GROUP SR</span>
                    <span className="font-mono text-[9px] text-spider-steel">DAKAR HQ</span>
                  </div>

                  <div>
                    <div className="text-[10px] text-spider-steel font-mono uppercase tracking-widest mb-1">Siége Central :</div>
                    <p className="font-sans text-sm text-white font-medium">Dakar, République du Sénégal</p>
                  </div>

                  <div>
                    <div className="text-[10px] text-spider-steel font-mono uppercase tracking-widest mb-1">Secteurs officiels couverts :</div>
                    <ul className="text-xs text-spider-muted space-y-1">
                      <li className="flex items-center"><span className="w-1.5 h-1.5 bg-spider-red mr-2" /> Institutions Financières & Banques</li>
                      <li className="flex items-center"><span className="w-1.5 h-1.5 bg-spider-red mr-2" /> Administrations Publiques & Ministères</li>
                      <li className="flex items-center"><span className="w-1.5 h-1.5 bg-spider-red mr-2" /> Grandes Entreprises Industrielles</li>
                      <li className="flex items-center"><span className="w-1.5 h-1.5 bg-spider-red mr-2" /> Acteurs du Commerce & Distribution</li>
                    </ul>
                  </div>

                  <div>
                    <div className="text-[10px] text-spider-steel font-mono uppercase tracking-widest mb-1">Zone d'intervention directe :</div>
                    <p className="font-sans text-xs text-spider-muted leading-relaxed pb-2">
                       Sénégal, Côte d'Ivoire, Mali, Burkina Faso, Togo, Bénin, Guinée Bissau, Niger et pays de la zone Ouest Africaine.
                    </p>
                    <span className="bg-spider-steel/10 text-xs text-[#B3C3DB] py-1 px-3 border border-spider-steel/40 font-mono font-bold uppercase tracking-wider inline-block">
                      DÉPLOIEMENT SOUS 48H POSSIBLE
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. SECTION : CATALOGUE PRODUITS */}
      <section 
        id="produits" 
        className="py-24 px-6 lg:px-8 bg-spider-bg border-b border-spider-border"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="max-w-3xl text-left mb-12 animate-on-scroll">
            <div className="inline-block bg-spider-red w-8 h-[2px] mb-4" />
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
              Nos Produits
            </h2>
            <p className="font-sans text-spider-muted text-base sm:text-lg leading-relaxed">
              Une gamme complète d'équipements fiduciaires certifiés et de consommables de rechange pour assurer la continuité opérationnelle de vos guichets.
            </p>
          </div>

          {/* Categories Tab selector (Fully responsive block) */}
          <div className="mb-12 border-b border-spider-border overflow-x-auto overflow-y-hidden flex whitespace-nowrap scrollbar-none animate-on-scroll" style={{ borderRadius: "0px" }}>
            <div className="flex space-x-8 pb-[1px]" style={{ borderRadius: "0px" }}>
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 text-xs uppercase tracking-widest font-bold font-sans border-b-2 transition-all duration-300 focus:outline-none ${
                    activeTab === tab 
                      ? "border-spider-red text-spider-red bg-transparent" 
                      : "border-transparent text-spider-muted hover:text-white bg-transparent"
                  }`}
                  style={{ borderRadius: "0px" }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div id="grid-produits" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500">
            {filteredProducts.map((prod) => (
              <div 
                key={prod.id}
                className="bg-spider-card border border-spider-border overflow-hidden group flex flex-col justify-between transition-transform duration-300 hover:border-spider-red shadow-lg animate-on-scroll"
                id={`product-${prod.id}`}
              >
                <div>
                  {/* Image Zone representation as glowing vector diagrams */}
                  <div className="relative">
                    <ProductImage category={prod.category} name={prod.name} />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-spider-red text-white text-[10px] font-sans font-extrabold tracking-widest py-1 px-3 uppercase" style={{ borderRadius: "2px" }}>
                        {prod.badge}
                      </span>
                    </div>
                  </div>

                  {/* Header info */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-spider-red transition-colors duration-200">
                      {prod.name}
                    </h3>
                    <p className="font-sans text-xs text-spider-muted leading-relaxed h-[68px] overflow-hidden">
                      {prod.description}
                    </p>
                  </div>
                </div>

                {/* Card Button */}
                <div className="p-6 pt-0">
                  <button 
                    onClick={() => handleRequestQuote(prod.name)}
                    className="w-full border border-spider-red hover:bg-spider-red text-white text-center font-sans text-xs font-bold uppercase tracking-widest py-3 transition-colors duration-300"
                    style={{ borderRadius: "2px" }}
                  >
                    Demander un devis
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Catalog help action box */}
          <div className="mt-16 bg-[#0F1629] border border-[#1C2940] p-8 text-center max-w-4xl mx-auto space-y-6 animate-on-scroll">
            <p className="font-sans text-sm md:text-base text-spider-muted leading-relaxed max-w-2xl mx-auto">
              Vous ne trouvez pas ce que vous cherchez ? Contactez-nous pour toute demande spécifique d'équipement fiduciaire ou de pièces détachées d'origine manufacturière.
            </p>
            <a 
              href="#contact"
              onClick={() => {
                setFormState(prev => ({
                  ...prev,
                  subject: "Autre",
                  message: "Bonjour, je sollicite un équipement / accessoire spécifique non listé dans le catalogue public : "
                }));
                setIsGlowActive(true);
                setTimeout(() => setIsGlowActive(false), 2000);
              }}
              className="inline-flex items-center space-x-2 border border-spider-red hover:bg-spider-red py-3 px-8 text-xs font-extrabold uppercase tracking-widest text-white transition-colors duration-300"
              style={{ borderRadius: "2px" }}
            >
              <span>Contacter l'équipe financière</span>
              <ArrowRight size={14} />
            </a>
          </div>

        </div>
      </section>

      {/* 6. SECTION : PARTENAIRES & CERTIFICATIONS */}
      <section 
        id="partenaires" 
        className="py-24 px-6 lg:px-8 bg-spider-bg-sec border-b border-spider-border"
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="max-w-3xl text-left mb-16 animate-on-scroll">
            <div className="inline-block bg-spider-red w-8 h-[2px] mb-4" />
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
              Partenaires de Confiance
            </h2>
            <p className="font-sans text-spider-muted text-base leading-relaxed">
              Nous collaborons étroitement avec les leaders mondiaux de la monétique pour garantir la conformité et la robustesse de vos guichets.
            </p>
          </div>

          {/* Central Featured Partner box - MAGNER INTERNATIONAL */}
          <div className="bg-spider-card border-t-4 border-t-spider-red border-x border-b border-spider-border p-8 md:p-12 max-w-4xl mx-auto shadow-2xl relative overflow-hidden mb-16 animate-on-scroll">
            {/* Visual Red Glowing Node */}
            <div className="absolute top-4 right-4 text-xs font-mono text-spider-red tracking-widest font-bold">
              WEST AFRICA EXCLUSIVE RESELLER
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-spider-border pb-6 md:pb-0 md:pr-8 flex flex-col justify-center">
                <div className="font-display font-extrabold text-xl tracking-tight text-white mb-2">
                  MAGNER <span className="text-spider-red">INTERNATIONAL</span>
                </div>
                <div className="font-sans text-[10px] text-spider-muted tracking-widest uppercase font-bold">
                  Partenaire Officiel Afrique de l'Ouest
                </div>
              </div>
              
              <div className="md:col-span-8 space-y-4">
                <p className="font-sans text-sm text-spider-muted leading-relaxed">
                  Magner International est le leader mondial reconnu dans la conception de machines de comptage simple et de tri de billets multi-devises. SPIDER Group est son distributeur, intégrateur et service technique agréé dans la zone d'Afrique de l'Ouest.
                </p>
                <a 
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-xs font-sans font-bold uppercase tracking-widest text-spider-red hover:text-white transition-colors duration-200"
                >
                  <span>Demander une documentation technique</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Grayscale Generic Trust Indicators below */}
          <div className="pt-8 border-t border-spider-border/30 animate-on-scroll">
            <div className="text-center mb-8">
              <span className="font-mono text-[9px] uppercase tracking-widest text-spider-steel font-medium">Secteurs & Partenaires Institutionnels</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 items-center justify-items-center opacity-40">
              <span className="font-display font-extrabold text-sm tracking-widest text-[#FFFFFF]">SECTOR BANQUES</span>
              <span className="font-display font-extrabold text-sm tracking-widest text-[#FFFFFF]">SYS SÉCURITÉ</span>
              <span className="font-display font-extrabold text-sm tracking-widest text-[#FFFFFF]">CORE TELECOM</span>
              <span className="font-display font-extrabold text-sm tracking-widest text-[#FFFFFF]">SYS FINANCE</span>
              <span className="font-display font-extrabold text-sm tracking-widest text-[#FFFFFF]">ZONE INDUSTRIE</span>
            </div>
          </div>

        </div>
      </section>

      {/* 7. SECTION : À PROPOS */}
      <section 
        id="apropos" 
        className="py-24 px-6 lg:px-8 bg-spider-bg border-b border-spider-border"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            
            {/* Left Header */}
            <div className="lg:col-span-5 text-left animate-on-scroll">
              <div className="inline-block bg-spider-red w-8 h-[2px] mb-4" />
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight mb-2">
                SPIDER Group
              </h2>
              <div className="font-display text-sm tracking-widest text-spider-red uppercase font-semibold mb-6">
                Une vision, des solutions
              </div>
              <p className="font-sans text-sm text-[#FFFFFF] bg-spider-card border-l-2 border-spider-red p-4 leading-relaxed font-semibold">
                Depuis notre création, notre mission est d'accompagner de façon pérenne les entreprises et institutions financières d'Afrique de l'Ouest avec un niveau de rigueur technique absolu.
              </p>
            </div>

            {/* Right Text Blocks */}
            <div className="lg:col-span-7 space-y-6 text-left text-sm text-spider-muted animate-on-scroll">
              <p className="leading-relaxed">
                SPIDER Group est une société sénégalaise dotée de ressources humaines hautement qualifiées dans les domaines des nouvelles technologies de l'information, de la communication et des systèmes de sécurité d'entreprise. Nous opérons en étroite synergie avec des ingénieurs de premier plan pour adapter chaque équipement aux rudes contraintes environnementales et fiduciaires ouest-africaines. Nous gérons également une branche d'agence de voyage certifiée IATA.
              </p>
              <p className="leading-relaxed">
                Notre engagement est total concernant le respect des cahiers de charges des banques centrales, la formation opérationnelle de vos équipes de caisse aux nouveaux capteurs de contrefaçon, et l'acheminement de pièces de maintenance sous astreinte rigoureuse.
              </p>
              
              {/* Bullet details */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-white uppercase font-bold">
                <div className="flex items-center space-x-2"><Check size={14} className="text-spider-red" /><span>Satisfaction client garantie</span></div>
                <div className="flex items-center space-x-2"><Check size={14} className="text-spider-red" /><span>Délais logistiques maîtrisés</span></div>
                <div className="flex items-center space-x-2"><Check size={14} className="text-spider-red" /><span>Service après-vente sénégalais</span></div>
                <div className="flex items-center space-x-2"><Check size={14} className="text-spider-red" /><span>Formations certifiées des caissiers</span></div>
              </div>
            </div>

          </div>

          {/* Timeline of accomplishments (3 Milestones Horizontal Grid) */}
          <div className="mt-20 pt-12 border-t border-spider-border animate-on-scroll">
            <div className="text-center mb-12">
              <span className="font-mono text-[9px] uppercase tracking-widest text-spider-steel">Repères Historiques Stratégiques</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TIMELINE.map((step, i) => (
                <div key={i} className="relative bg-spider-card border border-spider-border p-6 text-left">
                  {/* Decorative timeline node icon wrapper */}
                  <div className="absolute -top-3 left-6 bg-spider-red text-white py-1 px-3 text-[10px] font-sans font-extrabold uppercase tracking-widest" style={{ borderRadius: "2px" }}>
                    {step.year}
                  </div>
                  
                  <div className="pt-4">
                    <h4 className="font-display font-bold text-base text-white uppercase mb-1">
                      {step.title}
                    </h4>
                    <span className="text-xs text-spider-steel font-semibold block mb-4">
                      {step.subtitle}
                    </span>
                    <p className="font-sans text-xs text-spider-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 8. SECTION : CONTACT (Interactive contact form + metadata coordinates) */}
      <section 
        id="contact" 
        className="py-24 px-6 lg:px-8 bg-spider-bg-sec border-b border-spider-border relative"
        ref={contactFormSectionRef}
      >
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="max-w-3xl text-left mb-16 animate-on-scroll">
            <div className="inline-block bg-spider-red w-8 h-[2px] mb-4" />
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4">
              Travaillons Ensemble
            </h2>
            <p className="font-sans text-spider-muted text-base sm:text-lg leading-relaxed">
              Planifiez une démonstration technique de nos trieuses de billets ou demandez un devis personnalisé pour vos agences.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Interactive Form Card */}
            <div className={`lg:col-span-7 bg-spider-card border p-8 shadow-xl transition-all duration-1000 animate-on-scroll ${
              isGlowActive ? "border-spider-red shadow-[0_0_25px_rgba(200,16,46,0.3)] scale-[1.01]" : "border-spider-border"
            }`}>
              
              {formSubmitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-spider-red/20 text-spider-red rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck size={40} />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white uppercase tracking-wider">
                    Demande de devis transmise
                  </h3>
                  <div className="font-mono text-xs text-spider-steel max-w-md mx-auto leading-relaxed">
                    Transaction ID: SP-LOG-{(Math.random() * 10000).toFixed(0)} <br />
                    Votre requête a été indexée par la direction commerciale SPIDER Group à Dakar. Un account manager prendra contact sous 4 heures ouvrables.
                  </div>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="border border-spider-red hover:bg-spider-red text-white font-sans text-xs font-bold uppercase tracking-wider py-2 px-6 transition-colors duration-200"
                    style={{ borderRadius: "2px" }}
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Nom complet</label>
                      <input 
                        type="text" 
                        required
                        value={formState.fullName}
                        onChange={(e) => setFormState({...formState, fullName: e.target.value})}
                        placeholder="Ex: Amadou DIOP"
                        className="w-full bg-[#0A0E1A] border border-spider-border text-white text-sm py-3 px-4 focus:outline-none focus:border-spider-red focus:ring-1 focus:ring-spider-red transition-all"
                        style={{ borderRadius: "2px" }}
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Société / Institution</label>
                      <input 
                        type="text" 
                        required
                        value={formState.company}
                        onChange={(e) => setFormState({...formState, company: e.target.value})}
                        placeholder="Ex: Banque Centrale UEMOA"
                        className="w-full bg-[#0A0E1A] border border-spider-border text-white text-sm py-3 px-4 focus:outline-none focus:border-spider-red focus:ring-1 focus:ring-spider-red transition-all"
                        style={{ borderRadius: "2px" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Email professionnel</label>
                      <input 
                        type="email" 
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        placeholder="Ex: contact@banque.sn"
                        className="w-full bg-[#0A0E1A] border border-spider-border text-white text-sm py-3 px-4 focus:outline-none focus:border-spider-red focus:ring-1 focus:ring-spider-red transition-all"
                        style={{ borderRadius: "2px" }}
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Téléphone (avec indicatif)</label>
                      <input 
                        type="tel" 
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({...formState, phone: e.target.value})}
                        placeholder="Ex: +221 77 000 00 00"
                        className="w-full bg-[#0A0E1A] border border-spider-border text-white text-sm py-3 px-4 focus:outline-none focus:border-spider-red focus:ring-1 focus:ring-spider-red transition-all"
                        style={{ borderRadius: "2px" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Sujet de la demande</label>
                    <select 
                      value={formState.subject}
                      onChange={(e) => setFormState({...formState, subject: e.target.value})}
                      className="w-full bg-[#0A0E1A] border border-spider-border text-white text-sm py-3 px-4 focus:outline-none focus:border-spider-red focus:ring-1 focus:ring-spider-red transition-all"
                      style={{ borderRadius: "2px" }}
                    >
                      <option value="Demande de devis">Demande de devis bancaire</option>
                      <option value="Démonstration produit">Démonstration produit (Dakar HQ)</option>
                      <option value="Partenariat">Partenariat régional</option>
                      <option value="Support technique">Support technique / Entretien Magner</option>
                      <option value="Autre">Autre demande d'équipement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Message détaillé</label>
                    <textarea 
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      placeholder="Décrivez précisément votre parc ou le volume fiduciaire quotidien à trier..."
                      className="w-full bg-[#0A0E1A] border border-spider-border text-white text-sm py-3 px-4 focus:outline-none focus:border-spider-red focus:ring-1 focus:ring-spider-red transition-all"
                      style={{ borderRadius: "2px" }}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-spider-red hover:bg-[#A60D23] text-white text-center font-sans text-xs font-bold uppercase tracking-wider py-4 cursor-pointer transition-colors duration-300"
                    style={{ borderRadius: "2px" }}
                  >
                    ENVOYER LA DEMANDE
                  </button>
                </form>
              )}
            </div>

            {/* Offline Contact Meta details */}
            <div className="lg:col-span-5 space-y-8 text-left animate-on-scroll">
              
              <div className="bg-spider-card border border-spider-border p-8 space-y-8">
                
                {/* 1. Address block */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border border-spider-border bg-spider-bg flex items-center justify-center text-spider-red mt-0.5 rounded-full shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-widest text-spider-steel mb-1">Adresse</h4>
                    <p className="font-sans text-sm text-white font-medium leading-relaxed">
                      Dakar, République du Sénégal <br />
                      Afrique de l'Ouest
                    </p>
                  </div>
                </div>

                {/* 2. Phone block */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border border-spider-border bg-spider-bg flex items-center justify-center text-spider-red mt-0.5 rounded-full shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-widest text-spider-steel mb-1">Téléphone</h4>
                    <p className="font-sans text-sm text-white font-medium">
                      +221 77 568 25 14
                    </p>
                    <span className="text-[10px] text-spider-steel underline">Ligne directe Magner Afrique</span>
                  </div>
                </div>

                {/* 3. Email block */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border border-spider-border bg-spider-bg flex items-center justify-center text-spider-red mt-0.5 rounded-full shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-widest text-spider-steel mb-1">Email professionnel</h4>
                    <a href="mailto:contact@spidergroup.sn" className="font-sans text-sm text-white font-medium break-all hover:text-spider-red transition-colors">
                      contact@spidergroup.sn
                    </a>
                  </div>
                </div>

                {/* 4. Availability block */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border border-spider-border bg-spider-bg flex items-center justify-center text-spider-red mt-0.5 rounded-full shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-widest text-spider-steel mb-1">Disponibilité</h4>
                    <p className="font-sans text-xs text-spider-muted leading-relaxed">
                      Lundi – Vendredi : 8h00 – 18h00 <br />
                      Samedi : 9h00 – 13h00 <br />
                      <strong className="text-white">Support 24/7 disponible sous astreinte</strong>
                    </p>
                  </div>
                </div>

              </div>

              {/* Dakar Legal Regulatory compliant note */}
              <div className="bg-spider-steel/10 border border-spider-steel/50 p-6">
                <span className="block font-mono text-[9px] uppercase tracking-widest text-[#B3C3DB] font-bold mb-2">Conformité Rapprochement UEMOA</span>
                <p className="font-sans text-xs text-spider-muted leading-relaxed">
                  Tous les équipements monétiques distribués par SPIDER Group intègrent les dernières mises à jour logicielles de détection de faux billets validées par les protocoles de la Banque Centrale de l'Afrique de l'Ouest (BCEAO).
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-spider-bg-darker border-t-2 border-spider-red mt-auto">
        
        {/* 4-column master matrix layout */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-left">
          
          {/* Column 1 - Logo & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-display font-extrabold text-2xl tracking-tight text-white flex items-center">
              SP
              <span className="inline-block w-[3px] h-7 bg-spider-red mx-0.5 self-center"></span>
              DER
            </span>
            <p className="font-sans text-xs text-spider-muted leading-relaxed max-w-sm">
              Solutions Technologiques de Sécurité & d'Entreprise. Équipementier agréé de référence pour l'Afrique de l'Ouest.
            </p>
            <div className="text-[10px] font-mono text-spider-steel">
              Dakar, Sénégal — Zone UEMOA
            </div>
          </div>

          {/* Column 2 - Products list links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#FFFFFF]">Équipements</h4>
            <ul className="space-y-2 text-xs text-spider-muted font-sans">
              <li><a href="#produits" onClick={() => setActiveTab("Scanners de Chèques")} className="hover:text-spider-red transition-colors">Scanner de Chèques TS240</a></li>
              <li><a href="#produits" onClick={() => setActiveTab("Scanners de Chèques")} className="hover:text-spider-red transition-colors">Scanner SC8220</a></li>
              <li><a href="#produits" onClick={() => setActiveTab("Compteuses & Trieuses")} className="hover:text-spider-red transition-colors">Magner 100 Plus</a></li>
              <li><a href="#produits" onClick={() => setActiveTab("Compteuses & Trieuses")} className="hover:text-spider-red transition-colors">Magner 125</a></li>
              <li><a href="#produits" onClick={() => setActiveTab("Compteuses & Trieuses")} className="hover:text-spider-red transition-colors">Magner 75</a></li>
              <li><a href="#produits" onClick={() => setActiveTab("Compteuses & Trieuses")} className="hover:text-spider-red transition-colors">AT500</a></li>
              <li><a href="#produits" onClick={() => setActiveTab("Détection")} className="hover:text-spider-red transition-colors">Détecteur de Faux Billets</a></li>
            </ul>
          </div>

          {/* Column 3 - Corporate Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#FFFFFF]">Entreprise</h4>
            <ul className="space-y-2 text-xs text-spider-muted font-sans font-medium">
              <li><a href="#apropos" className="hover:text-spider-red transition-colors">À Propos</a></li>
              <li><a href="#partenaires" className="hover:text-spider-red transition-colors">Partenaires</a></li>
              <li><a href="#solutions" className="hover:text-spider-red transition-colors">Certifications</a></li>
              <li><a href="#contact" className="hover:text-spider-red transition-colors">Carrières</a></li>
              <li><a href="#contact" className="hover:text-spider-red transition-colors">Actualités</a></li>
            </ul>
          </div>

          {/* Column 4 - Direct Coordinates info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#FFFFFF]">Contact Direct</h4>
            <p className="font-sans text-xs text-spider-muted leading-relaxed">
              Dakar, République du Sénégal <br />
              contact@spidergroup.sn <br />
              +221 77 568 25 14
            </p>
          </div>

        </div>

        {/* Bottom copyright segment bar */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 border-t border-spider-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-spider-muted font-mono tracking-wide">
          <div>
            © 2024 SPIDER Group. Tous droits réservés.
          </div>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#accueil" className="hover:text-spider-red transition-colors">Dakar HQ</a>
            <a href="#contact" className="hover:text-spider-red transition-colors">Politique de confidentialité</a>
          </div>
        </div>

      </footer>

    </div>
  );
}
