/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Globe, BadgePercent, Leaf, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TrustBar() {
  const [activeTrustId, setActiveTrustId] = useState<string | null>(null);

  const trustItems = [
    {
      id: 'mlit',
      icon: ShieldCheck,
      title: 'MLIT Certified Fleet',
      subtitle: 'License No. 1605',
      detailedTitle: 'MLIT Licensed & Insured (Green Plate)',
      details: 'Okawa Co., Ltd. operates a strictly green-plated commercial fleet, legally approved by the Japan Ministry of Land, Infrastructure, Transport and Tourism. Includes full liability coverages exceeding municipal mandates.'
    },
    {
      id: 'lang',
      icon: Globe,
      title: 'Multilingual Support',
      subtitle: 'English • 日本語 • 中文',
      detailedTitle: 'Global Concierge & Language Synchronization',
      details: 'Connect instantly with professional drivers fluent in English, Japanese, Mandarin Chinese, and Korean. Backed by our 24/7 client operations team to streamline sudden flight changes or local booking custom requests.'
    },
    {
      id: 'price',
      icon: BadgePercent,
      title: 'All-Inclusive Pricing',
      subtitle: 'Fixed Flat Rates',
      detailedTitle: '100% Guaranteed Upfront Tariffs',
      details: 'Avoid late surge fees, high-speed toll spikes, or fuel surcharges. The quoted price represents your final amount—covering Shuto Expressways, airport parking, meet & greet, luggage handling, and local taxes.'
    },
    {
      id: 'ev',
      icon: Leaf,
      title: 'Active EV Fleet',
      subtitle: 'Zero-Emission Focus',
      detailedTitle: 'Sustainable High-Acoustic Luxury Travel',
      details: 'Glide silently through historic districts and ancient pathways. Our modern fleet comprises luxury hybrid, electric, and low-acoustic VIP vehicles to align premium comfort with Japans pristine ecosystem.'
    },
    {
      id: 'since',
      icon: Calendar,
      title: 'Established Since 2019',
      subtitle: '7+ Years of Luxury',
      detailedTitle: 'A Legacy of Elite Japanese Chauffeur Care',
      details: 'Trusted for over seven years by international corporate executives, state delegations, luxury travel agents, and tourists demanding flawless logistics and spotless cabin sanctuaries.'
    }
  ];

  return (
    <section id="trust-indicator-bar" className="w-full bg-slate-50 border-y border-slate-200/80 py-6 md:py-8 transition-all relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Trust Bar */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 items-center justify-between divide-x-0 md:divide-x divide-slate-200/80">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTrustId === item.id;
            
            return (
              <div 
                key={item.id}
                onClick={() => setActiveTrustId(isActive ? null : item.id)}
                className={`flex flex-col items-center text-center px-3 cursor-pointer group transition-all duration-300 ${
                  index % 2 === 1 && 'max-md:border-l max-md:border-slate-200/80'
                }`}
              >
                <div className="mb-2 p-1.5 rounded-full bg-amber-50 group-hover:bg-amber-100 transition-colors">
                  <Icon className="w-5 h-5 text-amber-600 transition-transform group-hover:scale-110" />
                </div>
                <h4 className="font-sans font-semibold text-[13px] tracking-wide text-slate-800 uppercase group-hover:text-amber-800 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 font-medium tracking-tight mt-0.5">
                  {item.subtitle}
                </p>
                <span className="text-[10px] text-amber-600/70 opacity-0 group-hover:opacity-100 mt-1 transition-all flex items-center font-semibold">
                  Verify <ChevronRight className="w-2.5 h-2.5 ml-0.5" />
                </span>
              </div>
            );
          })}
        </div>

        {/* Detailed Trust Verification Drawer */}
        <AnimatePresence>
          {activeTrustId && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden mt-6 bg-white border border-amber-200/60 rounded-xl shadow-md cursor-default"
            >
              <div className="p-5 md:p-6 text-left relative">
                <button 
                  onClick={() => setActiveTrustId(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-sm font-semibold p-1"
                >
                  Close ✕
                </button>
                {trustItems.map((item) => {
                  if (item.id !== activeTrustId) return null;
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="flex gap-4 items-start pr-8">
                      <div className="p-3 bg-amber-50 rounded-lg text-amber-700 h-fit">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-sans font-bold text-slate-900 text-base md:text-lg">
                            {item.detailedTitle}
                          </h5>
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200/50">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Official Verification Passed
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-4xl">
                          {item.details}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
