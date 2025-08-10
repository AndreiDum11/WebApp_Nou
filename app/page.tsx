"use client";

import React, { useState, useEffect, useRef } from 'react';

// Simple icon components to replace lucide-react
const ChevronDown = () => <span>▼</span>;
const ChevronUp = () => <span>▲</span>;
const MapPin = () => <span>📍</span>;
const Phone = () => <span>📞</span>;
const Mail = () => <span>📧</span>;
const Clock = () => <span>⏰</span>;
const Menu = () => <span>☰</span>;
const X = () => <span>✕</span>;

interface ClickCount {
  [key: string]: number;
}

const PlanetaJoc: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('#home');
  const [clickCount, setClickCount] = useState<ClickCount>({});
  const [showMessage, setShowMessage] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Ensure component is mounted before accessing DOM
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Scroll progress tracking
  useEffect(() => {
    if (!isMounted) return;

    const handleScroll = (): void => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.offsetHeight - window.innerHeight;
      const progress = Math.min((scrollTop / docHeight) * 100, 100);
      setScrollProgress(progress);

      // Update active section
      const sections = ['home', 'features', 'about', 'services', 'pricing', 'contact'];
      const current = sections.find((section: string) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(`#${current}`);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // init on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMounted]);

  // Intersection Observer for animations
  useEffect(() => {
    if (!isMounted || typeof window === 'undefined') return;

    if ('IntersectionObserver' in window) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-fade-in');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      // Small delay to ensure DOM is ready
      setTimeout(() => {
        const elements = document.querySelectorAll('.fade-in-element');
        elements.forEach((el) => {
          if (observerRef.current) {
            observerRef.current.observe(el);
          }
        });
      }, 100);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isMounted]);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string): void => {
    if (!isMounted) return;
    
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      const headerHeight = 80;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  // Handle CTA button clicks
  const handleCTAClick = (buttonId: string): void => {
    const newCount = (clickCount[buttonId] || 0) + 1;
    setClickCount((prev: ClickCount) => ({ ...prev, [buttonId]: newCount }));

    if (newCount > 1) {
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 3000);
    } else {
      scrollToSection('#contact');
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isMounted) return;

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, isMounted]);

  const navigationItems = [
    { href: '#home', label: 'Acasă' },
    { href: '#about', label: 'Despre Noi' },
    { href: '#services', label: 'Servicii' },
    { href: '#pricing', label: 'Prețuri' },
    { href: '#contact', label: 'Contact' }
  ];

  const features = [
    {
      icon: '🛡️',
      title: 'Spații de joacă sigure și curate',
      description: 'Cu supraveghere permanentă și echipamente certificate pentru siguranța copiilor.'
    },
    {
      icon: '🎨',
      title: 'Activități distractive',
      description: 'Tobogane, piscine cu bile, ateliere creative și jocuri educative pentru toate vârstele.'
    },
    {
      icon: '🎉',
      title: 'Petreceri de neuitat',
      description: 'Pachete personalizate pentru aniversări și evenimente speciale cu animație și decor.'
    }
  ];

  const services = [
    { icon: '🎪', title: 'Joacă liberă', description: 'Acces zilnic la toate zonele de joacă cu supraveghere profesională.' },
    { icon: '🎨', title: 'Ateliere creative', description: 'Pictură, modelaj, construcții și alte activități pentru dezvoltarea creativității.' },
    { icon: '🎂', title: 'Petreceri private', description: 'Decor personalizat, animație profesională și gustări delicioase.' },
    { icon: '🎭', title: 'Evenimente tematice', description: 'Halloween, Crăciun, Carnaval și alte celebrări speciale.' }
  ];

  const pricingPlans = [
    {
      title: 'Intrare zilnică',
      price: '25 lei',
      description: 'Per oră / copil\nAcces la toate zonele de joacă'
    },
    {
      title: 'Pachet aniversare',
      price: 'de la 350 lei',
      description: 'Decor + animație + gustări\nPână la 10 copii'
    }
  ];

  const contactInfo = [
    { IconComponent: MapPin, title: 'Adresă', content: 'Strada Jocului 123, București' },
    { IconComponent: Phone, title: 'Telefon', content: '+40 123 456 789' },
    { IconComponent: Mail, title: 'Email', content: 'info@planetajoc.ro' },
    { IconComponent: Clock, title: 'Program', content: 'Luni – Duminică: 10:00 – 20:00' }
  ];

  // Don't render until mounted to prevent hydration errors
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-2xl">🎠 Loading PlanetaJoc...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-red-400 z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header */}
      <header className="fixed top-0 w-full bg-white bg-opacity-95 backdrop-blur-sm z-40 shadow-lg transition-all duration-300">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text floating-animation">
            🎠 PlanetaJoc
          </div>
          
          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => scrollToSection(item.href)}
                  className={`font-medium transition-all duration-300 hover:text-red-400 relative ${
                    activeSection === item.href ? 'text-red-400 font-semibold' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                  <span 
                    className={`absolute bottom-0 left-0 h-0.5 bg-red-400 transition-all duration-300 ${
                      activeSection === item.href ? 'w-full' : 'w-0 hover:w-full'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-xl"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white bg-opacity-98 backdrop-blur-sm border-t shadow-lg">
            <ul className="py-4 space-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-red-400 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen gradient-bg flex items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-bg-pattern" />
        
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-yellow-400 rounded-full opacity-10 shape-float" />
          <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-green-400 rounded-lg opacity-10 shape-float-reverse" />
          <div className="absolute bottom-1/3 left-1/3 w-24 h-24 bg-blue-400 opacity-10 shape-float-triangle"
               style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center z-10 relative">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in-element">
            Bucurie și joacă în siguranță pentru cei mici
          </h1>
          <p className="text-xl md:text-2xl mb-8 fade-in-element">
            Locul unde copiii se distrează, socializează și își dezvoltă creativitatea, iar părinții se relaxează.
          </p>
          <button
            onClick={() => handleCTAClick('hero-cta')}
            className="inline-block px-8 py-4 bg-red-400 text-white rounded-full font-bold text-lg
                     transition-all duration-300 hover:bg-red-500 hover:transform hover:-translate-y-1
                     shadow-lg hover:shadow-xl fade-in-element"
          >
            ➡ Rezervă acum
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 fade-in-element relative">
            De ce să alegi PlanetaJoc?
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-3 w-20 h-1 bg-red-400 rounded" />
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300
                         hover:transform hover:-translate-y-2 text-center fade-in-element relative overflow-hidden
                         group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent
                              opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full
                              transition-all duration-700" />
                <span className="text-5xl mb-4 block">{feature.icon}</span>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800 fade-in-element">Despre Noi</h2>
          <p className="text-xl leading-relaxed text-gray-700 fade-in-element">
            La PlanetaJoc, misiunea noastră este să le oferim copiilor un spațiu sigur și vesel unde pot explora, 
            învăța și se pot bucura de joacă alături de prieteni. Echipa noastră are grijă ca fiecare vizită să fie 
            plină de zâmbete și amintiri frumoase.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 fade-in-element">
            Serviciile Noastre
          </h2>
          
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-teal-400
                         hover:border-red-400 hover:transform hover:scale-105 transition-all duration-300
                         fade-in-element cursor-pointer"
              >
                <span className="text-3xl mb-3 block">{service.icon}</span>
                <h4 className="text-lg font-semibold mb-3 text-red-400">{service.title}</h4>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 fade-in-element">Prețuri</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className="glass-effect p-8 rounded-2xl text-center
                         hover:transform hover:-translate-y-2 transition-all duration-300 fade-in-element"
              >
                <h3 className="text-2xl font-semibold mb-4">{plan.title}</h3>
                <div className="text-4xl font-bold text-yellow-400 mb-4">{plan.price}</div>
                <p className="whitespace-pre-line">{plan.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 fade-in-element">Contact</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg fade-in-element">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-gray-50 rounded-xl mb-4
                           hover:bg-teal-400 hover:text-white hover:transform hover:translate-x-2
                           transition-all duration-300 cursor-pointer group"
                >
                  <span className="w-8 h-8 mr-4 flex-shrink-0 text-teal-400 group-hover:text-white text-xl flex items-center justify-center">
                    <item.IconComponent />
                  </span>
                  <div>
                    <strong className="block">{item.title}:</strong>
                    <span className="text-sm">{item.content}</span>
                  </div>
                </div>
              ))}
              
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 px-6 py-3 bg-red-400 text-white rounded-full
                         hover:bg-red-500 transition-colors font-medium"
              >
                Cum ajung? 🗺️
              </a>
            </div>
            
            <div className="bg-gradient-to-br from-gray-100 to-blue-100 rounded-2xl shadow-lg
                          flex items-center justify-center text-gray-600 text-lg fade-in-element">
              <div className="text-center">
                📍 Hartă Google Maps<br />
                <small>Integrarea hărții va fi adăugată aici</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <p>&copy; 2025 PlanetaJoc. Toate drepturile rezervate. | Bucurie și siguranță pentru cei mici! 🌟</p>
        </div>
      </footer>

      {/* Success Message */}
      {showMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-md mx-4 bounce-animation">
            <div className="text-2xl mb-2">🎉</div>
            <div className="text-lg font-semibold mb-2">Vă mulțumim pentru interesul dumneavoastră!</div>
            <div className="text-sm text-gray-600">Vă vom contacta în curând peste trei zile.</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanetaJoc;