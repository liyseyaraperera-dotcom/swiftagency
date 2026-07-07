import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Mail, Instagram, Phone } from 'lucide-react';

export default function SwiftAgency() {
  const [currentSection, setCurrentSection] = useState('home');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [carouselPos, setCarouselPos] = useState({
    graphic: 0,
    web: 0,
    content: 0
  });
  const [layoutPos, setLayoutPos] = useState({
    graphic: 0,
    web: 0,
    content: 0
  });
  const [scrollY, setScrollY] = useState(0);

  const carouselRef = useRef({});

  // Track mouse position for hover effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Track scroll for parallax effects
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-animate layout positions
  useEffect(() => {
    const interval = setInterval(() => {
      setLayoutPos(prev => ({
        graphic: (prev.graphic + 2) % 100,
        web: (prev.web + 2) % 100,
        content: (prev.content + 2) % 100
      }));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Handle carousel drag - ultra smooth with responsive feel
  const handleCarouselDrag = (category, e) => {
    const start = e.clientX || e.touches?.[0].clientX;
    const initial = carouselPos[category];

    const handleMove = (moveE) => {
      const current = moveE.clientX || moveE.touches?.[0].clientX;
      const diff = start - current;
      // Smooth drag with 0.7x multiplier for responsive but controlled feel
      const newPos = initial + diff * 0.7;
      
      // Set max drag based on card count and dimensions
      // 10 cards × 465px + gaps × 24px = ~4890px total
      // Constrain to prevent going past 10th image or showing blank space
      const maxDrag = 4170;
      
      setCarouselPos(prev => ({
        ...prev,
        [category]: Math.max(0, Math.min(newPos, maxDrag))
      }));
    };

    const handleEnd = () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('mouseup', handleEnd);
      document.removeEventListener('touchend', handleEnd);
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('touchmove', handleMove);
    document.addEventListener('mouseup', handleEnd);
    document.addEventListener('touchend', handleEnd);
  };

  // Calculate scale based on mouse proximity
  const getCardScale = (cardId) => {
    if (!hoveredCard) return 1;
    return hoveredCard === cardId ? 1.08 : 0.95;
  };

  // Color constants
  const COLORS = {
    espresso: '#342b24',
    hazelnut: '#b6a18f',
    alabaster: '#d6d2ca',
    ecru: '#eae6dd',
    background: '#f5f3f0',
    accent: '#ff3366'
  };

  return (
    <div className="bg-[#f5f3f0] text-[#342b24] overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#f5f3f0] z-50 border-b border-[#e0dcd8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setCurrentSection('home')}
            className="text-lg font-bold tracking-tight text-[#342b24]"
          >
            swift.
          </button>
          <div className="flex gap-8">
            {['home', 'work', 'about', 'contact'].map(item => (
              <button
                key={item}
                onClick={() => setCurrentSection(item)}
                className={`text-sm tracking-wide transition-all ${
                  currentSection === item
                    ? 'text-[#ff3366] font-semibold'
                    : 'text-[#a89080] hover:text-[#342b24]'
                }`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HOME SECTION */}
      {currentSection === 'home' && (
        <section className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center px-6 max-w-3xl">
            <h1 className="text-7xl font-serif font-bold mb-6 leading-tight text-[#342b24]">
              We Build <span className="text-[#ff3366]">Brands</span> That Move
            </h1>
            <p className="text-xl text-[#8b8080] mb-12 font-light">
              Creative direction, design, and digital solutions for brands that dare to stand out.
            </p>
            <button
              onClick={() => setCurrentSection('work')}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#342b24] text-white rounded-full hover:bg-[#ff3366] transition-all duration-300 text-lg font-medium"
            >
              Explore Our Work
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>
      )}

      {/* WORK SECTION - Main Categories */}
      {currentSection === 'work' && (
        <section className="min-h-screen pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-6xl font-serif font-bold mb-16 text-[#342b24]">— selected work</h2>

            {/* Skills & Works Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  id: 'graphic',
                  title: 'Graphic Design',
                  color: 'from-[#c9a8b8] to-[#8b6b7a]',
                  size: 'col-span-1 row-span-2'
                },
                {
                  id: 'branding',
                  title: 'Branding',
                  color: 'from-[#2a2a2a] to-[#1a1a1a]',
                  size: 'col-span-1'
                },
                {
                  id: 'web',
                  title: 'Web Design',
                  color: 'from-[#d4c5a9] to-[#a89873]',
                  size: 'col-span-1'
                },
                {
                  id: 'content',
                  title: 'Content',
                  color: 'from-[#b8956a] to-[#8b6f47]',
                  size: 'col-span-1'
                }
              ].map(category => (
                <button
                  key={category.id}
                  onClick={() => setCurrentSection(`${category.id}-work`)}
                  onMouseEnter={() => setHoveredCard(category.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`${category.size} min-h-96 bg-gradient-to-br ${category.color} rounded-3xl cursor-pointer overflow-hidden group transition-transform duration-300`}
                  style={{
                    transform: `scale(${getCardScale(category.id)})`,
                    boxShadow: hoveredCard === category.id
                      ? '0 20px 40px rgba(0,0,0,0.2)'
                      : '0 10px 30px rgba(0,0,0,0.1)'
                  }}
                >
                  <div className="w-full h-full flex items-end justify-start p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="relative z-10">
                      <h3 className="text-white text-2xl font-bold mb-2">{category.title}</h3>
                      <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-all">
                        <span className="text-sm">Explore</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* GRAPHIC DESIGN WORK */}
      {currentSection === 'graphic-work' && (
        <section className="min-h-screen pt-16 pb-20 overflow-hidden">
          <div className="px-6 mb-8">
            <button
              onClick={() => setCurrentSection('work')}
              className="text-sm text-[#a89080] hover:text-[#342b24] transition-colors mb-8 flex items-center gap-2"
            >
              ← Back to Work
            </button>

            <div className="flex flex-col gap-6">
              {/* Header */}
              <h2 className="text-7xl font-serif font-bold text-[#342b24]">Graphic Design</h2>
              <p className="text-lg text-[#8b8080]">Drag or swipe left → right to explore all work</p>
            </div>
          </div>

          {/* Full Width Carousel - Tall Poster Style */}
          <div
            className="overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => handleCarouselDrag('graphic', e)}
            onTouchStart={(e) => handleCarouselDrag('graphic', e)}
          >
            <div
              className="flex gap-6 px-6 pb-8"
              style={{ 
                transform: `translateX(${-carouselPos.graphic}px)`,
                willChange: 'transform',
                transition: 'transform 0.05s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              {[...Array(10)].map((_, i) => (
                <div
                  key={`graphic-${i}`}
                  className="flex-shrink-0 rounded-3xl overflow-hidden shadow-lg"
                  style={{
                    width: '465px',
                    height: '625px',
                    backgroundColor: '#d3d3d3'
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold">
                    Project {i + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BRANDING WORK */}
      {currentSection === 'branding-work' && (
        <section className="min-h-screen pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <button
              onClick={() => setCurrentSection('work')}
              className="text-sm text-[#a89080] hover:text-[#342b24] transition-colors mb-8 flex items-center gap-2"
            >
              ← Back to Work
            </button>

            <h2 className="text-6xl font-serif font-bold mb-4 text-[#342b24]">Branding</h2>
            <p className="text-lg text-[#8b8080] mb-16">Scroll to see more branding work</p>

            {/* Branding Grid Layout - No Overlap */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '2rem',
                gridAutoRows: 'auto'
              }}
            >
              {/* Large Box - Left */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '1 / 2',
                  gridRow: '1 / 2',
                  width: '100%',
                  aspectRatio: '16 / 10'
                }}
              >
                Branding 1
              </div>

              {/* Small Box - Right Top */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '2 / 3',
                  gridRow: '1 / 2',
                  width: '100%',
                  aspectRatio: '16 / 8'
                }}
              >
                Branding 2
              </div>

              {/* Small Box - Left Bottom */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '1 / 2',
                  gridRow: '2 / 3',
                  width: '100%',
                  aspectRatio: '16 / 8'
                }}
              >
                Branding 3
              </div>

              {/* Large Box - Right Bottom */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '2 / 3',
                  gridRow: '2 / 3',
                  width: '100%',
                  aspectRatio: '16 / 10'
                }}
              >
                Branding 4
              </div>

              {/* Wide Box - Spans Both Columns */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '1 / 3',
                  gridRow: '3 / 4',
                  width: '100%',
                  aspectRatio: '32 / 8'
                }}
              >
                Branding 5
              </div>

              {/* Small Box - Left */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '1 / 2',
                  gridRow: '4 / 5',
                  width: '100%',
                  aspectRatio: '16 / 8'
                }}
              >
                Branding 6
              </div>

              {/* Large Box - Right */}
              <div
                className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                style={{
                  gridColumn: '2 / 3',
                  gridRow: '4 / 5',
                  width: '100%',
                  aspectRatio: '16 / 10'
                }}
              >
                Branding 7
              </div>
            </div>
          </div>
        </section>
      )}

      {/* WEB DESIGN WORK */}
      {currentSection === 'web-work' && (
        <section className="min-h-screen pt-32 pb-20 px-6">
          <div className="max-w-full mx-auto">
            <div className="max-w-7xl mx-auto">
              <button
                onClick={() => setCurrentSection('work')}
                className="text-sm text-[#a89080] hover:text-[#342b24] transition-colors mb-8 flex items-center gap-2"
              >
                ← Back to Work
              </button>

              <h2 className="text-6xl font-serif font-bold mb-4 text-[#342b24]">Web Design</h2>
              <p className="text-lg text-[#8b8080] mb-16">Scroll down to explore all projects</p>
            </div>

            {/* Vertical Scrolling Web Images - Full Width */}
            <div className="flex flex-col gap-8 px-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={`web-${i}`}
                  className="rounded-3xl overflow-hidden shadow-lg flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold bg-[#d3d3d3]"
                  style={{
                    width: '100%',
                    maxWidth: '1400px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    aspectRatio: '1765 / 677'
                  }}
                >
                  Web Design {i}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTENT WORK */}
      {currentSection === 'content-work' && (
        <section className="min-h-screen pt-16 pb-20 overflow-hidden">
          <div className="px-6 mb-8">
            <button
              onClick={() => setCurrentSection('work')}
              className="text-sm text-[#a89080] hover:text-[#342b24] transition-colors mb-8 flex items-center gap-2"
            >
              ← Back to Work
            </button>

            <div className="flex flex-col gap-6">
              {/* Header */}
              <h2 className="text-7xl font-serif font-bold text-[#342b24]">Content</h2>
              <p className="text-lg text-[#8b8080]">Drag or swipe left → right to explore all work</p>
            </div>
          </div>

          {/* Full Width Carousel - Tall Poster Style */}
          <div
            className="overflow-x-auto overflow-y-hidden cursor-grab active:cursor-grabbing"
            onMouseDown={(e) => handleCarouselDrag('content', e)}
            onTouchStart={(e) => handleCarouselDrag('content', e)}
          >
            <div
              className="flex gap-6 px-6 pb-8"
              style={{ 
                transform: `translateX(${-carouselPos.content}px)`,
                willChange: 'transform',
                transition: 'transform 0.05s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              {[...Array(10)].map((_, i) => (
                <div
                  key={`content-${i}`}
                  className="flex-shrink-0 rounded-3xl overflow-hidden shadow-lg"
                  style={{
                    width: '465px',
                    height: '625px',
                    backgroundColor: '#d3d3d3'
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center text-[#888]/60 font-serif text-lg font-bold">
                    Content {i + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ABOUT SECTION - Enhanced */}
      {currentSection === 'about' && (
        <section className="min-h-screen pt-32 pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-6xl font-serif font-bold mb-16 text-[#342b24]">About Swift</h2>

            <div className="space-y-12">
              {/* Main Section */}
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-[#342b24]">Creative Solutions. Real Results.</h3>
                <p className="text-lg text-[#8b8080] leading-relaxed font-light">
                  Swift Agency is a creative agency dedicated to helping brands grow through impactful design and strategic content. We blend creativity, marketing, and technology to build brands that capture attention and inspire action.
                </p>
              </div>

              {/* Our Services Section */}
              <div className="space-y-6 pt-8 border-t border-[#e0dcd8]">
                <h3 className="text-3xl font-bold text-[#342b24]">Our Services</h3>
                <p className="text-lg text-[#8b8080] leading-relaxed font-light">
                  From professional branding and logo design to social media content, marketing creatives, and responsive websites, we create solutions tailored to your business goals. Every project is designed with purpose, consistency, and your audience in mind.
                </p>
              </div>

              {/* Why Choose Swift Section */}
              <div className="space-y-6 pt-8 border-t border-[#e0dcd8]">
                <h3 className="text-3xl font-bold text-[#342b24]">Why Choose Swift</h3>
                <p className="text-lg text-[#8b8080] leading-relaxed font-light">
                  We don't just make things look good — we create designs that communicate, content that engages, and websites that convert. Our mission is to help businesses establish a strong digital presence and stand out in an increasingly competitive market.
                </p>
              </div>
            </div>
          </div>


        </section>
      )}

      {/* CONTACT SECTION */}
      {currentSection === 'contact' && (
        <section className="min-h-screen pt-32 pb-20 px-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-6xl font-serif font-bold mb-16 text-[#342b24]">Let's Create Together</h2>

            <div className="space-y-8 mb-16">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 bg-[#342b24] text-white rounded-full flex items-center justify-center group-hover:bg-[#ff3366] transition-colors flex-shrink-0">
                  <Mail className="w-7 h-7" />
                </div>
                <a
                  href="mailto:swiftagency.lanka@gmail.com"
                  className="text-xl text-[#666] group-hover:text-[#ff3366] transition-colors"
                >
                  swiftagency.lanka@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 bg-[#342b24] text-white rounded-full flex items-center justify-center group-hover:bg-[#ff3366] transition-colors flex-shrink-0">
                  {/* TikTok Outline */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
                    <path d="M9 12a4 4 0 1 0 4 4V4m0 0a3 3 0 0 0 3-3v8a3 3 0 0 0-3 3"/>
                  </svg>
                </div>
                <a
                  href="https://tiktok.com/@swiftagency.lanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-[#666] group-hover:text-[#ff3366] transition-colors"
                >
                  @swiftagency.lanka
                </a>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 bg-[#342b24] text-white rounded-full flex items-center justify-center group-hover:bg-[#ff3366] transition-colors flex-shrink-0">
                  {/* Instagram Outline */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <circle cx="17.5" cy="6.5" r="1.5"/>
                  </svg>
                </div>
                <a
                  href="https://instagram.com/swiftagency.lanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-[#666] group-hover:text-[#ff3366] transition-colors"
                >
                  @swiftagency.lanka
                </a>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-16 h-16 bg-[#342b24] text-white rounded-full flex items-center justify-center group-hover:bg-[#ff3366] transition-colors flex-shrink-0">
                  {/* WhatsApp Outline */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
                    <path d="M21 15a6 6 0 0 1-6 6H9a6 6 0 1 1 6-6v6m0-6l4 4"/>
                    <path d="M9 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/>
                  </svg>
                </div>
                <a
                  href="https://wa.me/94758767120"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl text-[#666] group-hover:text-[#ff3366] transition-colors"
                >
                  +94 758 767 120
                </a>
              </div>
            </div>

            <div className="bg-[#fff8f5] rounded-2xl p-12 border border-[#f0e6e0]">
              <p className="text-lg text-[#342b24] leading-relaxed font-light italic">
                "We don't just design—we create experiences that stick with people. Every project is a conversation, and we're excited to hear yours."
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
