/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AIRPORT_ROUTES, VEHICLES, CURRENT_VOUCHERS } from '../data';
import { Plane, Car, Users, Briefcase, Calendar, Clock, DollarSign, Gift, Check, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FareEstimator() {
  const [selectedRouteId, setSelectedRouteId] = useState(AIRPORT_ROUTES[0].id);
  const [selectedVehicleId, setSelectedVehicleId] = useState(VEHICLES[0].id);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  
  // Form Reservation State
  const [passengerCount, setPassengerCount] = useState(2);
  const [luggageCount, setLuggageCount] = useState(2);
  const [flightNo, setFlightNo] = useState('JL005');
  const [pickupDate, setPickupDate] = useState('2026-06-15');
  const [pickupTime, setPickupTime] = useState('14:30');
  const [isBooked, setIsBooked] = useState(false);

  const selectedRoute = AIRPORT_ROUTES.find(r => r.id === selectedRouteId) || AIRPORT_ROUTES[0];
  const selectedVehicle = VEHICLES.find(v => v.id === selectedVehicleId) || VEHICLES[0];

  // Base price combines route default price + vehicle adjustment factor
  // Alphard is base (multiplier 1.0), Sedan is 0.85, Mercedes V-Class is 1.15, Commuter VIP is 1.35
  const getMultiplier = (vid: string) => {
    if (vid === 'sedan_crown') return 0.85;
    if (vid === 'mercedes_vclass') return 1.15;
    if (vid === 'commuter_bus') return 1.35;
    return 1.0; // alphard
  };

  const originalRoutePrice = selectedRoute.basePriceYen;
  const rawCalculatedPrice = Math.round(originalRoutePrice * getMultiplier(selectedVehicle.id));
  const finalCalculatedPrice = Math.max(1000, rawCalculatedPrice - promoDiscount);

  // Safety capacity audits
  const isPassengerOverLimit = passengerCount > selectedVehicle.capacityPassengers;
  const isLuggageOverLimit = luggageCount > selectedVehicle.capacityLuggage;

  const handleApplyPromo = (codeToApply?: string) => {
    const targetCode = (codeToApply || promoCode).trim().toUpperCase();
    if (!targetCode) return;

    if (targetCode === 'WELCOME2026') {
      setPromoDiscount(3000);
      setPromoSuccess('¥3,000 off applied successfully!');
      setPromoError('');
    } else if (targetCode === 'ZENBUNDLE15') {
      setPromoDiscount(Math.round(rawCalculatedPrice * 0.15));
      setPromoSuccess('15% Grand Bundle discount applied successfully!');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try WELCOME2026 or ZENBUNDLE15.');
      setPromoSuccess('');
      setPromoDiscount(0);
    }
  };

  const handlePreclickPromo = (code: string) => {
    setPromoCode(code);
    handleApplyPromo(code);
  };

  return (
    <section id="interactive-fare-calculator" className="w-full bg-slate-50 py-16 md:py-24 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
            Real-Time Convenience
          </span>
          <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
            Interactive Airport Fare Estimator
          </h2>
          <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
            Configure your route and vehicle of choice to view an instant itemized luxury tariff estimate. Review safety caps and claim welcome vouchers instantly.
          </p>
        </div>

        {/* Workspace Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Estimator Config Frame (Left Side 7 cols) */}
          <div className="lg:col-span-7 bg-white shadow-md rounded-2xl p-6 md:p-8 border border-slate-200/60">
            <h3 className="font-sans font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
              1. Voyage Configuration
            </h3>

            <div className="space-y-6">
              {/* Route Selection */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest block mb-2">
                  Select Airport Course
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {AIRPORT_ROUTES.map((route) => (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => {
                        setSelectedRouteId(route.id);
                        // Recalculates dynamically
                      }}
                      className={`p-4 rounded-xl text-left border transition-all ${
                        selectedRouteId === route.id
                          ? 'border-amber-600 bg-amber-50/40 shadow-sm outline-none'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {route.from.split(' ')[1]}
                        </span>
                        <span className="text-xs font-serif font-semibold text-amber-800">
                          From ¥{route.basePriceYen.toLocaleString()}
                        </span>
                      </div>
                      <h4 className="font-sans font-bold text-slate-800 text-sm mt-2">
                        {route.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        ⇄ {route.to.split(' ')[0]}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Vehicle Select Section */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-widest block">
                    Choose Chauffeur Fleet Class
                  </label>
                  <span className="text-xs text-slate-500 font-semibold italic">
                    Capacity limits are monitored live
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {VEHICLES.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVehicleId(v.id)}
                      className={`p-3 rounded-xl text-center border flex flex-col items-center justify-between transition-all ${
                        selectedVehicleId === v.id
                          ? 'border-amber-600 bg-amber-50/40 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 bg-white'
                      }`}
                    >
                      <img
                        src={v.image}
                        alt={v.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-10 object-cover rounded-md mb-2 shadow-sm border border-slate-100"
                      />
                      <h5 className="font-sans font-bold text-slate-800 text-[11px] leading-tight">
                        {v.name.split(' ')[1] || v.name}
                      </h5>
                      <span className="text-[10px] text-slate-500 font-bold tracking-widest mt-1">
                        CP: {v.capacityPassengers}P • {v.capacityLuggage}L
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Passenger & Luggage Verification sliders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>Passenger Count: <strong className="text-slate-800">{passengerCount} Guests</strong></span>
                    <span>Max {selectedVehicle.capacityPassengers}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={passengerCount}
                    onChange={(e) => setPassengerCount(parseInt(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  {isPassengerOverLimit && (
                    <p className="text-[10.5px] text-amber-600 font-semibold flex items-center gap-1 mt-1">
                      <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                      Exceeds {selectedVehicle.name} seats limit.
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>Large Suitcases: <strong className="text-slate-800">{luggageCount} Bags</strong></span>
                    <span>Max {selectedVehicle.capacityLuggage}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="12"
                    value={luggageCount}
                    onChange={(e) => setLuggageCount(parseInt(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  {isLuggageOverLimit && (
                    <p className="text-[10.5px] text-amber-600 font-semibold flex items-center gap-1 mt-1">
                      <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                      Luggage exceeds cabin cargo recommendation.
                    </p>
                  )}
                </div>
              </div>

              {/* Extra Details Wizard Inputs (Tabbed appearance helper) */}
              <div className="border-t border-slate-150 pt-4 mt-4">
                <h4 className="font-sans font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">
                  2. Route Reservation Specifics
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Flight Number</label>
                    <input 
                      type="text" 
                      value={flightNo} 
                      onChange={(e) => setFlightNo(e.target.value)}
                      placeholder="e.g. JL50"
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs font-sans font-bold uppercase tracking-wider text-slate-700 focus:outline-none focus:border-amber-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Pickup Date</label>
                    <input 
                      type="date" 
                      value={pickupDate} 
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs font-sans text-slate-700 font-medium focus:outline-none focus:border-amber-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Estimated Time</label>
                    <input 
                      type="time" 
                      value={pickupTime} 
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full border border-slate-200 rounded-lg p-2 text-xs font-sans text-slate-700 font-medium focus:outline-none focus:border-amber-600"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Invoice Panel (Right side 5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-800 relative z-10">
            {/* Top gold badge decorative */}
            <div className="absolute top-0 right-6 w-16 h-1.5 bg-amber-600 rounded-b" />

            <h3 className="font-sans font-bold text-amber-500 text-[11px] tracking-[0.25em] uppercase mb-1">
              Guaranteed Luxury Tariff
            </h3>
            <h4 className="font-sans font-bold text-lg text-white tracking-tight mb-4">
              Estimated Receipt Summary
            </h4>

            {/* Custom Interactive Invoice Ledger */}
            <div className="space-y-4 border-b border-slate-800 pb-5">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase block">Course Basic Price</span>
                  <p className="text-slate-300 text-xs font-medium">{selectedRoute.name.split('(')[0]}</p>
                </div>
                <span className="text-sm font-semibold text-slate-200">
                  ¥{originalRoutePrice.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase block">Vehicle Class Coeff</span>
                  <p className="text-amber-500 text-xs font-bold">{selectedVehicle.name}</p>
                </div>
                <span className="text-xs font-semibold text-amber-500">
                  x {getMultiplier(selectedVehicle.id).toFixed(2)}
                </span>
              </div>

              {/* Show original booking price sub-total */}
              <div className="flex justify-between items-center border-t border-slate-800/80 pt-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Base Subtotal</span>
                <span className="text-sm font-bold text-slate-100">¥{rawCalculatedPrice.toLocaleString()}</span>
              </div>

              {promoDiscount > 0 && (
                <div className="flex justify-between items-center text-emerald-400 text-xs font-bold">
                  <span>Special Coupon Rebate</span>
                  <span>- ¥{promoDiscount.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Total Ledger Sum block */}
            <div className="py-5">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-extrabold text-amber-500 tracking-[0.2em] uppercase">
                  Final Grand Total
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  All Fees Inclusive
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-sans font-bold text-white tracking-tight">
                  ¥{finalCalculatedPrice.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400">JPY (No Hidden Surcharges)</span>
              </div>

              {selectedRoute.originalPriceYen && !promoDiscount && (
                <p className="text-[11px] text-slate-400 line-through mt-0.5">
                  Regular fare: ¥{Math.round(selectedRoute.originalPriceYen * getMultiplier(selectedVehicle.id)).toLocaleString()}
                </p>
              )}
            </div>

            {/* Promote Codes trigger buttons in sidebar */}
            <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700 mb-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                <Gift className="w-3 h-3 text-amber-500" /> Apply Private Promo Code
              </p>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="WELCOME2026"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  className="bg-slate-900 border border-slate-700 text-xs rounded-lg p-2 font-mono uppercase tracking-widest text-white w-full focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={() => handleApplyPromo()}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-sans font-bold text-xs px-3 rounded-lg transition-colors cursor-pointer"
                >
                  Verify
                </button>
              </div>
              
              {promoSuccess && <p className="text-[10.5px] text-emerald-400 font-semibold mb-2">{promoSuccess}</p>}
              {promoError && <p className="text-[10.5px] text-red-400 font-semibold mb-2">{promoError}</p>}

              <div className="flex flex-col gap-1.5 border-t border-slate-700/80 pt-2.5">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 block">Quick Vouchers (Click to Apply)</span>
                {CURRENT_VOUCHERS.map(v => (
                  <button
                    key={v.id}
                    onClick={() => handlePreclickPromo(v.code)}
                    type="button"
                    className="text-left text-[11px] font-medium text-amber-400/90 hover:text-amber-300 transition-colors bg-slate-900/50 hover:bg-slate-900 border border-slate-800 rounded p-1.5 flex justify-between items-center"
                  >
                    <span>{v.title}</span>
                    <strong className="font-mono text-xs text-white underline">{v.code}</strong>
                  </button>
                ))}
              </div>
            </div>

            {/* List key inclusions directly on Receipt mimicking high-end invoices */}
            <div className="space-y-2 mb-6">
              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-[0.2em] block">Standard Included Benefits:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-1.5">
                {selectedRoute.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[11.5px] text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Book Now Button trigger */}
            <button
              onClick={() => {
                if (isPassengerOverLimit || isLuggageOverLimit) {
                  alert("Please address passenger or luggage capacity warnings before submitting your request.");
                  return;
                }
                setIsBooked(true);
              }}
              className="w-full bg-amber-600 hover:bg-amber-500 font-sans font-bold text-sm text-slate-900 py-3.5 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-amber-600/10 transition-all text-center flex items-center justify-center gap-2 uppercase tracking-widest"
            >
              <ShieldCheck className="w-4 h-4 text-slate-900" /> Book Airport Transfer Now
            </button>

            <p className="text-[10px] text-slate-400 text-center mt-3">
              *Instant synchronization applies. Flight buffer coverage is guaranteed under MLIT licensing protocols.
            </p>
          </div>

        </div>

      </div>

      {/* Booking confirmation success modal overlay */}
      <AnimatePresence>
        {isBooked && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 pointer-events-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-lg p-6 md:p-8 text-center border border-amber-100 shadow-2xl relative"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5 border border-emerald-100">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <span className="text-amber-700 font-sans font-bold text-xs uppercase tracking-widest block mb-1">
                Booking Proposal Recorded
              </span>
              <h3 className="font-sans font-bold text-slate-900 text-xl md:text-2xl mb-2">
                O-MOTE-NASHI Sanctuary Queued
              </h3>
              <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto leading-relaxed">
                Thank you, your airport booking request for flight <strong className="text-slate-800 uppercase font-mono">{flightNo}</strong> on <strong className="text-slate-800">{pickupDate} ({pickupTime})</strong> has been successfully staged in local memory state! Our VIP concierges will reach out within minutes.
              </p>

              {/* Receipt Summary Inside Pop */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left max-w-sm mx-auto mb-6 text-xs text-slate-600 leading-normal space-y-1.5">
                <div className="flex justify-between"><span className="font-semibold text-slate-500">Service:</span><span className="font-bold text-slate-800">Airport Private Transfer</span></div>
                <div className="flex justify-between"><span className="font-semibold text-slate-500">Chauffeur Vehicle:</span><span className="font-bold text-slate-800">{selectedVehicle.name}</span></div>
                <div className="flex justify-between"><span className="font-semibold text-slate-500">Course Path:</span><span className="font-bold text-slate-800">{selectedRoute.from} ⇄ {selectedRoute.to.split('(')[0]}</span></div>
                <div className="flex justify-between border-t border-slate-200/80 pt-1.5 mt-1.5"><span className="font-extrabold text-amber-800">Local Stage JPY:</span><span className="font-extrabold text-amber-800">¥{finalCalculatedPrice.toLocaleString()} JPY</span></div>
              </div>

              <button
                onClick={() => setIsBooked(false)}
                className="bg-slate-900 text-white font-sans font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer w-full"
              >
                Return to Explore
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
