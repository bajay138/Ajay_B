import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SmartCareLogo } from './SmartCareLogo';
import { translations } from '../utils/translations';
import {
  Bell,
  Home,
  FolderClock,
  Clock,
  User,
  Accessibility,
  AlertTriangle,
  Globe,
  Volume2,
  Download,
} from 'lucide-react';
import { InstallAppModal } from './InstallAppModal';

export const TopNavigation: React.FC = () => {
  const {
    language,
    setLanguage,
    isAssistiveMode,
    toggleAssistiveMode,
    notifications,
    setActiveScreen,
    activeScreen,
    speakText,
  } = useApp();

  const [showInstallModal, setShowInstallModal] = useState(false);
  const t = translations[language];
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className={`sticky top-0 z-30 transition-colors backdrop-blur-md border-b ${
      isAssistiveMode
        ? 'bg-black text-yellow-300 border-yellow-400 py-3 px-4'
        : 'bg-white/90 border-slate-100 py-2.5 px-4'
    }`}>
      <div className="max-w-md mx-auto flex items-center justify-between">
        {/* Left: Brand / Logo */}
        <button
          onClick={() => {
            setActiveScreen('home');
            if (isAssistiveMode) speakText('Navigated to Home');
          }}
          className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
        >
          <SmartCareLogo
            size="sm"
            showText={false}
            showTagline={false}
            theme={isAssistiveMode ? 'assistive' : 'light'}
          />
          <div className="leading-tight">
            <div className="flex items-center gap-1 font-extrabold text-base tracking-tight">
              <span className={isAssistiveMode ? 'text-yellow-300' : 'text-[#1652C5]'}>Smart</span>
              <span className={isAssistiveMode ? 'text-emerald-400' : 'text-[#059669]'}>Care</span>
            </div>
            <p className={`text-[9px] font-medium tracking-wide ${isAssistiveMode ? 'text-yellow-200' : 'text-slate-400'}`}>
              Healthier Today
            </p>
          </div>
        </button>

        {/* Right actions: Assistive Mode, Language, SOS, Notifications */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Assistive Mode Toggle */}
          <button
            onClick={toggleAssistiveMode}
            title="Toggle Assistive / High-Contrast Mode"
            className={`p-1.5 rounded-full transition-all flex items-center gap-1 text-xs font-semibold ${
              isAssistiveMode
                ? 'bg-yellow-400 text-black shadow-lg ring-2 ring-yellow-200'
                : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-700'
            }`}
          >
            <Accessibility className="w-4 h-4" />
            <span className="hidden sm:inline text-[11px]">
              {isAssistiveMode ? 'Voice ON' : 'Assist'}
            </span>
          </button>

          {/* Language Switcher */}
          <div className="relative inline-flex items-center">
            <button
              onClick={() => {
                const nextLang = language === 'en' ? 'ta' : language === 'ta' ? 'hi' : 'en';
                setLanguage(nextLang);
              }}
              className={`px-2 py-1 rounded-full text-xs font-bold transition flex items-center gap-1 ${
                isAssistiveMode
                  ? 'bg-yellow-950 text-yellow-300 border border-yellow-400'
                  : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'EN' : language === 'ta' ? 'தமிழ்' : 'हिन्दी'}</span>
            </button>
          </div>

          {/* Download / Install App Button */}
          <button
            onClick={() => setShowInstallModal(true)}
            title="Download & Install Smart Care App"
            className={`p-1.5 rounded-full transition flex items-center gap-1 cursor-pointer ${
              isAssistiveMode
                ? 'bg-yellow-400 text-black font-bold'
                : 'bg-blue-50 text-[#1652C5] hover:bg-blue-100 border border-blue-200'
            }`}
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline text-[11px] font-bold">Install</span>
          </button>

          {/* SOS Emergency Quick Button */}
          <button
            onClick={() => {
              setActiveScreen('emergency');
              if (isAssistiveMode) speakText('Opening emergency support');
            }}
            title="Emergency SOS"
            className="p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700 transition animate-pulse"
          >
            <AlertTriangle className="w-4 h-4" />
          </button>

          {/* Notifications Bell */}
          <button
            onClick={() => {
              setActiveScreen('notifications');
              if (isAssistiveMode) speakText(`You have ${unreadCount} unread notifications`);
            }}
            className={`relative p-2 rounded-full transition ${
              isAssistiveMode
                ? 'text-yellow-300 hover:bg-neutral-800'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white animate-ping" />
            )}
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white" />
            )}
          </button>
        </div>
      </div>
      <InstallAppModal isOpen={showInstallModal} onClose={() => setShowInstallModal(false)} />
    </header>
  );
};

export const BottomNavigation: React.FC = () => {
  const { activeScreen, setActiveScreen, language, isAssistiveMode, speakText } = useApp();
  const t = translations[language];

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'history', label: t.history, icon: FolderClock },
    { id: 'reminders', label: t.reminders, icon: Clock },
    { id: 'profile', label: t.profile, icon: User },
  ];

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-lg transition-colors ${
        isAssistiveMode
          ? 'bg-black border-yellow-400 text-yellow-300 py-2'
          : 'bg-white/95 border-slate-200 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.04)]'
      }`}
    >
      <div className="max-w-md mx-auto flex items-center justify-around px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveScreen(item.id);
                if (isAssistiveMode) {
                  speakText(`${item.label} screen selected`);
                }
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 rounded-xl transition-all ${
                isAssistiveMode
                  ? isActive
                    ? 'bg-yellow-400 text-black font-extrabold py-2 px-1'
                    : 'text-yellow-300 hover:text-white'
                  : isActive
                  ? 'text-[#1652C5] font-bold'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div
                className={`p-1 rounded-full transition-transform ${
                  isActive && !isAssistiveMode ? 'scale-110 text-[#1652C5]' : ''
                }`}
              >
                <Icon className={isAssistiveMode ? 'w-6 h-6' : 'w-5 h-5'} />
              </div>
              <span className={`tracking-tight ${isAssistiveMode ? 'text-xs font-black' : 'text-[11px] font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
