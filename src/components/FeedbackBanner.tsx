/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, HelpCircle, Eye, ShieldAlert, FileText, CheckCircle, RefreshCcw, Scroll, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FeedbackBanner() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeSegment, setActiveSegment] = useState<'overall' | 'trustbar' | 'whychoose'>('overall');

  // Interactive scroll and highlight helper
  const scrollToComponent = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Apply brief golden glow animation
      el.classList.add('ring-4', 'ring-amber-500/80', 'ring-offset-2', 'duration-500');
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-amber-500/80', 'ring-offset-2');
      }, 3000);
    }
  };

  return (
    <div className="w-full bg-slate-900 border-b border-amber-500/20 relative z-30">
      
      {/* Floating Toggle Pill when closed */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-slate-900 text-amber-500 hover:text-white border border-amber-500/30 hover:border-amber-500 p-3.5 rounded-full shadow-2xl flex items-center gap-2 z-50 cursor-pointer font-sans font-bold text-xs uppercase tracking-widest hover:scale-105 duration-300"
        >
          <Sparkles className="w-4.5 h-4.5 animate-pulse text-amber-500" />
          <span>UX Consulting Deck Open</span>
        </button>
      )}

      {/* Main Interactive Consulting Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white"
          >
            <div className="max-w-7xl mx-auto px-4 py-8 relative">
              
              {/* Minimizer Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs font-bold bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 cursor-pointer transition-colors"
              >
                Hide Deck ✕
              </button>

              {/* Title Header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1 px-2.2 rounded bg-amber-500 text-slate-950 text-[10px] font-sans font-extrabold tracking-widest uppercase">
                  Zen Go Landing Redesign Critique
                </div>
                <div className="text-slate-400 text-xs font-medium flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" /> Executive Board Summary
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Columns: Menu controls and active analysis statement (7 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <h1 className="font-sans font-semibold text-2xl md:text-3xl text-white tracking-tight leading-tight">
                      Corporate Design Upgrade Consultation
                    </h1>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl">
                      Based on your Wix Studio screenshot and ZengoRide identity values, here is our formal structural audit. Below, toggle through our assessments to isolate specifically modified design choices on-the-fly.
                    </p>
                  </div>

                  {/* Operational Segment Tabs */}
                  <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
                    {[
                      { id: 'overall', label: '1. Visual Content & Grid' },
                      { id: 'trustbar', label: '2. Trust Bar Critique & Overhaul' },
                      { id: 'whychoose', label: '3. Why Choose Us Redundancy' }
                    ].map((seg) => (
                      <button
                        key={seg.id}
                        onClick={() => setActiveSegment(seg.id as any)}
                        className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-lg border cursor-pointer transition-all ${
                          activeSegment === seg.id
                            ? 'bg-amber-600 text-slate-950 border-amber-600 shadow-sm'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {seg.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Text Segment Area */}
                  <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 max-w-3xl">
                    <AnimatePresence mode="wait">
                      
                      {activeSegment === 'overall' && (
                        <motion.div
                          key="overall-segment"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3 text-xs leading-relaxed"
                        >
                          <h3 className="font-sans font-bold text-sm text-amber-400 flex items-center gap-1.5">
                            <Layers className="w-4 h-4" /> Layout Geometry & Premium Content Upgrades
                          </h3>
                          <p className="text-slate-300">
                            Wix Studio templates look neat initially but suffer from sterile, boxed grids and standard margins. This makes high-end services offering ¥25,000+ courses look generic.
                          </p>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-300 font-medium">
                            <li><strong className="text-white">Editorial Typography hierarchy:</strong> Combined crisp sans-serif <strong className="text-amber-300 text-[11px] font-mono">"Outfit"</strong> for data metrics with high-class serif headings in <strong className="text-amber-300 text-[11px] font-mono">"Cormorant Garamond"</strong> to resemble Aman hotels or private yacht brokers.</li>
                            <li><strong className="text-white">Generous Negative Space:</strong> Avoided crowded element limits. We padded and staggered sections to let photos "breathe".</li>
                            <li><strong className="text-white">Dynamic Asset Enhancements:</strong> Upgraded sand dune images to high-definition focused photography (Tokyo chauffeuring, Kyoto deer sanctuaries, and luxury recliners).</li>
                          </ul>
                          <div className="pt-2">
                            <button
                              onClick={() => scrollToComponent('hero-introduction')}
                              className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> Highlight Hero & Visual Changes
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {activeSegment === 'trustbar' && (
                        <motion.div
                          key="trust-segment"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3 text-xs leading-relaxed"
                        >
                          <h3 className="font-sans font-bold text-sm text-amber-400 flex items-center gap-1.5">
                            <FileText className="w-4 h-4 animate-spin text-amber-400 duration-3000" /> Overcoming the "Chunky" Trust Indicator Clutter
                          </h3>
                          <p className="text-slate-300">
                            Your intuition was entirely correct. The original Wix layout displays 5 separate thick gray cards with borders, shadows, and flat icons. This mimics SaaS web sites, not a luxury transport concierge.
                          </p>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-300 font-medium">
                            <li><strong className="text-white">Single-Line Editorial Band:</strong> Converted those cards into a seamless, unified horizontal endorsement strip, immediately beneath the hero fold.</li>
                            <li><strong className="text-white">Interactive Verify Drawer:</strong> Visitors can click any badge (e.g. "MLIT Certified No. 1605") which expands an elegant verification drawer containing strict certification facts, boosting credibility without page-clutter.</li>
                          </ul>
                          <div className="pt-2">
                            <button
                              onClick={() => scrollToComponent('trust-indicator-bar')}
                              className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> Highlight Redesigned Trust Bar
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {activeSegment === 'whychoose' && (
                        <motion.div
                          key="choose-segment"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3 text-xs leading-relaxed"
                        >
                          <h3 className="font-sans font-bold text-sm text-amber-400 flex items-center gap-1.5">
                            <RefreshCcw className="w-4 h-4" /> Eliminating "Choose Us" Redundancy & Adding Inward Narrative
                          </h3>
                          <p className="text-slate-300">
                            Repeating dry bullet points ("Climate action" vs "EV fleet", "Multilingual" vs "Languages supported") is a common landing-page error. It causes cognitive fatigue and feels repetitive.
                          </p>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-350 font-medium text-slate-300">
                            <li><strong className="text-white">Clear Functional Division:</strong> The <strong className="text-amber-400 font-mono">Trust Bar</strong> now handles strictly cold structural facts (Green plates, commercial age, 24/7 channels).</li>
                            <li><strong className="text-white">Breathtaking Sensory Layout:</strong> The <strong className="text-amber-400 font-mono">Why Choose Us</strong> section has been completely repurposed into an editorial story grid. Instead of basic bullet text, we detail the true <strong className="text-white italic">"Omotenashi" Japanese service</strong> (white gloves, hot towels, bottled waters, flight delay backup) and <strong className="text-white">Eco-Quiet Electric Cruises</strong>, paired with luxury photography and real client quotes. This justifies the premium prices.</li>
                          </ul>
                          <div className="pt-2">
                            <button
                              onClick={() => scrollToComponent('why-choose-zengo-artistic')}
                              className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> Highlight Repurposed Experience Section
                            </button>
                          </div>
                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Column: Brief stats/actions overview (4 cols) */}
                <div className="lg:col-span-4 bg-slate-900 rounded-2xl p-5 border border-slate-800 text-xs">
                  <h4 className="font-sans font-bold text-slate-100 text-xs uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Scroll className="w-4 h-4 text-amber-500" /> Executive Features Included
                  </h4>
                  <ul className="space-y-2.5 text-slate-300 mb-5">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Active Airport Fare Estimator:</strong> Live calculator utilizing JPY thresholds with safety audits for passengers/luggage limits.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Integrated Itinerary timeline explorer:</strong> Let visitors examine day plans step-by-step.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Multi-channel Inquiry Hub:</strong> Specialized dashboards tracking personal, institutional, and agency leads.</span>
                    </li>
                  </ul>

                  <div className="space-y-2 pt-2 border-t border-slate-850">
                    <button
                      onClick={() => scrollToComponent('interactive-fare-calculator')}
                      className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-sans font-bold py-3 px-4 rounded-xl cursor-pointer text-center block uppercase tracking-widest leading-none duration-200"
                    >
                      Audit Fare Estimator Tool
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full border border-slate-800 bg-slate-950 text-slate-300 font-bold py-3 px-4 rounded-xl cursor-pointer text-center block uppercase tracking-widest duration-200 text-[10px]"
                    >
                      Close Deck and View Homepage
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
