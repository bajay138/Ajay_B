import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  ChevronRight,
  Camera,
  User,
  Heart,
  FolderArchive,
  Bell,
  Globe,
  Accessibility,
  AlertTriangle,
  HelpCircle,
  LogOut,
  Edit2,
  Check,
  ShieldCheck,
  Phone,
  Download,
} from 'lucide-react';
import { InstallAppModal } from './InstallAppModal';

export const ProfileScreen: React.FC = () => {
  const {
    profile,
    updateProfile,
    language,
    setLanguage,
    isAssistiveMode,
    toggleAssistiveMode,
    setActiveScreen,
    speakText,
    logout,
  } = useApp();

  const t = translations[language];
  const [isEditing, setIsEditing] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);

  // Edit form state
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(String(profile.age));
  const [gender, setGender] = useState(profile.gender);
  const [phone, setPhone] = useState(profile.phone);
  const [bloodGroup, setBloodGroup] = useState(profile.bloodGroup);
  const [emergencyPhone, setEmergencyPhone] = useState(profile.emergencyContactPhone);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Arun',
      age: Number(age) || 22,
      gender: gender as any,
      phone: phone.trim() || '+91 98765 43210',
      bloodGroup,
      emergencyContactPhone: emergencyPhone,
    });
    setIsEditing(false);
    if (isAssistiveMode) speakText('Profile updated successfully');
  };

  const menuItems = [
    {
      id: 'personal',
      label: t.personalInfo,
      icon: User,
      color: 'text-blue-600 bg-blue-50',
      action: () => setIsEditing(true),
    },
    {
      id: 'health',
      label: t.healthInfo,
      icon: Heart,
      color: 'text-rose-600 bg-rose-50',
      action: () => setActiveScreen('history'),
    },
    {
      id: 'records',
      label: t.medicalRecords,
      icon: FolderArchive,
      color: 'text-purple-600 bg-purple-50',
      action: () => setActiveScreen('digital-locker'),
    },
    {
      id: 'notifications',
      label: t.notificationSettings,
      icon: Bell,
      color: 'text-amber-600 bg-amber-50',
      action: () => setActiveScreen('notifications'),
    },
    {
      id: 'language',
      label: `${t.language} (${language === 'en' ? 'English' : language === 'ta' ? 'தமிழ்' : 'हिन्दी'})`,
      icon: Globe,
      color: 'text-teal-600 bg-teal-50',
      action: () => {
        const next = language === 'en' ? 'ta' : language === 'ta' ? 'hi' : 'en';
        setLanguage(next);
      },
    },
    {
      id: 'assistive',
      label: `${t.assistiveMode} (${isAssistiveMode ? 'ON' : 'OFF'})`,
      icon: Accessibility,
      color: 'text-indigo-600 bg-indigo-50',
      action: toggleAssistiveMode,
    },
    {
      id: 'install',
      label: language === 'ta' ? '📲 Smart Care App டவுன்லோட் செய்க' : '📲 Install / Download Smart Care App',
      icon: Download,
      color: 'text-[#1652C5] bg-blue-50',
      action: () => setShowInstallModal(true),
    },
    {
      id: 'emergency',
      label: t.emergencySupport,
      icon: AlertTriangle,
      color: 'text-red-600 bg-red-50',
      action: () => setActiveScreen('emergency'),
    },
    {
      id: 'help',
      label: t.helpSupport,
      icon: HelpCircle,
      color: 'text-cyan-600 bg-cyan-50',
      action: () => alert('SmartCare v2.4 (Healthcare Innovation Edition)\nDeveloped for inclusive AI healthcare assistance.\nEmergency: Dial 108 or 112.'),
    },
  ];

  return (
    <div className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
      isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
    }`}>
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('home')}
            className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-black tracking-tight">{t.profile}</h1>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-xs font-bold text-[#1652C5] flex items-center gap-1 hover:underline cursor-pointer"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>{isEditing ? 'Cancel' : 'Edit'}</span>
        </button>
      </div>

      {/* User Avatar & Info Card matching Screen 9 */}
      <div className={`p-5 rounded-3xl border text-center transition-all ${
        isAssistiveMode
          ? 'bg-neutral-900 border-yellow-400'
          : 'bg-white border-slate-100 shadow-sm'
      }`}>
        <div className="relative w-24 h-24 mx-auto mb-3">
          <div className="w-full h-full rounded-full overflow-hidden ring-4 ring-teal-500/30 p-1 shadow-md bg-white">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80'}
              alt={profile.name}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          {/* Camera Icon matching Screen 2 & 9 */}
          <button
            onClick={() => {
              const url = prompt('Enter image URL or use default avatar:', profile.avatarUrl);
              if (url) updateProfile({ avatarUrl: url });
            }}
            className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1652C5] text-white flex items-center justify-center border-2 border-white shadow-md hover:bg-blue-700 transition cursor-pointer"
            title="Update photo"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-xl font-black text-slate-800 tracking-tight">
          {profile.name}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
          Age: {profile.age} • {profile.gender}
        </p>
        <p className="text-xs text-slate-400 font-medium">
          {profile.phone}
        </p>

        {/* Quick Health Badges */}
        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-xl bg-slate-50">
            <p className="text-[10px] text-slate-400 font-semibold">Blood Group</p>
            <p className="text-xs font-bold text-red-600">{profile.bloodGroup}</p>
          </div>
          <div className="p-2 rounded-xl bg-slate-50">
            <p className="text-[10px] text-slate-400 font-semibold">Height</p>
            <p className="text-xs font-bold text-slate-800">{profile.heightCm} cm</p>
          </div>
          <div className="p-2 rounded-xl bg-slate-50">
            <p className="text-[10px] text-slate-400 font-semibold">Weight</p>
            <p className="text-xs font-bold text-slate-800">{profile.weightKg} kg</p>
          </div>
        </div>
      </div>

      {/* Edit Form Modal/Drawer if isEditing */}
      {isEditing && (
        <form
          onSubmit={handleSaveProfile}
          className="p-5 rounded-3xl bg-white border border-teal-200 shadow-md space-y-3 text-xs animate-in fade-in"
        >
          <h3 className="font-extrabold text-sm text-teal-900 border-b pb-1">
            {language === 'ta' ? 'சுயவிவரத்தை மாற்றுக' : 'Edit Profile Details'}
          </h3>

          <div>
            <label className="font-bold text-slate-700">User Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 font-medium"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700">Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700">Blood Group</label>
              <input
                type="text"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700">Emergency Phone</label>
            <input
              type="text"
              value={emergencyPhone}
              onChange={(e) => setEmergencyPhone(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow-sm"
          >
            Save Changes
          </button>
        </form>
      )}

      {/* Menu List matching Screen 9 */}
      <div className={`rounded-3xl border divide-y overflow-hidden ${
        isAssistiveMode
          ? 'bg-neutral-900 border-yellow-400 divide-yellow-400/40 text-yellow-300'
          : 'bg-white border-slate-100 divide-slate-100 shadow-sm'
      }`}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`w-full p-4 flex items-center justify-between text-left transition-colors cursor-pointer ${
                isAssistiveMode ? 'hover:bg-neutral-800' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {item.label}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          );
        })}

        {/* Logout item */}
        <button
          onClick={() => {
            logout();
            setActiveScreen('login');
          }}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-red-50 text-red-600 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-red-50 text-red-600">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold">{t.logout} / Switch Profile</span>
          </div>
          <ChevronRight className="w-4 h-4 text-red-400" />
        </button>
      </div>

      <InstallAppModal isOpen={showInstallModal} onClose={() => setShowInstallModal(false)} />
    </div>
  );
};
