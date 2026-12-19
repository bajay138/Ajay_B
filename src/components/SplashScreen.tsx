import React from 'react';
import { useApp } from '../context/AppContext';
import { SmartCareLogo } from './SmartCareLogo';
import { translations } from '../utils/translations';
import { ArrowRight, Sparkles, Heart, ShieldCheck, Globe } from 'lucide-react';

export const SplashScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const { language, setLanguage, isAssistiveMode, speakText } = useApp();
  const t = translations[language];

  return (
    <div className={`min-h-screen flex flex-col justify-between relative overflow-hidden select-none ${
      isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-gradient-to-b from-white via-blue-50/40 to-teal-50/60'
    }`}>
      {/* Top Bar with Language Toggle */}
      <div className="pt-6 px-6 flex justify-between items-center z-10 max-w-md mx-auto w-full">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/60 text-blue-700 text-xs font-semibold backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>AI Healthcare</span>
        </div>

        {/* Language selector */}
        <div className="flex items-center gap-1 bg-white/80 p-1 rounded-full shadow-sm border border-slate-200">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 text-xs rounded-full font-bold transition ${
              language === 'en' ? 'bg-[#1652C5] text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('ta')}
            className={`px-2.5 py-1 text-xs rounded-full font-bold transition ${
              language === 'ta' ? 'bg-[#059669] text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            தமிழ்
          </button>
        </div>
      </div>

      {/* Center Branding matching Screen 1 in mockup */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center z-10 max-w-md mx-auto w-full">
        {/* Glow backdrop behind logo */}
        <div className="relative mb-6">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
          <SmartCareLogo
            size="xl"
            showText={true}
            showTagline={true}
            theme={isAssistiveMode ? 'assistive' : 'light'}
          />
        </div>

        {/* Slogan */}
        <div className="mt-8 space-y-2">
          <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
          }`}>
            {t.yourHealthOurPriority}
          </h2>
          <p className={`text-sm max-w-xs mx-auto leading-relaxed ${
            isAssistiveMode ? 'text-yellow-100' : 'text-slate-500'
          }`}>
            {language === 'ta'
              ? 'உங்கள் உடல்நலத் தரவுகள் • AI பகுப்பாய்வு • மருந்து நினைவூட்டல் • அவசர கால பாதுகாப்பு'
              : 'User health data → AI analysis → Risk indication → Smart Reminders & Alert'}
          </p>
        </div>

        {/* Feature Highlights Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-xs">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
            <Heart className="w-3 h-3 text-red-500 fill-red-500" /> Vitals Monitor
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
            <ShieldCheck className="w-3 h-3 text-emerald-600" /> Prescription OCR
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100">
            <Sparkles className="w-3 h-3 text-purple-600" /> AI Doctor Notes
          </span>
        </div>
      </div>

      {/* Bottom Wave Graphic & CTA Button */}
      <div className="relative w-full overflow-hidden">
        {/* Abstract wave SVG matching Screen 1 */}
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-36 object-cover pointer-events-none opacity-80"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waveGrad)"
            d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,176C960,203,1056,213,1152,192C1248,171,1344,117,1392,90.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>

        {/* Get Started Button */}
        <div className="absolute inset-x-0 bottom-6 px-6 max-w-md mx-auto">
          <button
            onClick={() => {
              onStart();
              if (isAssistiveMode) speakText('Welcome to Smart Care');
            }}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#1652C5] via-[#0284C7] to-[#059669] text-white font-bold text-base shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.getStarted}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
