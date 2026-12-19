import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  VitalCheckup,
  MedicineReminder,
  NotificationItem,
  NotificationSettings,
  DoctorAppointment,
  Language,
} from '../types';
import {
  initialProfile,
  initialCheckups,
  initialMedicines,
  initialNotifications,
  initialSettings,
  initialAppointments,
} from '../data/mockData';

interface AppContextType {
  profile: UserProfile;
  updateProfile: (updated: Partial<UserProfile>) => void;
  checkups: VitalCheckup[];
  addCheckup: (checkup: Omit<VitalCheckup, 'id'>) => void;
  deleteCheckup: (id: string) => void;
  selectedMonth: VitalCheckup | null;
  setSelectedMonth: (checkup: VitalCheckup | null) => void;
  medicines: MedicineReminder[];
  toggleMedicineTaken: (id: string) => void;
  addMedicine: (medicine: Omit<MedicineReminder, 'id' | 'status'>) => void;
  deleteMedicine: (id: string) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (notif: Omit<NotificationItem, 'id' | 'read'>) => void;
  settings: NotificationSettings;
  updateSettings: (newSettings: Partial<NotificationSettings>) => void;
  appointments: DoctorAppointment[];
  addAppointment: (apt: Omit<DoctorAppointment, 'id' | 'status'>) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isAssistiveMode: boolean;
  toggleAssistiveMode: () => void;
  waterDrunkMl: number;
  addWater: (ml: number) => void;
  speakText: (text: string) => void;
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  hasSeenSplash: boolean;
  setHasSeenSplash: (seen: boolean) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
  logout: () => void;
  compareMonths: { monthA: string; monthB: string };
  setCompareMonths: (months: { monthA: string; monthB: string }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedInState] = useState<boolean>(() => {
    return localStorage.getItem('smartcare_is_logged_in') === 'true';
  });

  const setIsLoggedIn = (logged: boolean) => {
    setIsLoggedInState(logged);
    localStorage.setItem('smartcare_is_logged_in', String(logged));
  };

  const logout = () => {
    setIsLoggedInState(false);
    localStorage.setItem('smartcare_is_logged_in', 'false');
  };

