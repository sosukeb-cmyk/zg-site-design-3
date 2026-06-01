/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CHARTERED_TOURS } from '../data';
import { Clock, CalendarRange, Navigation, ArrowRight, Eye, Sparkles, MapPin, Milestone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CharteredTour } from '../types';

export default function TourCatalog() {
  const [selectedTour, setSelectedTour] = useState<CharteredTour | null>(null);

  return (
    <section id="chartered-tours-catalog" className="w-full bg-white py-16 md:py-24 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
            Bespoke Exploration
          </span>
          <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
            Featured Chartered Tours
          </h2>
          <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
            Curated day itineraries across Japan\'s most breathtaking and historic regions. Conducted inside silent luxury cabins driven by premium local guides.
          </p>
        </div>

        {/* Masonry-like Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHARTERED_TOURS.slice(0, 3).map((tour) => (
            <div
              key={tour.id}
              className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo top */}
              <div className="relative overflow-hidden h-[240px] bg-slate-100">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10" />
                <img
                  src={tour.image}
                  alt={tour.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Float Duration Badge */}
                <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/50 z-20 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-[10px] text-white font-extrabold tracking-wider font-sans uppercase">
                    {tour.durationHours} Hours Private
                  </span>
                </div>

                {/* Subtitle / Location float footer */}
                <div className="absolute bottom-4 left-4 z-20 right-4">
                  <p className="text-[10px] text-amber-500 font-sans font-bold tracking-widest uppercase mb-1 drop-shadow-sm">
                    {tour.tags[0]}
                  </p>
                  <h3 className="text-white text-base font-bold font-sans tracking-tight leading-tight drop-shadow">
                    {tour.title}
                  </h3>
                </div>
              </div>

              {/* Text Area Center */}
              <div className="p-5 flex-grow">
                <p className="text-xs text-slate-600 leading-relaxed font-normal mb-5 line-clamp-3">
                  {tour.description}
                </p>

                {/* Micro Stops Visual tag lines */}
                <div className="flex flex-wrap gap-1.5 mb-5 border-t border-slate-100 pt-4">
                  <span className="text-[9px] font-bold text-slate-400 tracking-wider block w-full mb-1 uppercase">Sample Stops Included</span>
                  {tour.itinerary.slice(1, 4).map((stop, i) => (
                    <span 
                      key={i} 
                      className="text-[10px] bg-slate-50 text-slate-600 font-semibold px-2 py-1 rounded border border-slate-200/55 flex items-center gap-1"
                    >
                      <MapPin className="w-2.5 h-2.5 text-amber-600 shrink-0" />
                      {stop.name}
                    </span>
                  ))}
                  <span className="text-[10px] bg-slate-50 text-slate-400 font-semibold px-2 py-1 rounded border border-slate-200/40 italic">
                    +{tour.itinerary.length - 4} more
                  </span>
                </div>
              </div>

              {/* Price Tag & Dynamic Action button */}
              <div className="p-5 pt-0 bg-slate-50 border-t border-slate-150 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold block">Estimated Rate</span>
                  <p className="text-xs font-bold text-slate-800">
                    From <span className="text-sm font-sans font-extrabold text-amber-800">¥{tour.basePriceYen.toLocaleString()}</span>
                  </p>
                </div>
                
                <button
                  onClick={() => setSelectedTour(tour)}
                  type="button"
                  className="bg-slate-900 hover:bg-amber-600 text-white hover:text-slate-950 font-sans font-bold text-[10px] tracking-widest py-2.5 px-4 rounded-xl transition-all uppercase flex items-center gap-1 hover:shadow-md cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> Details
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Underlay Center See All Link */}
        <div className="text-center mt-12">
          <p className="text-xs font-semibold text-slate-500 mb-3 block">
            Looking for a custom course (Mt. Fuji, Shirakawa-go, of Kyoto Ancient Loop)?
          </p>
          <a
            href="#inquiry-section-modular"
            className="inline-flex items-center gap-1 text-xs font-sans font-bold text-amber-700 hover:text-slate-800 group transition-colors uppercase tracking-widest"
          >
            Request Custom Tour Proposal <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

      </div>

      {/* Dynamic Detailed Timeline Sidebar Overlay */}
      <AnimatePresence>
        {selectedTour && (
          <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-50 flex justify-end">
            {/* Clickable Underlay */}
            <div className="absolute inset-0" onClick={() => setSelectedTour(null)} />
            
            {/* Slide in Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-slate-200 z-10"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-60 bg-slate-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-slate-950/10 z-10" />
                  <img
                    src={selectedTour.image}
                    alt={selectedTour.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Close btn on image */}
                  <button
                    onClick={() => setSelectedTour(null)}
                    className="absolute top-4 right-4 bg-slate-950/70 hover:bg-slate-950 text-white rounded-full p-2 text-xs font-bold transition-colors shadow-lg z-30 cursor-pointer"
                    aria-label="Close"
                  >
                    ✕
                  </button>

                  <div className="absolute bottom-4 left-6 right-6 z-20">
                    <span className="text-[10px] text-amber-500 font-sans font-bold tracking-widest uppercase mb-1 block">
                      {selectedTour.tags.join(' • ')}
                    </span>
                    <h3 className="text-white text-xl md:text-2xl font-bold leading-tight font-sans">
                      {selectedTour.title}
                    </h3>
                  </div>
                </div>

                {/* Timeline description */}
                <div className="p-6 md:p-8">
                  <h4 className="font-sans font-bold text-slate-800 text-xs uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Milestone className="w-4 h-4 text-amber-600" /> Hourly Private Itinerary
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {selectedTour.description}
                  </p>

                  {/* Vertical Timestamps Stacker */}
                  <div className="relative border-l border-slate-200 pl-6 space-y-6">
                    {selectedTour.itinerary.map((stop, idx) => (
                      <div key={idx} className="relative group">
                        {/* Timeline Ball indicator */}
                        <div className="absolute -left-[31px] top-1 w-4.5 h-4.5 rounded-full bg-white border-2 border-amber-600 group-hover:bg-amber-600 transition-colors flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-amber-600 group-hover:bg-white rounded-full" />
                        </div>

                        {/* Text Block */}
                        <div>
                          <div className="flex flex-wrap items-baseline gap-2 mb-1">
                            <h5 className="font-sans font-bold text-[#1f2937] text-sm group-hover:text-amber-800 transition-colors">
                              {stop.name}
                            </h5>
                            <span className="bg-slate-100 text-slate-500 text-[9px] font-bold px-1.5 py-0.5 rounded">
                              ~{stop.durationHours} Hr{stop.durationHours !== 1 && 's'}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-slate-500 font-medium leading-relaxed leading-[1.4]">
                            {stop.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Action Drawer Footer */}
              <div className="p-6 md:p-8 bg-slate-50 border-t border-slate-150 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold block">Excursion Base Tariff</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold font-sans text-amber-800">¥{selectedTour.basePriceYen.toLocaleString()}</span>
                    <span className="text-[10px] text-slate-500 font-semibold font-mono">JPY / Route</span>
                  </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                  <button
                    onClick={() => setSelectedTour(null)}
                    className="flex-1 md:flex-none border border-slate-200 bg-white hover:border-slate-300 text-slate-700 font-sans font-semibold text-xs py-3 px-5 rounded-xl transition-colors cursor-pointer text-center"
                  >
                    Close
                  </button>
                  <a
                    href="#inquiry-section-modular"
                    onClick={() => setSelectedTour(null)}
                    className="flex-1 md:flex-none bg-amber-600 hover:bg-amber-500 text-slate-900 font-sans font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-md text-center inline-block cursor-pointer"
                  >
                    Inquire Tour Date
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
