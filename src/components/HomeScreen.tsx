import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  FileText,
  FileCheck2,
  Clock,
  Heart,
  Mic,
  Grid,
  ChevronRight,
  Sparkles,
  Droplet,
  Calendar,
  AlertCircle,
  Activity,
  Plus,
  Stethoscope,
  ShieldAlert,
} from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const {
    profile,
    language,
    isAssistiveMode,
    setActiveScreen,
    checkups,
    medicines,
    waterDrunkMl,
    addWater,
    speakText,
  } = useApp();

  const t = translations[language];
  const latestCheckup = checkups[0];
  const pendingMedicines = medicines.filter((m) => m.status === 'pending');

  const [showMoreActions, setShowMoreActions] = useState(false);

  const quickActions = [
    {
      id: 'prescription',
      title: t.prescriptionAnalysis,
      icon: FileText,
      iconBg: 'bg-purple-100 text-purple-700',
      badge: 'OCR + AI',
      screen: 'prescription',
    },
    {
      id: 'report',
      title: t.reportAnalysis,
      icon: FileCheck2,
      iconBg: 'bg-cyan-100 text-cyan-700',
      badge: t.askMyReport,
      screen: 'report',
    },
    {
      id: 'reminders',
      title: t.medicineReminder,
      icon: Clock,
      iconBg: 'bg-amber-100 text-amber-700',
      badge:
        medicines.length === 0
          ? language === 'ta'
            ? 'சேர்க்கவும்'
            : 'Add'
          : pendingMedicines.length > 0
          ? `${pendingMedicines.length} due`
          : 'Done',
      screen: 'reminders',
    },
    {
      id: 'dashboard',
      title: t.healthDashboard,
      icon: Heart,
      iconBg: 'bg-rose-100 text-rose-700',
      badge: 'Vitals & Trends',
      screen: 'history',
    },
    {
      id: 'voice',
      title: t.voiceAssistant,
      icon: Mic,
      iconBg: 'bg-blue-100 text-blue-700',
      badge: language === 'ta' ? 'தமிழ் & EN' : 'Voice Q&A',
      screen: 'voice',
    },
    {
      id: 'more',
      title: t.more,
      icon: Grid,
      iconBg: 'bg-slate-100 text-slate-700',
      badge: '5+ Tools',
      screen: 'more',
    },
  ];

  return (
    <div className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
      isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
    }`}>
      {/* User Greeting & Profile Thumbnail matching Screen 3 */}
      <div className="flex items-center justify-between pt-1">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-1.5">
            <span>{t.greeting}, {profile.name || 'User'}!</span>
            <span className="inline-block animate-bounce">👋</span>
          </h1>
          <p className={`text-xs sm:text-sm font-medium ${
            isAssistiveMode ? 'text-yellow-200' : 'text-slate-500'
          }`}>
            {t.howCanHelp}
          </p>
        </div>

        {/* Profile Avatar */}
        <button
          onClick={() => setActiveScreen('login')}
          className="relative group cursor-pointer focus:outline-none"
          title={language === 'ta' ? 'சுயவிவரம் / உள்நுழைவு மாற்றுக' : 'Edit Login Profile'}
        >
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-teal-500/40 p-0.5 shadow-sm group-hover:scale-105 transition-transform bg-white">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80'}
              alt={profile.name || 'User'}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></span>
        </button>
      </div>

      {/* Hero Card: AI Health Assistant matching Screen 3 */}
      <div
        onClick={() => {
          setActiveScreen('ai-chat');
          if (isAssistiveMode) speakText('Opening AI Health Assistant');
        }}
        className={`relative overflow-hidden rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] ${
          isAssistiveMode
            ? 'bg-yellow-950 border-2 border-yellow-400 text-yellow-300'
            : 'bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20'
        }`}
      >
        {/* Background decorative soft orbs */}
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-2xl shadow-inner">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-extrabold text-base sm:text-lg tracking-tight">
                  {t.aiAssistantTitle}
                </h3>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400 text-slate-900 uppercase">
                  Active
                </span>
              </div>
              <p className={`text-xs ${isAssistiveMode ? 'text-yellow-200' : 'text-blue-100'}`}>
                {t.aiAssistantSubtitle}
              </p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <ChevronRight className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* 6 Quick Actions Grid (3x2) matching Screen 3 */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {language === 'ta' ? 'முக்கிய வசதிகள்' : 'Quick Actions'}
          </h2>
          <span className="text-[11px] text-teal-600 font-semibold cursor-pointer" onClick={() => setShowMoreActions(!showMoreActions)}>
            {showMoreActions ? 'Close' : 'View All'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => {
                  if (action.id === 'more') {
                    setShowMoreActions(!showMoreActions);
                  } else {
                    setActiveScreen(action.screen);
                    if (isAssistiveMode) speakText(`Opening ${action.title}`);
                  }
                }}
                className={`p-3 rounded-2xl text-center flex flex-col items-center justify-between transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                  isAssistiveMode
                    ? 'bg-neutral-900 border border-yellow-400/80 text-yellow-300 py-4'
                    : 'bg-white border border-slate-100 shadow-sm hover:border-teal-200'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2 ${action.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className={`font-bold text-xs sm:text-[13px] leading-tight line-clamp-2 ${
                  isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
                }`}>
                  {action.title}
                </h4>
                <span className={`mt-1.5 text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                  isAssistiveMode ? 'bg-yellow-400 text-black' : 'bg-slate-100 text-slate-500'
                }`}>
                  {action.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Tools Drawer (if More is clicked) */}
      {showMoreActions && (
        <div className={`p-4 rounded-2xl border space-y-3 animate-in fade-in slide-in-from-top-2 ${
          isAssistiveMode ? 'bg-neutral-950 border-yellow-400 text-yellow-300' : 'bg-teal-50/70 border-teal-100'
        }`}>
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-sm text-teal-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>{language === 'ta' ? 'கூடுதல் வசதிகள்' : 'Specialized Healthcare Tools'}</span>
            </h4>
            <button onClick={() => setShowMoreActions(false)} className="text-xs text-slate-400 font-bold">
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setActiveScreen('symptoms')}
              className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-left flex items-center gap-2 hover:bg-teal-50"
            >
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <Stethoscope className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs text-slate-800">{t.symptomGuide}</p>
                <p className="text-[10px] text-slate-500">Urgency & Triage</p>
              </div>
            </button>

            <button
              onClick={() => setActiveScreen('appointments')}
              className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-left flex items-center gap-2 hover:bg-teal-50"
            >
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs text-slate-800">{t.doctorAppointment}</p>
                <p className="text-[10px] text-slate-500">Upcoming & Booking</p>
              </div>
            </button>

            <button
              onClick={() => setActiveScreen('digital-locker')}
              className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-left flex items-center gap-2 hover:bg-teal-50"
            >
              <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs text-slate-800">{t.digitalLocker}</p>
                <p className="text-[10px] text-slate-500">PDFs & Prescriptions</p>
              </div>
            </button>

            <button
              onClick={() => setActiveScreen('emergency')}
              className="p-2.5 rounded-xl bg-white border border-red-200 text-left flex items-center gap-2 hover:bg-red-50"
            >
              <div className="p-2 rounded-lg bg-red-100 text-red-600">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs text-red-700">{t.emergencySupport}</p>
                <p className="text-[10px] text-red-500">SOS & GPS Location</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Quick Info Motivation Banner matching Screen 3 */}
      <div className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-colors ${
        isAssistiveMode
          ? 'bg-neutral-900 border-yellow-400 text-yellow-200'
          : 'bg-emerald-50/70 border-emerald-100 text-emerald-950'
      }`}>
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
          <span className="text-xl">🌱</span>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            {language === 'ta' ? 'தினசரி ஊக்கம்' : 'Quick Info'}
          </p>
          <p className="text-xs sm:text-[13px] leading-relaxed font-medium">
            {t.quickInfo}
          </p>
        </div>
      </div>

      {/* Current Health Summary Card */}
      {latestCheckup ? (
        <div className={`p-4 rounded-2xl border transition-all ${
          isAssistiveMode
            ? 'bg-neutral-900 border-yellow-400 text-yellow-300'
            : 'bg-white border-slate-100 shadow-sm'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" />
              <h3 className="font-extrabold text-xs sm:text-sm uppercase tracking-wider text-slate-500">
                {language === 'ta' ? 'சமீபத்திய உடல்நிலை' : 'Latest Vitals'} • {latestCheckup.monthKey}
              </h3>
            </div>
            <button
              onClick={() => setActiveScreen('history')}
              className="text-xs font-bold text-[#1652C5] hover:underline flex items-center gap-0.5"
            >
              <span>{language === 'ta' ? 'அனைத்தும்' : 'Details'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] text-slate-500 font-semibold">{t.bloodPressure}</p>
              <p className="text-sm font-extrabold text-slate-800">{latestCheckup.bloodPressure.split(' ')[0]}</p>
              <span className="text-[9px] text-emerald-600 font-bold">● Normal</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] text-slate-500 font-semibold">{t.heartRate}</p>
              <p className="text-sm font-extrabold text-slate-800">{latestCheckup.heartRate} <span className="text-[10px] font-normal">bpm</span></p>
              <span className="text-[9px] text-emerald-600 font-bold">● Stable</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] text-slate-500 font-semibold">{t.temperature}</p>
              <p className="text-sm font-extrabold text-slate-800">{latestCheckup.temperature} <span className="text-[10px] font-normal">°C</span></p>
              <span className="text-[9px] text-emerald-600 font-bold">● Normal</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-[10px] text-slate-500 font-semibold">{t.weight}</p>
              <p className="text-sm font-extrabold text-slate-800">{latestCheckup.weightKg} <span className="text-[10px] font-normal">kg</span></p>
              <span className="text-[9px] text-teal-600 font-bold">● Healthy</span>
            </div>
          </div>
        </div>
      ) : (
        <div
          onClick={() => setActiveScreen('history')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer hover:border-teal-300 flex items-center justify-between ${
            isAssistiveMode
              ? 'bg-neutral-900 border-yellow-400 text-yellow-300'
              : 'bg-white border-slate-100 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm text-slate-800">
                {language === 'ta' ? 'மாதாந்திர உடற்பரிசோதனை பதிவேற்றுக' : 'Upload Monthly Checkup Report'}
              </h4>
              <p className="text-[11px] text-slate-400 font-medium">
                {language === 'ta' ? 'அறிக்கையை பதிவேற்றி இரத்த அழுத்தம் & உடல்நிலையைக் காண்க' : 'Upload report to track BP, heart rate & vitals'}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>
      )}

      {/* Hydration Tracker Card */}
      <div
        className={`p-4 rounded-2xl border transition-all ${
          isAssistiveMode
            ? 'bg-neutral-900 border-yellow-400 text-yellow-300'
            : 'bg-gradient-to-r from-cyan-50 via-blue-50 to-teal-50 border-cyan-200/80 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-700 flex items-center justify-center shrink-0 shadow-inner">
              <Droplet className="w-5 h-5 fill-cyan-500" />
            </div>
            <div>
              <h4 className="font-black text-xs sm:text-sm text-cyan-950 tracking-tight leading-snug">
                {language === 'ta'
                  ? 'ஒரு நாளைக்கு 5L தண்ணீர் குடிக்க வேண்டும்'
                  : 'Daily Goal: Drink 5L Water (5 Litres / Day)'}
              </h4>
              <p className="text-[11px] text-cyan-800 font-semibold">
                {language === 'ta'
                  ? `குடித்தது: ${(waterDrunkMl / 1000).toFixed(1)}L / 5.0L (${waterDrunkMl} ml / 5000 ml)`
                  : `Consumed: ${(waterDrunkMl / 1000).toFixed(1)}L / 5.0L (${waterDrunkMl} ml / 5000 ml)`}
              </p>
            </div>
          </div>

          <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-800 shrink-0">
            {Math.round((waterDrunkMl / 5000) * 100)}%
          </span>
        </div>

        {/* 5L Progress Bar */}
        <div className="w-full bg-cyan-200/60 rounded-full h-2 overflow-hidden shadow-inner mb-3">
          <div
            className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (waterDrunkMl / 5000) * 100)}%` }}
          ></div>
        </div>

        {/* Action Buttons & Remaining Indicator */}
        <div className="flex items-center justify-between pt-1">
          <p className="text-[10px] sm:text-[11px] font-bold text-cyan-700">
            {waterDrunkMl >= 5000
              ? language === 'ta'
                ? 'இன்றைய 5L இலக்கு முடிந்தது! 🎉'
                : '5L Goal Completed! 🎉'
              : language === 'ta'
              ? `இன்னும் ${(Math.max(0, 5000 - waterDrunkMl) / 1000).toFixed(1)}L தேவை`
              : `${(Math.max(0, 5000 - waterDrunkMl) / 1000).toFixed(1)}L remaining today`}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                addWater(250);
                if (isAssistiveMode) {
                  speakText(
                    language === 'ta'
                      ? '250 மில்லி தண்ணீர் சேர்க்கப்பட்டது. ஒரு நாளைக்கு 5 லிட்டர் குடிக்க வேண்டும்.'
                      : 'Added 250ml water towards your 5L daily goal.'
                  );
                }
              }}
              className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-cyan-50 text-cyan-800 text-[11px] font-black border border-cyan-200 shadow-sm transition flex items-center gap-1 cursor-pointer active:scale-95"
            >
              <Plus className="w-3 h-3 text-cyan-600" />
              <span>+250ml</span>
            </button>

            <button
              onClick={() => {
                addWater(500);
                if (isAssistiveMode) {
                  speakText(
                    language === 'ta'
                      ? '500 மில்லி தண்ணீர் சேர்க்கப்பட்டது. ஒரு நாளைக்கு 5 லிட்டர் குடிக்க வேண்டும்.'
                      : 'Added 500ml water towards your 5L daily goal.'
                  );
                }
              }}
              className="px-2.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-[11px] font-black shadow-sm transition flex items-center gap-1 cursor-pointer active:scale-95"
            >
              <Plus className="w-3 h-3" />
              <span>+500ml</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
