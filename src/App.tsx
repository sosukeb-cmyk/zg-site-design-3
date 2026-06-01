/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Globe, 
  ChevronRight, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Check, 
  Copy, 
  CopyCheck, 
  Volume2, 
  MessageSquare, 
  Heart,
  Menu,
  X,
  Compass,
  FileSpreadsheet
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents
import FeedbackBanner from './components/FeedbackBanner';
import TrustBar from './components/TrustBar';
import WhyChooseUs from './components/WhyChooseUs';
import FareEstimator from './components/FareEstimator';
import VehicleShowcase from './components/VehicleShowcase';
import TourCatalog from './components/TourCatalog';
import InquiryForm from './components/InquiryForm';

// Data reference
import { CURRENT_VOUCHERS } from './data';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCouponId, setCopiedCouponId] = useState<string | null>(null);
  const [activeToast, setActiveToast] = useState<string | null>(null);

  // Live Chat Simulator state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLog, setChatLog] = useState<Array<{ sender: 'user' | 'concierge', text: string }>>([
    { sender: 'concierge', text: 'Welcome to Zen Go Japan. I am Kenji, your elite concierge steward. How may I assist your transit schedule today?' }
  ]);

  const handleCopyCode = (code: string, voucherId: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCouponId(voucherId);
    setActiveToast(`Coupon "${code}" copied to clipboard! Try applying it in the Fare Estimator.`);
    
    setTimeout(() => {
      setCopiedCouponId(null);
    }, 2500);

    setTimeout(() => {
      setActiveToast(null);
    }, 4500);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatLog(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatMessage('');

    // Simulated concierge reply after brief delay
    setTimeout(() => {
      let replyText = "Understood. Our executive fleet is fully synchronized with Haneda and Narita international arrivals. We have logged your request in our private buffer network—a supervisor will contact you shortly.";
      if (userMsg.toLowerCase().includes('price') || userMsg.toLowerCase().includes('fare') || userMsg.toLowerCase().includes('cost')) {
        replyText = "Our airport fares are 100% all-inclusive (un upfront and tolls covered). I recommend using our live 'Interactive Fare Estimator' on the page to customize your vehicle and view instant calculations.";
      } else if (userMsg.toLowerCase().includes('tour') || userMsg.toLowerCase().includes('kyoto') || userMsg.toLowerCase().includes('nara')) {
        replyText = "Our boutique private excursions (such as the Autumn Nara Deer Sanctuary and Buddha by the Beach Kamakura Tour) include dedicated 8+ hour chauffeured luxury Alphard vans. Please explore our Featured Tours section to inspect itineraries!";
      }
      setChatLog(prev => [...prev, { sender: 'concierge', text: replyText }]);
    }, 1000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800 font-sans antialiased overflow-x-hidden selection:bg-amber-100 selection:text-amber-900">
      
      {/* 1. TOP INTERACTIVE UX AUDIT CONSOLE */}
      <FeedbackBanner />

      {/* 2. STATIONARY / STICKY PREMIUM HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center border border-amber-500/20 shadow-md">
              <span className="font-serif font-bold text-amber-500 text-sm tracking-widest pl-0.5">禅</span>
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-sans font-extrabold text-base tracking-[0.2em] text-slate-950">ZEN GO</span>
                <span className="text-[10px] text-amber-600 font-bold tracking-widest font-sans uppercase">JAPAN</span>
              </div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                Elite Chauffeur Sanctuary
              </p>
            </div>
          </div>

          {/* Desktop Navigation Linkages */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-600">
            <button onClick={() => scrollToSection('services-intro')} className="hover:text-amber-800 transition-colors">Services</button>
            <button onClick={() => scrollToSection('fleet-showcase-modular')} className="hover:text-amber-800 transition-colors">Our Fleet</button>
            <button onClick={() => scrollToSection('pricing-reference-section')} className="hover:text-amber-800 transition-colors">Pricing</button>
            <button onClick={() => scrollToSection('chartered-tours-catalog')} className="hover:text-amber-800 transition-colors">Private Tours</button>
            <button onClick={() => scrollToSection('why-choose-zengo-artistic')} className="hover:text-amber-800 transition-colors">The Standard</button>
            <button onClick={() => scrollToSection('inquiry-section-modular')} className="hover:text-amber-800 transition-colors">Concierge Desk</button>
          </nav>

          {/* Call to action (Right side header) */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+819012345678" 
              className="text-xs font-bold text-slate-600 hover:text-amber-800 transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              <span>+81 90-1234-5678</span>
            </a>
            <button
              onClick={() => scrollToSection('interactive-fare-calculator')}
              className="border border-amber-600/60 hover:border-amber-600 text-amber-800 font-sans font-bold text-xs uppercase tracking-widest py-3 px-5 rounded-xl bg-amber-50/20 hover:bg-amber-50/50 transition-all cursor-pointer"
            >
              Book Airport Transfer
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden text-slate-800 p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* Mobile Menu Dropdown Frame */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-md overflow-hidden relative z-30"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col text-sm font-bold uppercase tracking-widest text-slate-600">
              <button onClick={() => scrollToSection('services-intro')} className="text-left py-2 border-b border-slate-100 hover:text-amber-800">Services</button>
              <button onClick={() => scrollToSection('fleet-showcase-modular')} className="text-left py-2 border-b border-slate-100 hover:text-amber-800">Our Fleet</button>
              <button onClick={() => scrollToSection('pricing-reference-section')} className="text-left py-2 border-b border-slate-100 hover:text-amber-800">Pricing & Calculator</button>
              <button onClick={() => scrollToSection('chartered-tours-catalog')} className="text-left py-2 border-b border-slate-100 hover:text-amber-800">Private Tours</button>
              <button onClick={() => scrollToSection('why-choose-zengo-artistic')} className="text-left py-2 border-b border-slate-100 hover:text-amber-800">The Standard</button>
              <button onClick={() => scrollToSection('inquiry-section-modular')} className="text-left py-2 hover:text-amber-800">Concierge Desk</button>
              
              <div className="pt-4 border-t border-slate-150 flex flex-col gap-3">
                <a 
                  href="tel:+819012345678" 
                  className="text-xs font-bold text-slate-600 flex items-center gap-1.5 justify-center py-2"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Call Concierge: +81 90-1234-5678</span>
                </a>
                <button
                  onClick={() => scrollToSection('interactive-fare-calculator')}
                  className="w-full bg-slate-900 text-white font-sans font-bold text-xs uppercase tracking-widest py-3 rounded-lg text-center cursor-pointer"
                >
                  Configure Transit
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. HERO INTRO BLOCK (Premium & Spacious) */}
      <section id="hero-introduction" className="w-full bg-gradient-to-b from-white via-slate-50/30 to-amber-50/10 py-16 md:py-24 relative overflow-hidden">
        
        {/* Subtle Luxury Golden Backdrop Blobs */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-gradient-to-r from-amber-200/15 via-indigo-150/10 to-emerald-100/10 rounded-full filter blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          
          {/* Subtle gold ribbon announcement to reinforce luxury brand standard */}
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-900 font-sans font-bold text-[10.5px] tracking-widest uppercase px-4 py-1.5 rounded-full border border-amber-200/50 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>MLIT Licensed & Japan Transport Bureau Certified</span>
          </div>

          <h1 className="font-sans font-medium text-4xl md:text-6xl text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
            Premium Private Car Service <br />
            <span className="font-serif italic text-amber-700 font-normal">Across Japan</span>
          </h1>

          <p className="text-sm md:text-base font-medium text-slate-500 max-w-2xl mx-auto mt-6 leading-relaxed">
            Certified, quiet, and sustainable transportation sanctuaries for international tourists, elite business executives, and luxury travelers. Experience hospitality in motion.
          </p>

          {/* Action CTAs Row */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('interactive-fare-calculator')}
              className="w-full sm:w-auto bg-slate-900 hover:bg-amber-600 text-white hover:text-slate-950 font-sans font-bold text-xs uppercase tracking-[0.2em] py-4 px-8 rounded-xl shadow-md cursor-pointer transition-all duration-300 transform hover:scale-[1.01]"
            >
              Book Airport Transfer →
            </button>
            <button
              onClick={() => scrollToSection('chartered-tours-catalog')}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans font-bold text-xs uppercase tracking-[0.2em] py-4 px-8 rounded-xl shadow-md cursor-pointer transition-all duration-300 transform hover:scale-[1.01]"
            >
              Browse Chartered Tours
            </button>
          </div>

          {/* Language strip */}
          <div className="mt-10 flex items-center justify-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5 text-amber-600" />
            <span>Available in: English • 日本語 • 中文 • 한국어 • Español</span>
          </div>

        </div>
      </section>

      {/* 4. OVERHAULED SINGLE-LINE TRUST INDICATOR BAR */}
      <TrustBar />

      {/* 5. SERVICES GRID fold */}
      <section id="services-intro" className="w-full bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
              Fleet Pillars
            </span>
            <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
              Our Professional Services
            </h2>
            <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
              Choose the perfect private transportation solution tailored to your group size, schedules, and luggage demands.
            </p>
          </div>

          {/* 4 Columns Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Airport Transfers',
                jpTitle: '空港送迎サービス',
                desc: 'Fixed-rate, stress-free transfers from major terminals (Narita, Haneda, Kansai, Chubu) straight to your residence or luxury hotel lobby.',
                image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600', // Air Term
                anchor: 'interactive-fare-calculator'
              },
              {
                title: 'Point-to-Point City Rides',
                jpTitle: '都市間・自由貸切',
                desc: 'Direct, silent journeys between any two municipal coordinates inside Japan. Perfect for corporate transfers or high-end dining voyages.',
                image: 'https://images.unsplash.com/photo-1494959764136-6be9eb3c261e?auto=format&fit=crop&q=80&w=600', // City ride
                anchor: 'inquiry-section-modular'
              },
              {
                title: 'Flexible Hourly Rental',
                jpTitle: '時間制プライベート貸切',
                desc: 'Retain custom cars and professional chauffeurs for sightseeing, enterprise business circuits, or bespoke shopping runs.',
                image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600', // Alphard premium wait
                anchor: 'fleet-showcase-modular'
              },
              {
                title: 'Custom Chartered Loops',
                jpTitle: 'オーダーメイドツアー',
                desc: 'Unlock personalized multi-day excursion loops across Nara, Kyoto, Hakone, and Mount Fuji, planned by hospitality supervisors.',
                image: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=600', // Japanese roads loop
                anchor: 'chartered-tours-catalog'
              }
            ].map((srv, i) => (
              <div 
                key={i}
                className="bg-[#FAF9F6] border border-slate-200/50 rounded-2xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                onClick={() => scrollToSection(srv.anchor)}
              >
                <div>
                  <div className="overflow-hidden h-40 rounded-xl mb-4 bg-slate-100 relative">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-widest block mb-0.5">{srv.jpTitle}</span>
                  <h3 className="font-sans font-bold text-[#1f2937] text-base mb-2 group-hover:text-amber-800 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">
                    {srv.desc}
                  </p>
                </div>

                <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider flex items-center gap-1 mt-2">
                  Configure Course <ChevronRight className="w-3 h-3 text-amber-600 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. FLEET MODULE (Interactive selectors) */}
      <VehicleShowcase />

      {/* 7. STANDARD CHARGES REF & INTERACTIVE ESTIMATOR */}
      <section id="pricing-reference-section" className="w-full bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
              Guaranteed Tariffs
            </span>
            <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
              Standard Airport Transfer Pricing
            </h2>
            <p className="text-sm font-mediumtext-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
              Below are our standard fixed flat-rate fares. Tolls, taxes, and luggage are fully covered inside these fees—zero surcharges.
            </p>
          </div>

          {/* Traditional Wix-style Cards Grid but cleaned and polished (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                route: 'Narita Airport (NRT) ⇄ Tokyo Downtown',
                price: '¥25,000',
                regular: '¥28,000',
                features: ['Professional Chauffeur Gate Greet', '60 Mins Complimentary Wait Time', 'Shuto Expressway Tolls Fully Covered', 'Automatic Flight Delays Recalibration']
              },
              {
                route: 'Haneda Airport (HND) ⇄ Tokyo Shibuya/Roppongi',
                price: '¥15,000',
                regular: '¥17,000',
                features: ['Arrival Gate Meet with Signboard', '45 Mins Terminal Waiting Buffer', 'Metropolitan Express Highways Included', 'Immediate Flight Synchronization']
              },
              {
                route: 'Kansai Airport (KIX) ⇄ Osaka Center',
                price: '¥22,000',
                regular: '¥25,000',
                features: ['Premium Chauffeur Lobby Greeting', '60 Mins Luxury Arrival Buffer', 'Hanshin Sky Gate toll covers included', 'No surcharges for late nocturnal arrivals']
              }
            ].map((ref, idx) => (
              <div 
                key={idx}
                className="bg-[#FAF9F6] border border-slate-200/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:shadow-md transition-all duration-300"
              >
                <div>
                  <span className="text-[10px] bg-slate-900 text-amber-500 px-3 py-1 rounded-full border border-amber-500/10 font-bold uppercase tracking-widest block w-fit mb-4">
                    Popular Route
                  </span>
                  <h3 className="font-sans font-bold text-slate-900 text-base leading-snug tracking-tight mb-4 min-h-[44px]">
                    {ref.route}
                  </h3>

                  <div className="mb-6 flex items-baseline gap-2">
                    <span className="text-3xl font-sans font-bold text-slate-900">{ref.price}</span>
                    <span className="text-xs text-slate-400 font-semibold line-through">{ref.regular}</span>
                    <span className="text-[10px] text-slate-500 font-bold tracking-widest font-mono">/ ALL-INCLUSIVE</span>
                  </div>

                  <div className="border-t border-slate-200 pt-5 space-y-3.5 mb-6">
                    {ref.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    scrollToSection('interactive-fare-calculator');
                    // Preselects correct path in estimator helper
                  }}
                  className="w-full bg-slate-900 hover:bg-amber-600 text-white hover:text-slate-950 font-sans font-bold text-xs uppercase tracking-widest py-3 rounded-xl transition-all cursor-pointer text-center"
                >
                  Configure In Estimator
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <span className="bg-amber-50 text-amber-900 font-semibold text-xs border border-amber-200 p-2.5 rounded-lg inline-block">
              💡 Need to calculate another course or vehicle size? Try our live calculator immediately below.
            </span>
          </div>

        </div>
      </section>

      {/* The Master Interactive Calculator Tool */}
      <FareEstimator />

      {/* 8. FEATURED TOURS BOOK CLUB (With Detail draws) */}
      <TourCatalog />

      {/* 9. WHY CHOOSE US REPURPOSED EDITORIAL EXPERIENCES */}
      <WhyChooseUs />

      {/* 10. POLISHED CURRENT PROMOTIONS VOUCHERS CARDS */}
      <section id="exclusive-promotions-section text" className="w-full bg-white py-16 md:py-24 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
              Limited Opportunities
            </span>
            <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
              Exclusive Summer Travel Promotions
            </h2>
            <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
              Claim these limited incentive packages to elevate your Japanese travel itinerary. Copy codes instantly to populate checkout pathways.
            </p>
          </div>

          {/* Vouchers Row Grid (3 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CURRENT_VOUCHERS.map((voucher) => {
              const isCopied = copiedCouponId === voucher.id;
              return (
                <div 
                  key={voucher.id} 
                  className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between h-72 transition-shadow hover:shadow-lg"
                >
                  {/* Visual cutouts standard inside coupon designs */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-white rounded-r-full -ml-2 border border-slate-100/10" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-white rounded-l-full -mr-2 border border-slate-100/10" />
                  
                  {/* Dotted border line */}
                  <div className="absolute left-6 right-6 top-1/2 border-t border-dashed border-slate-700 pointer-events-none" />

                  {/* Top Block */}
                  <div className="relative">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">Active Promotion</span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{voucher.expiry.split(': ')[1]}</span>
                    </div>
                    <h3 className="font-sans font-bold text-white text-base max-w-[210px] leading-snug">
                      {voucher.title}
                    </h3>
                  </div>

                  {/* Bottom Block */}
                  <div className="relative pt-6">
                    <p className="text-xs text-slate-400 mb-4 leading-relaxed line-clamp-2">
                      {voucher.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                      <div>
                        <span className="text-[8px] text-slate-500 font-extrabold uppercase tracking-widest block">Promo Code</span>
                        <code className="text-xs font-mono font-extrabold text-amber-400 tracking-wider">
                          {voucher.code}
                        </code>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyCode(voucher.code, voucher.id)}
                        className={`p-2 rounded-md font-bold text-xs uppercase flex items-center gap-1 cursor-pointer transition-all ${
                          isCopied 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/25' 
                            : 'bg-slate-800 hover:bg-slate-700 text-amber-500 hover:text-white border border-slate-705'
                        }`}
                        title="Copy coupon code"
                      >
                        {isCopied ? <CopyCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span className="text-[10px] tracking-wider">{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 11. INQUIRY HUB CONCIERGE CHANNELS FORM */}
      <InquiryForm />

      {/* 12. HIGH END REGULATORY FOOTER (Licensed & Covered) */}
      <footer className="w-full bg-[#0B132B] text-white pt-16 pb-8 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            
            {/* Column 1: Licensed operator parameters */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-amber-500">
                  <span className="font-serif font-black text-slate-950 text-xs tracking-widest">禅</span>
                </div>
                <span className="font-sans font-extrabold text-sm tracking-[0.25em] text-white">ZEN GO</span>
              </div>
              <p className="text-xs text-slate-400 leading-normal max-w-xs">
                Flexible travel, bringing you closer to Japan. Operates certified commercial vehicle sanctuaries legal across municipal expressways.
              </p>
              
              <div className="text-[11px] text-slate-400 font-medium space-y-1 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
                <strong className="text-slate-300 block mb-1">Corporate Operator Core:</strong>
                <div>Okawa Co., Ltd.</div>
                <div>MLIT commercial registration</div>
                <div>Transport License No. 1605</div>
              </div>
            </div>

            {/* Column 2: Legal disclosures links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">Contact Channels</h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li><a href="#inquiry-section-modular" className="hover:text-amber-500 transition-colors">Private Customer Requests</a></li>
                <li><a href="#inquiry-section-modular" className="hover:text-amber-500 transition-colors">Corporate Executive Accounts</a></li>
                <li><a href="#inquiry-section-modular" className="hover:text-amber-500 transition-colors">Affiliate Agency Portals</a></li>
                <li>
                  <a href="mailto:support@zengoride.com" className="hover:text-amber-500 transition-colors block mt-2 font-semibold">
                    support@zengoride.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Corporate links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">About Zen Go</h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li><a href="#why-choose-zengo-artistic" className="hover:text-amber-500 transition-colors">The Omotenashi Standard</a></li>
                <li><a href="#why-choose-zengo-artistic" className="hover:text-amber-500 transition-colors">Zero-Emission Mission</a></li>
                <li><a href="#fleet-showcase-modular" className="hover:text-amber-500 transition-colors">VIP Chauffeur Federation</a></li>
                <li><a href="#trust-indicator-bar" className="hover:text-amber-500 transition-colors">Fleet Insurance Certs</a></li>
              </ul>
            </div>

            {/* Column 4: Channels of billing accepted */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">Accepted Payment Methods</h4>
              <p className="text-xs text-slate-400 mb-3 block">Fully secured cashless processing integrated standard:</p>
              
              <div className="flex flex-wrap gap-1.5">
                {['Visa', 'Alipay', 'WeChatPay', 'Mastercard', 'Amex', 'Apple Pay', 'JCB'].map((pay, i) => (
                  <span 
                    key={i}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-[9px] font-bold font-mono tracking-wider text-slate-300"
                  >
                    {pay}
                  </span>
                ))}
              </div>

              <div className="mt-4 text-[10px] text-slate-500 leading-normal">
                *Cash payments directly to chauffeurs supported under preliminary special bookings only.
              </div>
            </div>

          </div>

          <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-500 gap-4">
            <div>
              © 2019-{new Date().getFullYear()} Okawa Co., Ltd. • Zen Go Premium. All Rights Reserved.
            </div>
            <div className="flex gap-4">
              <a href="#legal" className="hover:underline">Terms of Services</a>
              <span>•</span>
              <a href="#legal" className="hover:underline">Safety & Compliance Policy</a>
              <span>•</span>
              <a href="#legal" className="hover:underline">Specified Commercial Disclosures</a>
            </div>
          </div>

        </div>
      </footer>

      {/* 13. EXTREMELY SOPHISTICATED FLOATING LIVE CHAT STICKY ACCORDION */}
      <div className="fixed bottom-6 left-6 z-50">
        
        {/* Toggle chat ball button */}
        {!chatOpen && (
          <button
            onClick={() => setChatOpen(true)}
            className="bg-amber-600 hover:bg-amber-500 text-slate-950 hover:scale-105 duration-200 p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer border border-amber-300/40 relative"
            title="Open Chauffeur Chat"
          >
            {/* Notification bubble badge */}
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-bounce" />
            <MessageSquare className="w-5.5 h-5.5" />
          </button>
        )}

        {/* Dynamic Expandable VIP Chatbox */}
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl w-80 md:w-96 shadow-2xl overflow-hidden border border-amber-100 flex flex-col h-96 pl-0"
            >
              {/* Chat Title header */}
              <div className="bg-slate-900 text-white p-4 flex justify-between items-center relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-amber-700" />
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <div>
                    <h5 className="font-sans font-bold text-xs tracking-wider uppercase text-amber-500 leading-none">Zen Go Steward</h5>
                    <span className="text-[10px] text-slate-400 font-medium"> Kenji (VIP Concierge Hub)</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setChatOpen(false)}
                  className="text-slate-400 hover:text-white text-xs font-bold leading-none p-1 shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* Chat Conversation Scroll area */}
              <div className="p-4 flex-grow overflow-y-auto space-y-3 bg-slate-50 text-xs">
                {chatLog.map((log, i) => (
                  <div 
                    key={i} 
                    className={`flex ${log.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div 
                      className={`max-w-[85%] rounded-2xl p-3 leading-normal font-medium shadow-sm border ${
                        log.sender === 'user' 
                          ? 'bg-slate-900 text-white border-slate-950 rounding-tr-none rounded-br-2xl' 
                          : 'bg-white text-slate-700 border-slate-150 rounding-tl-none rounded-bl-2xl'
                      }`}
                    >
                      {log.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Entry submission form form */}
              <form onSubmit={handleSendChat} className="p-3 border-t border-slate-100 bg-white flex gap-2">
                <input
                  type="text"
                  required
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Ask and press Enter (e.g. airport fare...)"
                  className="flex-grow border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-500/10"
                />
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-amber-600 hover:text-slate-950 text-white px-3 rounded-xl text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
                >
                  Send
                </button>
              </form>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Floating active Copy Toast Alerts bubble */}
      <AnimatePresence>
        {activeToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-slate-100 text-xs font-bold border border-emerald-500/30 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 z-55 w-80 md:w-fit"
          >
            <div className="w-5 h-5 bg-emerald-500 text-slate-950 rounded-full flex items-center justify-center font-bold">✓</div>
            <span>{activeToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
