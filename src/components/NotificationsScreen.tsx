import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  Settings,
  Bell,
  CheckCircle2,
  Clock,
  Calendar,
  FileCheck,
  Stethoscope,
  Droplet,
  Activity,
  Sparkles,
  ChevronRight,
  Check,
} from 'lucide-react';

export const NotificationsScreen: React.FC = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    settings,
    updateSettings,
    language,
    isAssistiveMode,
    setActiveScreen,
    speakText,
  } = useApp();

  const t = translations[language];
  const [viewMode, setViewMode] = useState<'list' | 'settings'>('list');

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'medicine':
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 'checkup':
        return <Calendar className="w-5 h-5 text-blue-600" />;
      case 'report':
        return <FileCheck className="w-5 h-5 text-purple-600" />;
      case 'appointment':
        return <Stethoscope className="w-5 h-5 text-rose-600" />;
      case 'water':
        return <Droplet className="w-5 h-5 text-cyan-600 fill-cyan-500" />;
      case 'vitals':
        return <Activity className="w-5 h-5 text-emerald-600" />;
      case 'ai':
        return <Sparkles className="w-5 h-5 text-indigo-600" />;
      default:
        return <Bell className="w-5 h-5 text-slate-600" />;
    }
  };

  const getNotifBadgeColor = (type: string) => {
    switch (type) {
      case 'medicine':
        return 'bg-amber-50 border-amber-100';
      case 'checkup':
        return 'bg-blue-50 border-blue-100';
      case 'report':
        return 'bg-purple-50 border-purple-100';
      case 'appointment':
        return 'bg-rose-50 border-rose-100';
      case 'water':
        return 'bg-cyan-50 border-cyan-100';
      case 'vitals':
        return 'bg-emerald-50 border-emerald-100';
      case 'ai':
        return 'bg-indigo-50 border-indigo-100';
      default:
        return 'bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
      isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
    }`}>
      {/* Top Header matching Screen 7 */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('home')}
            className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-black tracking-tight">
            {viewMode === 'list' ? t.notifications : t.notificationSettings}
          </h1>
        </div>

        <button
          onClick={() => {
            const nextMode = viewMode === 'list' ? 'settings' : 'list';
            setViewMode(nextMode);
            if (isAssistiveMode) speakText(nextMode === 'settings' ? 'Opened Notification Settings' : 'Opened Notifications');
          }}
          className={`p-2 rounded-full border transition ${
            viewMode === 'settings'
              ? 'bg-[#1652C5] text-white border-[#1652C5]'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
          title="Notification Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {viewMode === 'list' ? (
        <>
          {/* Action Bar */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-500">
              {notifications.filter((n) => !n.read).length} Unread Alerts
            </span>
            <button
              onClick={markAllNotificationsRead}
              className="text-xs font-bold text-[#1652C5] hover:underline cursor-pointer"
            >
              Mark all as read
            </button>
          </div>

          {/* Notification List matching Screen 7 left mockup */}
          <div className="space-y-2.5">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => {
                  markNotificationRead(notif.id);
                  if (notif.actionUrl) {
                    setActiveScreen(notif.actionUrl);
                  }
                }}
                className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                  notif.read
                    ? 'bg-white/80 border-slate-100 opacity-80'
                    : 'bg-white border-blue-100 shadow-sm ring-1 ring-blue-500/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${getNotifBadgeColor(
                      notif.type
                    )}`}
                  >
                    {getNotifIcon(notif.type)}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-800">
                        {notif.title}
                      </h3>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                      {notif.message}
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold pt-0.5">
                      {notif.timeAgo}
                    </p>
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 self-center" />
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Notification Settings View matching Screen 7 right mockup */
        <div className="space-y-4">
          {/* Master Notifications Switch */}
          <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Notifications</h3>
              <p className="text-xs text-slate-400 font-medium">Master toggle for alerts</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.masterEnabled}
                onChange={(e) => updateSettings({ masterEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#059669]"></div>
            </label>
          </div>

          {/* Sub Categories matching mockup list */}
          <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-3">
            {[
              {
                key: 'medicineReminders',
                label: 'Medicine Reminders',
                icon: Clock,
                color: 'text-amber-500',
              },
              {
                key: 'monthlyCheckup',
                label: 'Monthly Checkup',
                icon: Calendar,
                color: 'text-blue-500',
              },
              {
                key: 'appointments',
                label: 'Appointments',
                icon: Stethoscope,
                color: 'text-rose-500',
              },
              {
                key: 'reportFollowUp',
                label: 'Report Follow-up',
                icon: FileCheck,
                color: 'text-purple-500',
              },
              {
                key: 'waterReminder',
                label: 'Water Reminder',
                icon: Droplet,
                color: 'text-cyan-500',
              },
              {
                key: 'healthTracking',
                label: 'Health Tracking',
                icon: Activity,
                color: 'text-emerald-500',
              },
              {
                key: 'aiFollowUp',
                label: 'AI Follow-up',
                icon: Sparkles,
                color: 'text-indigo-500',
              },
              {
                key: 'prescriptionRenewal',
                label: 'Prescription Renewal',
                icon: Bell,
                color: 'text-teal-500',
              },
            ].map((item) => {
              const Icon = item.icon;
              const isChecked = !!(settings as any)[item.key];

              return (
                <div key={item.key} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${item.color}`} />
                    <span className="text-xs sm:text-sm font-bold text-slate-800">
                      {item.label}
                    </span>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      disabled={!settings.masterEnabled}
                      onChange={(e) => updateSettings({ [item.key]: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#059669] peer-disabled:opacity-40"></div>
                  </label>
                </div>
              );
            })}
          </div>

          {/* Notification Time Picker matching Screen 7 */}
          <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-800">Notification Time</p>
              <p className="text-[11px] text-slate-400">Set your preferred reminder time</p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>{settings.preferredTime}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
