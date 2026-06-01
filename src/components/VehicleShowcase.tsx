/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { VEHICLES } from '../data';
import { Users, Briefcase, Sparkles, HelpCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function VehicleShowcase() {
  const [activeTab, setActiveTab] = useState<'all' | 'van' | 'sedan' | 'minibus'>('all');

  const filteredVehicles = activeTab === 'all' 
    ? VEHICLES 
    : VEHICLES.filter((v) => v.type === activeTab);

  return (
    <section id="fleet-showcase-modular" className="w-full bg-slate-50 py-16 md:py-24 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-2">
              Chauffeur Standards
            </span>
            <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
              Our Professional Fleet
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-2 leading-relaxed">
              Experience silence, spacious headroom, and flawless cleanliness. Every vehicle in our fleet is MLIT-registered and undergo thorough twice-daily structural inspections.
            </p>
          </div>

          {/* Filtering buttons row */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Complete Fleet' },
              { id: 'van', label: 'Executive Vans' },
              { id: 'sedan', label: 'Elite Sedans' },
              { id: 'minibus', label: 'Group Coaches' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-xs font-bold tracking-wider rounded-lg border uppercase transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-slate-950 text-white border-slate-950 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={vehicle.id}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                {/* Photo Top */}
                <div className="relative overflow-hidden h-44 bg-slate-100">
                  <div className="absolute inset-0 bg-slate-950/10 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Class Badge */}
                  <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-amber-500 text-[9px] font-sans font-bold tracking-widest uppercase px-2.5 py-1 rounded-md border border-amber-500/10 z-25">
                    {vehicle.type.toUpperCase() === 'MINIBUS' ? 'COACH' : vehicle.type.toUpperCase()}
                  </span>
                </div>

                {/* Info Center */}
                <div className="p-5 flex-grow">
                  <div className="mb-2">
                    <h3 className="font-sans font-extrabold text-slate-800 text-sm tracking-tight">
                      {vehicle.name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase font-semibold text-amber-700/80 mt-0.5">
                      {vehicle.jpName}
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4 line-clamp-3">
                    {vehicle.description}
                  </p>

                  {/* Operational capacities indices */}
                  <div className="grid grid-cols-2 gap-2 border-y border-slate-100 py-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-slate-100 text-slate-600">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Passengers</span>
                        <span className="text-xs font-bold text-slate-700">Up to {vehicle.capacityPassengers}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-slate-100 text-slate-600">
                        <Briefcase className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Luggage Limit</span>
                        <span className="text-xs font-bold text-slate-700">Up to {vehicle.capacityLuggage}</span>
                      </div>
                    </div>
                  </div>

                  {/* Core Amenities bullets */}
                  <span className="text-[9px] font-bold text-slate-400 tracking-wider block uppercase mb-2">Exclusive Cabin Features</span>
                  <div className="space-y-1.5">
                    {vehicle.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                        <div className="w-1 h-1 rounded-full bg-amber-500" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sub-Pricing block Footer */}
                <div className="p-5 pt-0 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold block">Tours Standard</span>
                    <span className="text-xs font-bold text-slate-800">¥{vehicle.baseHourlyRate.toLocaleString()}/Hr</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold block">Airport Factor</span>
                    <span className="text-xs font-bold text-slate-800">x{vehicle.id === 'sedan_crown' ? '0.85' : vehicle.id === 'mercedes_vclass' ? '1.15' : vehicle.id === 'commuter_bus' ? '1.35' : '1.00'}</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
