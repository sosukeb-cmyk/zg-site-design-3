/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { EDITORIAL_FEATURES } from '../data';
import { Sparkles, Leaf, MapPin, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  return (
    <section id="why-choose-zengo-artistic" className="w-full bg-white py-16 md:py-24 transition-all">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
            Crafting Safe Sanctuaries
          </span>
          <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
            The Zen Go Experience: <br />
            <span className="font-serif italic text-amber-700">Omotenashi</span> on Every Highway
          </h2>
          <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
            By avoiding cookie-cutter checklists, we offer a dedicated journey defined by absolute discretion, environmental quiet, and impeccable elite execution.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="space-y-20 md:space-y-28">
          {EDITORIAL_FEATURES.map((feature, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={feature.id}
                className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Visual Half */}
                <div className="w-full md:w-1/2 relative group">
                  {/* Elegant floating background frame */}
                  <div className="absolute -inset-2 bg-gradient-to-tr from-amber-50 to-slate-100 rounded-2xl -z-10 opacity-70 group-hover:scale-[1.02] transition-transform duration-500" />
                  
                  {/* Elegant thin golden corner accent */}
                  <div className={`absolute top-0 ${isEven ? 'left-0' : 'right-0'} w-12 h-12 border-t-2 border-l-2 border-amber-600/30 rounded-tl-xl pointer-events-none`} />
                  
                  <img
                    src={feature.photoUrl}
                    alt={feature.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-[320px] md:h-[420px] object-cover rounded-xl shadow-lg border border-slate-200/50 transform group-hover:scale-[1.01] transition-transform duration-500"
                  />
                  
                  {/* Custom Overlay Feature Card */}
                  <div className={`absolute bottom-4 ${isEven ? 'right-4' : 'left-4'} bg-white/95 backdrop-blur-md p-4 rounded-lg shadow-md border border-slate-100 max-w-xs`}>
                    <div className="flex items-center gap-2 mb-1">
                      {feature.id === 'omotenashi' ? (
                        <Sparkles className="w-4 h-4 text-amber-600" />
                      ) : (
                        <Leaf className="w-4 h-4 text-emerald-600" />
                      )}
                      <span className="text-[10px] font-sans font-bold tracking-widest text-slate-800 uppercase">
                        {feature.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium leading-relaxed italic">
                      {feature.id === 'omotenashi' 
                        ? 'White gloves, private mineral waters, and immaculate gate meet-and-greets standard.' 
                        : 'No carbon footprints or combustion roar through historical mountain road passes.'}
                    </p>
                  </div>
                </div>

                {/* Text Content Half */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <span className="text-amber-700 font-sans font-extrabold text-[11px] tracking-widest uppercase mb-2">
                    {feature.badge}
                  </span>
                  <h3 className="font-sans font-semibold text-2xl md:text-3xl text-slate-800 tracking-tight leading-tight mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                    {feature.description}
                  </p>

                  {/* High Quality Quote Graphic block */}
                  <div className="bg-slate-50 border-l-4 border-amber-500/80 p-5 rounded-r-xl">
                    <Quote className="w-6 h-6 text-amber-500/50 mb-1" />
                    <p className="text-xs text-slate-700 italic font-medium leading-relaxed">
                      {feature.highlightText}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Verified Luxury Client Review
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