  const [hasSeenSplash, setHasSeenSplash] = useState<boolean>(true);

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('smartcare_profile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [checkups, setCheckups] = useState<VitalCheckup[]>(() => {
    const saved = localStorage.getItem('smartcare_checkups');
    if (!saved) return [];
    try {
      const parsed: VitalCheckup[] = JSON.parse(saved);
      // Filter out legacy dummy hardcoded items so only user-uploaded checkups are shown
      return parsed.filter(
        (c) =>
          ![
            'checkup-dec-2026',
            'checkup-nov-2026',
            'checkup-oct-2026',
            'checkup-sep-2026',
            'checkup-aug-2026',
          ].includes(c.id)
      );
    } catch {
      return [];
    }
  });

  const deleteCheckup = (id: string) => {
    setCheckups((prev) => prev.filter((c) => c.id !== id));
    if (selectedMonth?.id === id) {
      setSelectedMonth(null);
    }
  };

  const [selectedMonth, setSelectedMonth] = useState<VitalCheckup | null>(null);

  const [medicines, setMedicines] = useState<MedicineReminder[]>(() => {
    const saved = localStorage.getItem('smartcare_medicines');
    if (!saved) return [];
    try {
      const parsed: MedicineReminder[] = JSON.parse(saved);
      // Filter out legacy dummy hardcoded items so only user-added medicines are shown
      return parsed.filter((m) => !['med-1', 'med-2', 'med-3'].includes(m.id));
    } catch {
      return [];
    }
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('smartcare_notifs');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [settings, setSettings] = useState<NotificationSettings>(() => {
    const saved = localStorage.getItem('smartcare_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [appointments, setAppointments] = useState<DoctorAppointment[]>(() => {
    const saved = localStorage.getItem('smartcare_apts');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('smartcare_lang');
    return (saved as Language) || 'en';
  });

  const [isAssistiveMode, setIsAssistiveMode] = useState<boolean>(() => {
    return localStorage.getItem('smartcare_assistive') === 'true';
  });

  const [waterDrunkMl, setWaterDrunkMl] = useState<number>(1250);
  const [activeScreen, setActiveScreen] = useState<string>('home');
  const [compareMonths, setCompareMonths] = useState({
    monthA: 'October 2026',
    monthB: 'November 2026',
  });

  // LocalStorage sync effects
  useEffect(() => {
    localStorage.setItem('smartcare_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('smartcare_checkups', JSON.stringify(checkups));
  }, [checkups]);

  useEffect(() => {
    localStorage.setItem('smartcare_medicines', JSON.stringify(medicines));
  }, [medicines]);

  useEffect(() => {
    localStorage.setItem('smartcare_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('smartcare_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('smartcare_apts', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('smartcare_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('smartcare_assistive', String(isAssistiveMode));
  }, [isAssistiveMode]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (isAssistiveMode) {
      speakText(lang === 'ta' ? 'தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டது' : 'Language set to English');
    }
  };

  const toggleAssistiveMode = () => {
    setIsAssistiveMode((prev) => {
      const next = !prev;
      speakText(next ? 'Assistive mode activated. High contrast and voice guidance enabled.' : 'Assistive mode deactivated.');
      return next;
    });
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const addCheckup = (newCheckup: Omit<VitalCheckup, 'id'>) => {
    const created: VitalCheckup = {
      ...newCheckup,
      id: `checkup-${Date.now()}`,
    };
    setCheckups((prev) => [created, ...prev]);
  };

  const toggleMedicineTaken = (id: string) => {
    setMedicines((prev) =>
      prev.map((med) => {
        if (med.id === id) {
          const nextStatus = med.status === 'taken' ? 'pending' : 'taken';
          if (nextStatus === 'taken' && isAssistiveMode) {
            speakText(`${med.name} marked as taken.`);
          }
          return { ...med, status: nextStatus };
        }
        return med;
      })
    );
  };

  const addMedicine = (med: Omit<MedicineReminder, 'id' | 'status'>) => {
    const created: MedicineReminder = {
      ...med,
      id: `med-${Date.now()}`,
      status: 'pending',
    };
    setMedicines((prev) => [...prev, created]);
    addNotification({
      type: 'medicine',
      title: 'New Medicine Reminder Added',
      message: `${med.name} scheduled for ${med.time}.`,
      timeAgo: 'Just now',
      actionUrl: 'reminders',
    });
  };

  const deleteMedicine = (id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'read'>) => {
    const item: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}`,
      read: false,
    };
    setNotifications((prev) => [item, ...prev]);
  };

  const updateSettings = (newSettings: Partial<NotificationSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const addAppointment = (apt: Omit<DoctorAppointment, 'id' | 'status'>) => {
    const created: DoctorAppointment = {
      ...apt,
      id: `apt-${Date.now()}`,
      status: 'upcoming',
    };
    setAppointments((prev) => [created, ...prev]);
    addNotification({
      type: 'appointment',
      title: 'Appointment Scheduled',
      message: `Appointment with ${apt.doctorName} on ${apt.date} at ${apt.time}.`,
      timeAgo: 'Just now',
      actionUrl: 'appointments',
    });
  };

  const addWater = (ml: number) => {
    setWaterDrunkMl((prev) => {
      const next = prev + ml;
      if (isAssistiveMode) {
        speakText(`Added ${ml} milliliters of water. Total today: ${next} milliliters.`);
      }
      return next;
    });
  };

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      if (language === 'ta') {
        utterance.lang = 'ta-IN';
      } else {
        utterance.lang = 'en-US';
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        checkups,
        addCheckup,
        deleteCheckup,
        selectedMonth,
        setSelectedMonth,
        medicines,
        toggleMedicineTaken,
        addMedicine,
        deleteMedicine,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        settings,
        updateSettings,
        appointments,
        addAppointment,
        language,
        setLanguage,
        isAssistiveMode,
        toggleAssistiveMode,
        waterDrunkMl,
        addWater,
        speakText,
        activeScreen,
        setActiveScreen,
        hasSeenSplash,
        setHasSeenSplash,
        isLoggedIn,
        setIsLoggedIn,
        logout,
        compareMonths,
        setCompareMonths,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
