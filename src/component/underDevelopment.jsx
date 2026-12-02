import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Hammer, ChevronLeft, Globe } from 'lucide-react';

const UnderDevelopment = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      {/* Main Glass Card */}
      <div className="relative w-full max-w-2xl bg-white/40 backdrop-blur-xl border border-white/20 rounded-3xl p-12 shadow-2xl overflow-hidden">
        
        {/* Background Decorative Blobs */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl animate-pulse delay-700" />

        <div className="relative z-10 flex flex-col items-center text-center">
          
          {/* Animated Icon Header */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl scale-150 animate-pulse" />
            <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-xl transform rotate-12 hover:rotate-0 transition-transform duration-500">
              <Hammer className="text-white w-12 h-12 animate-bounce" />
            </div>
            <Settings className="absolute -top-2 -right-2 text-emerald-500 w-8 h-8 animate-spin-slow" />
          </div>

          {/* Text Content */}
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Feature Under <br /> 
            <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
              Construction
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-md mb-10 leading-relaxed">
            We're currently fine-tuning this module for the <span className="font-bold text-slate-800">MES_PORTAL</span>. 
            Hang tight, we'll be live very soon!
          </p>

          {/* Progress Indicator */}
          <div className="w-full max-w-xs bg-slate-200 h-2 rounded-full mb-12 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full w-[65%] rounded-full relative">
              <div className="absolute top-0 right-0 w-2 h-full bg-white/40 animate-ping" />
            </div>
            <div className="flex justify-between mt-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>Development</span>
              <span>65% Complete</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg hover:shadow-slate-400/30 active:scale-95"
            >
              <ChevronLeft size={20} />
              Go Back
            </button>
            
            <button 
              className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-sm active:scale-95"
            >
              <Globe size={18} />
              Visit Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnderDevelopment;