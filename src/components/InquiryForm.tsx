/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Users, ClipboardList, CheckCircle, HelpCircle, Briefcase, Sparkles, Globe, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceInquiry } from '../types';

export default function InquiryForm() {
  const [activeTab, setActiveTab] = useState<'personal' | 'corporate' | 'partnership'>('personal');
  const [submittedForms, setSubmittedForms] = useState<ServiceInquiry[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastRefNo, setLastRefNo] = useState('');

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceDate, setServiceDate] = useState('');
  const [details, setDetails] = useState('');

  // Custom Options based on type
  const [frequency, setFrequency] = useState('one-time');
  const [partnershipType, setPartnershipType] = useState('hotel');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate simple premium inquiry reference ID
    const refNo = `ZEN-${Math.floor(100000 + Math.random() * 900000)}`;
    setLastRefNo(refNo);

    const newInquiry: ServiceInquiry = {
      id: refNo,
      type: activeTab,
      fullName,
      email,
      phone,
      company: activeTab !== 'personal' ? company : undefined,
      serviceDate: activeTab === 'personal' ? serviceDate : undefined,
      details: `${details} [Options: ${activeTab === 'corporate' ? `Frequency: ${frequency}` : activeTab === 'partnership' ? `Type: ${partnershipType}` : ''}]`,
      submittedAt: new Date().toLocaleTimeString()
    };

    setSubmittedForms([newInquiry, ...submittedForms]);
    setShowSuccess(true);
    
    // Clear Input Fields
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setServiceDate('');
    setDetails('');
  };

  const tabsInfo = [
    {
      id: 'personal',
      title: 'Personal Travel',
      description: 'Questions about family airport collections, custom high-end tours, or custom vacation driver itineraries.',
      icon: Users,
    },
    {
      id: 'corporate',
      title: 'Corporate Accounts',
      description: 'Streamlined invoicing, dedicated VIP executive accounts, and priority dispatch options for operations.',
      icon: Briefcase,
    },
    {
      id: 'partnership',
      title: 'Partnerships',
      description: 'Collaborate with luxury hotels, overseas travel agents, concierges, and regional tourism offices.',
      icon: Globe,
    },
  ];

  return (
    <section id="inquiry-section-modular" className="w-full bg-slate-50 py-16 md:py-24 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-amber-600 font-sans font-bold text-xs uppercase tracking-[0.25em] block mb-3">
            Concierge Direct Line
          </span>
          <h2 className="font-sans font-medium text-3xl md:text-4xl text-slate-900 tracking-tight leading-tight">
            Get in Touch With Us
          </h2>
          <p className="text-sm font-medium text-slate-500 max-w-xl mx-auto mt-4 leading-relaxed">
            Choose the specific inquiry category below to connect immediately with a dedicated Zen Go lead agent tailored to your logistics needs.
          </p>
        </div>

        {/* 3-Tab Deck Grid (Simulates the Wix layout cards, but functions as interactive toggles!) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {tabsInfo.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setShowSuccess(false);
                }}
                className={`p-6 rounded-2xl text-left border transition-all duration-300 relative cursor-pointer ${
                  isSelected 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-1 ring-amber-500/20' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-350 hover:shadow-sm'
                }`}
              >
                {/* Visual check indicator for selected */}
                {isSelected && (
                  <span className="absolute top-4 right-4 bg-amber-500 text-slate-950 p-1 rounded-full text-xs font-bold leading-none scale-75">
                    ✓
                  </span>
                )}
                
                <div className={`p-2.5 rounded-lg w-fit mb-4 ${isSelected ? 'bg-slate-800 text-amber-500' : 'bg-slate-100 text-slate-600'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <h3 className={`font-sans font-bold text-sm tracking-tight mb-2 ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                  {tab.title}
                </h3>
                <p className={`text-xs leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-500 font-medium'}`}>
                  {tab.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Modular Form Core Container */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-md border border-slate-200/80 p-6 md:p-10 relative">
          
          <AnimatePresence mode="wait">
            {!showSuccess ? (
              <motion.form 
                key="form-core"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
                  <span className="text-xs bg-amber-50 text-amber-800 font-bold px-3 py-1 rounded-full border border-amber-200/50 uppercase tracking-widest">
                    Inquiry Mode: {activeTab}
                  </span>
                  <span className="text-slate-400 text-xs font-medium">Please supply coordinates</span>
                </div>

                {/* Sub row grids */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-slate-600 text-[10px] font-bold uppercase tracking-widest block mb-1.5 focus:text-slate-900">
                      Full Client Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Richard Hendricks"
                      className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-500/20"
                    />
                  </div>

                  <div>
                    <label className="text-slate-600 text-[10px] font-bold uppercase tracking-widest block mb-1.5">
                      Operational Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="richard@piedpiper.com"
                      className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:border-amber-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-slate-600 text-[10px] font-bold uppercase tracking-widest block mb-1.5 block">
                      Telephone Coordinates (With Area Code) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+81 90-1234-5678"
                      className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  {activeTab !== 'personal' ? (
                    <div>
                      <label className="text-slate-600 text-[10px] font-bold uppercase tracking-widest block mb-1.5 block">
                        Institution / Agency Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Pied Piper Japan LLC"
                        className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="text-slate-600 text-[10px] font-bold uppercase tracking-widest block mb-1.5 block">
                        Preferred Departure Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={serviceDate}
                        onChange={(e) => setServiceDate(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  )}
                </div>

                {/* Mode Specific Dynamic Form Dropdowns */}
                {activeTab === 'corporate' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                    <label className="text-slate-700 text-[10px] font-extrabold uppercase tracking-widest block mb-1.5">
                      Estimated Monthly Transfer Density
                    </label>
                    <select
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700 focus:outline-none"
                    >
                      <option value="one-time">One-time VIP high delegation arrival</option>
                      <option value="frequency_low">Moderate (1 to 5 staff trips / month)</option>
                      <option value="frequency_high">Intense (6 to 20+ transfers / month)</option>
                      <option value="recurring">Contractual dedicated chauffeur (Daily dispatch)</option>
                    </select>
                  </motion.div>
                )}

                {activeTab === 'partnership' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                    <label className="text-slate-700 text-[10px] font-extrabold uppercase tracking-widest block mb-1.5">
                      Partnership Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {[
                        { value: 'hotel', label: '5-Star Resort / Ryokan' },
                        { value: 'agency', label: 'Inbound Travel Agency' },
                        { value: 'indie', label: 'Freelance Concierge' }
                      ].map(opt => (
                        <label key={opt.value} className="flex items-center gap-2 bg-white px-3 py-2 border rounded-lg cursor-pointer hover:bg-slate-100 p-2 text-xs font-bold text-slate-700">
                          <input 
                            type="radio" 
                            name="partner-opt" 
                            value={opt.value} 
                            checked={partnershipType === opt.value}
                            onChange={() => setPartnershipType(opt.value)}
                            className="accent-amber-600"
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Message TextArea */}
                <div>
                  <label className="text-slate-600 text-[10px] font-bold uppercase tracking-widest block mb-1.5 block">
                    Detailed Requirements / Route Specifications *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Provide airports, specific addresses, flight details, bulk baggage details, child seat allocations, or custom tour itineraries..."
                    className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-medium focus:outline-none focus:border-amber-600"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-amber-600 text-white hover:text-slate-950 font-sans font-bold text-xs uppercase tracking-[0.2em] py-4 rounded-xl shadow-md transition-all cursor-pointer text-center"
                >
                  Dispatch Private Message Inquiry
                </button>

              </motion.form>
            ) : (
              <motion.div 
                key="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="py-12 text-center"
              >
                <div className="w-16 h-16 bg-amber-50 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-200/65 shadow-inner">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <span className="text-amber-700 font-sans font-extrabold text-xs uppercase tracking-widest block mb-1">
                  Omotenashi Pipeline Connected
                </span>
                <h3 className="font-sans font-semibold text-slate-900 text-2xl mb-2">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto mb-6">
                  Thanks for connecting with us. Your communication token <strong className="text-slate-800 font-mono tracking-widest">{lastRefNo}</strong> has been logged in regional buffer memory. A Japanese VIP supervisor has been assigned to construct your customized fleet rates.
                </p>

                <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 max-w-sm mx-auto text-left text-[11.5px] leading-normal text-slate-500 mb-6 space-y-1">
                  <div className="flex justify-between"><span>Reference Code:</span><strong className="text-mono font-bold text-slate-800">{lastRefNo}</strong></div>
                  <div className="flex justify-between"><span>Channel Mode:</span><strong className="font-bold text-slate-800 capitalize">{activeTab} Direct</strong></div>
                  <div className="flex justify-between"><span>SLA Expected response:</span><strong className="font-bold text-slate-800">Under 15 Minutes</strong></div>
                </div>

                <div className="flex gap-2 justify-center max-w-xs mx-auto">
                  <button
                    onClick={() => setShowSuccess(false)}
                    type="button"
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 px-4 rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Simulated Leads Dashboard for satisfying live interaction */}
          {submittedForms.length > 0 && (
            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4 text-slate-400" /> Staged Session Proposals Log ({submittedForms.length})
              </h4>
              <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-2">
                {submittedForms.map((sh, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-200/60 flex justify-between items-center text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-slate-800">{sh.fullName}</strong>
                        <span className="text-[10px] bg-slate-200/80 text-slate-600 px-1.5 py-0.5 rounded font-bold capitalize">{sh.type}</span>
                      </div>
                      <p className="text-slate-500 text-[11px] truncate max-w-md mt-0.5">{sh.details}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-[10px] text-amber-700 font-bold block">{sh.id}</span>
                      <span className="text-slate-400 text-[10px]">{sh.submittedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
