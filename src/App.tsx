/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SplashScreen } from './components/SplashScreen';
import { TopNavigation, BottomNavigation } from './components/Navigation';
import { HomeScreen } from './components/HomeScreen';
import { HealthHistoryScreen } from './components/HealthHistoryScreen';
import { CompareMonthsScreen } from './components/CompareMonthsModal';
import { NotificationsScreen } from './components/NotificationsScreen';
import { RemindersScreen } from './components/RemindersScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { PrescriptionAnalysisModal } from './components/PrescriptionAnalysisModal';
import { ReportAnalysisModal } from './components/ReportAnalysisModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { SymptomGuideModal } from './components/SymptomGuideModal';
import { EmergencyModal } from './components/EmergencyModal';
import { AppointmentsModal } from './components/AppointmentsModal';
import { DigitalLockerModal } from './components/DigitalLockerModal';
import { LoginScreen } from './components/LoginScreen';
import { Wifi, Battery, Smartphone, Maximize2, Minimize2 } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { activeScreen, setActiveScreen, isAssistiveMode, isLoggedIn } = useApp();
  const [deviceFrameMode, setDeviceFrameMode] = useState(false);

  // If user is not logged in or activeScreen is login, show the Login / Create Profile Portal
  if (!isLoggedIn || activeScreen === 'login') {
    return (
      <div
        className={`min-h-screen transition-colors duration-300 flex flex-col items-center justify-start ${
          isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-slate-100'
        }`}
      >
        <div
          className={`w-full max-w-md mx-auto min-h-screen relative flex flex-col shadow-2xl transition-all ${
            isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-slate-50'
          }`}
        >
          {/* iOS-Style Status Bar matching the mockup images (9:41 AM, WiFi, Battery) */}
          <div
            className={`h-7 px-6 flex items-center justify-between text-xs font-semibold select-none z-40 ${
              isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-white text-slate-800'
            }`}
          >
            <span className="font-bold tracking-tight text-[13px]">9:41</span>
            <div className="flex items-center gap-1.5 opacity-80">
              <Wifi className="w-3.5 h-3.5" />
              <span className="text-[11px] font-bold">5G</span>
              <Battery className="w-4 h-4" />
            </div>
          </div>

          <main className="flex-1 overflow-y-auto">
            <LoginScreen
              onSuccess={() => setActiveScreen('home')}
              isStandalone={activeScreen === 'login'}
            />
          </main>
        </div>
      </div>
    );
  }

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'login':
        return <LoginScreen onSuccess={() => setActiveScreen('home')} isStandalone={true} />;
      case 'splash':
        return <SplashScreen onStart={() => setActiveScreen('home')} />;
      case 'home':
        return <HomeScreen />;
      case 'history':
        return <HealthHistoryScreen />;
      case 'reminders':
        return <RemindersScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'compare':
        return <CompareMonthsScreen />;
      case 'prescription':
        return <PrescriptionAnalysisModal />;
      case 'report':
        return <ReportAnalysisModal />;
      case 'ai-chat':
        return <AIAssistantModal />;
      case 'voice':
        return <VoiceAssistantModal />;
      case 'symptoms':
        return <SymptomGuideModal />;
      case 'emergency':
        return <EmergencyModal />;
      case 'appointments':
        return <AppointmentsModal />;
      case 'digital-locker':
        return <DigitalLockerModal />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 flex flex-col items-center justify-start ${
        isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-slate-100'
      }`}
    >
      {/* SmartCare Phone View matching Smart Care App poda outlook.png */}
      <div
        className={`w-full max-w-md mx-auto min-h-screen relative flex flex-col shadow-2xl transition-all ${
          isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-slate-50'
        }`}
      >
        {/* iOS-Style Status Bar matching the mockup images (9:41 AM, WiFi, Battery) */}
        <div
          className={`h-7 px-6 flex items-center justify-between text-xs font-semibold select-none z-40 ${
            isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-white text-slate-800'
          }`}
        >
          <span className="font-bold tracking-tight text-[13px]">9:41</span>
          <div className="flex items-center gap-1.5 opacity-80">
            <Wifi className="w-3.5 h-3.5" />
            <span className="text-[11px] font-bold">5G</span>
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Top Navbar */}
        <TopNavigation />

        {/* Screen Content View */}
        <main className="flex-1 overflow-y-auto">
          {renderActiveScreen()}
        </main>

        {/* Sticky Bottom Navigation */}
        <BottomNavigation />
      </div>

      {/* Floating View Switcher on Desktop (Frame Mode vs Wide View) */}
      <div className="hidden sm:flex fixed bottom-4 right-4 z-50 items-center gap-1 p-1 bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-slate-200 text-xs text-slate-600">
        <button
          onClick={() => setDeviceFrameMode(!deviceFrameMode)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100 transition font-bold"
          title="Toggle Mobile Mockup Frame"
        >
          {deviceFrameMode ? (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-teal-600" />
              <span>Expand View</span>
            </>
          ) : (
            <>
              <Smartphone className="w-3.5 h-3.5 text-blue-600" />
              <span>Phone Frame</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
