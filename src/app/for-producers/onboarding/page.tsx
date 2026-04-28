"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  MapPin, 
  Globe, 
  Mail, 
  CheckCircle, 
  ArrowRight, 
  ChevronLeft,
  Camera,
  Layers,
  Award
} from "lucide-react";
import Link from "next/link";

const steps = [
  { id: 1, title: "Brand Identity", icon: <Building2 size={20} /> },
  { id: 2, title: "Location & Ethos", icon: <MapPin size={20} /> },
  { id: 3, title: "Portfolio", icon: <Layers size={20} /> },
  { id: 4, title: "Verification", icon: <Award size={20} /> },
];

export default function ProducerOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [complete, setComplete] = useState(false);

  const next = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      setComplete(true);
    }
  };

  const prev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-ink flex flex-col items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1592480585153-b5e0bd96ff52?w=1800&h=1200&fit=crop')] bg-cover bg-center mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/90 to-ink" />

      <div className="relative w-full max-w-2xl z-10">
        {!complete ? (
          <>
            {/* Header */}
            <div className="text-center mb-12">
              <Link href="/" className="font-display text-3xl text-gold mb-4 inline-block">Craft Stack</Link>
              <h1 className="text-cream text-2xl font-display mt-4">Producer Onboarding</h1>
              <p className="text-cream/40 text-sm mt-2 font-body">List your brand in the world's finest craft directory.</p>
            </div>

            {/* Progress Nav */}
            <div className="flex items-center justify-between mb-12 relative">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 z-0" />
              {steps.map((step) => (
                <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    currentStep >= step.id ? "bg-copper border-copper text-cream" : "bg-ink border-white/10 text-white/30"
                  }`}>
                    {currentStep > step.id ? <CheckCircle size={20} /> : step.icon}
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold hidden md:block ${
                    currentStep >= step.id ? "text-copper" : "text-white/20"
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
            </div>

            {/* Form Content */}
            <div className="glass p-8 md:p-12 rounded-sm border-white/10 min-h-[400px] flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-grow"
                >
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <h2 className="text-xl font-display text-cream mb-6">Brand Identity</h2>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Company Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm" placeholder="e.g. Copper Grain Distillery" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Drink Category</label>
                          <select className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm appearance-none">
                            <option>Spirits</option>
                            <option>Beer</option>
                            <option>Wine</option>
                            <option>Cider</option>
                            <option>Mead</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Founding Year</label>
                          <input type="text" className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm" placeholder="YYYY" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Brand Logo</label>
                        <div className="w-full border-2 border-dashed border-white/10 rounded-sm p-8 flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors cursor-pointer">
                          <Camera size={24} className="text-white/20" />
                          <span className="text-xs text-white/30">Upload SVG or PNG (Transparent background preferred)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <h2 className="text-xl font-display text-cream mb-6">Location & Ethos</h2>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Production Region</label>
                        <select className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm appearance-none">
                          <option>Highlands, Scotland</option>
                          <option>Yorkshire, England</option>
                          <option>Somerset, England</option>
                          <option>Speyside, Scotland</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Your Brand Story (Max 300 words)</label>
                        <textarea className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm h-32" placeholder="Tell the world about your ingredients, methods and heritage..." />
                      </div>
                      <div className="flex flex-wrap gap-4 pt-4">
                        {["Organic Certified", "B-Corp", "Carbon Neutral", "Family Owned"].map(tag => (
                          <label key={tag} className="flex items-center gap-2 cursor-pointer group">
                            <div className="w-4 h-4 border border-white/20 rounded-sm group-hover:border-copper transition-colors" />
                            <span className="text-xs text-white/60">{tag}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <h2 className="text-xl font-display text-cream mb-6">Initial Portfolio</h2>
                      <p className="text-xs text-white/40 mb-8">You can list up to 3 core products on the Essential tier. Upgrade later for unlimited listings.</p>
                      
                      <div className="p-4 border border-copper/30 bg-copper/5 rounded-sm flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white/10 rounded-sm" />
                          <div>
                            <p className="text-sm font-medium text-cream">Add your first product</p>
                            <p className="text-[10px] text-white/30 uppercase tracking-widest">Name, style, ABV, RRP</p>
                          </div>
                        </div>
                        <button className="text-copper"><ArrowRight size={20} /></button>
                      </div>

                      <div className="pt-8 space-y-4">
                        <label className="block text-xs uppercase tracking-widest text-cream/40">Distribution Status</label>
                        <div className="grid grid-cols-2 gap-4">
                          {["Direct to Consumer", "Wholesale Only", "Both", "Export Ready"].map(opt => (
                            <button key={opt} className="p-4 bg-white/5 border border-white/10 text-xs text-white/60 hover:border-copper transition-colors text-left rounded-sm">{opt}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <h2 className="text-xl font-display text-cream mb-6">Verification</h2>
                      <div className="bg-gold/5 border border-gold/20 p-6 rounded-sm">
                        <p className="text-sm text-gold/80 leading-relaxed font-body">
                          Craft Stack verifies all independent producers to maintain directory integrity. 
                          By submitting, you confirm you are an independent entity as defined by our charter.
                        </p>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Trade Contact Email</label>
                          <input type="email" className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm" placeholder="sales@yourbrand.com" />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-cream/40 mb-2">Website URL</label>
                          <input type="text" className="w-full bg-white/5 border border-white/10 p-4 text-cream focus:outline-none focus:border-copper transition-colors rounded-sm" placeholder="https://www.yourbrand.com" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-4">
                        <input type="checkbox" className="accent-copper" />
                        <span className="text-xs text-white/40 leading-relaxed">I agree to the Producer Terms of Service and Charter of Independence.</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-12 border-t border-white/5 mt-auto">
                <button 
                  onClick={prev}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest disabled:opacity-0"
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <button 
                  onClick={next}
                  className="btn-gold"
                >
                  {currentStep === steps.length ? "Complete Application" : "Continue"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-12 glass border-gold/30"
          >
            <div className="w-20 h-20 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center mx-auto mb-8">
              <CheckCircle size={40} className="text-gold" />
            </div>
            <h2 className="font-display text-4xl text-cream mb-4">Application Submitted</h2>
            <p className="text-cream/60 leading-relaxed mb-8 max-w-md mx-auto">
              Your brand is now in the verification queue. Our tasting panel will review your application 
              within 48 hours. You'll receive an email once your profile is live.
            </p>
            <div className="flex flex-col gap-4 max-w-xs mx-auto">
              <Link href="/for-producers" className="btn-gold w-full justify-center">Return to Producers Hub</Link>
              <Link href="/" className="text-white/40 text-xs uppercase tracking-widest font-bold hover:text-white transition-colors">Go to Homepage</Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
