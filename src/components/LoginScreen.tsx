import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  Camera,
  User,
  Calendar,
  Phone,
  ArrowRight,
  Sparkles,
  Check,
  Upload,
} from 'lucide-react';

interface LoginScreenProps {
  onSuccess?: () => void;
  isStandalone?: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onSuccess, isStandalone = false }) => {
  const {
    profile,
    updateProfile,
    setIsLoggedIn,
    language,
    isAssistiveMode,
    setActiveScreen,
    speakText,
  } = useApp();

  const t = translations[language];

  const [name, setName] = useState(profile.name || '');
  const [age, setAge] = useState(profile.age ? String(profile.age) : '22');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>(profile.gender || 'Male');
  const [phone, setPhone] = useState(profile.phone || '+91 98765 43210');
  const [avatarUrl, setAvatarUrl] = useState(
    profile.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80'
  );

  const presetAvatars = [
    {
      id: 'arun',
      label: 'Male',
      url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'shree',
      label: 'Female',
      url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'elder',
      label: 'Senior',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || 'Arun';
    const finalAge = Number(age) || 22;

    updateProfile({
      name: finalName,
      age: finalAge,
      gender,
      phone: phone.trim(),
      avatarUrl,
    });

    setIsLoggedIn(true);

    if (isAssistiveMode) {
      speakText(`Welcome ${finalName}! Your profile is ready.`);
    }

    if (onSuccess) {
      onSuccess();
    } else {
      setActiveScreen('home');
    }
  };

  return (
    <div
      className={`min-h-screen pb-10 pt-2 px-5 max-w-md mx-auto flex flex-col justify-between select-none ${
        isAssistiveMode ? 'bg-black text-yellow-300' : 'bg-slate-50 text-slate-800'
      }`}
    >
      <div>
        {/* Top Back Navigation (Screen 2) */}
        <div className="flex items-center pt-2 mb-4">
          <button
            type="button"
            onClick={() => {
              if (isStandalone) {
                setActiveScreen('home');
              } else {
                setActiveScreen('splash');
              }
            }}
            className="p-2 -ml-2 rounded-full hover:bg-slate-200/60 transition cursor-pointer text-slate-700"
            title="Go Back"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        {/* Heading matching Screen 2 */}
        <div className="space-y-1 mb-6">
          <h1
            className={`text-2xl font-black tracking-tight ${
              isAssistiveMode ? 'text-yellow-300' : 'text-slate-900'
            }`}
          >
            {language === 'ta' ? 'உங்கள் சுயவிவரத்தை உருவாக்கவும்' : 'Create Your Profile'}
          </h1>
          <p
            className={`text-xs sm:text-sm font-medium ${
              isAssistiveMode ? 'text-yellow-100' : 'text-slate-500'
            }`}
          >
            {language === 'ta' ? 'தொடங்க உங்கள் விவரங்களை உள்ளிடவும்' : "Let's get started with your details"}
          </p>
        </div>

        {/* Profile Photo Circle with Camera Icon matching Screen 2 */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ring-teal-500/30 p-1 shadow-lg bg-white">
              <img
                src={avatarUrl}
                alt={name || 'User Profile'}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Camera badge upload button */}
            <label
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1652C5] text-white flex items-center justify-center border-2 border-white shadow-md hover:bg-blue-700 active:scale-95 transition cursor-pointer"
              title="Upload Photo"
            >
              <Camera className="w-4 h-4" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoUpload}
              />
            </label>
          </div>

          {/* Quick preset avatar selector */}
          <div className="flex items-center gap-2 mt-3">
            <span className="text-[11px] font-semibold text-slate-400">Choose:</span>
            {presetAvatars.map((av) => (
              <button
                key={av.id}
                type="button"
                onClick={() => setAvatarUrl(av.url)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition cursor-pointer ${
                  avatarUrl === av.url
                    ? 'bg-teal-500 text-white border-teal-500 shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {av.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Fields matching Screen 2 */}
        <form id="profileForm" onSubmit={handleSubmit} className="space-y-4">
          {/* User Name */}
          <div className="space-y-1">
            <label
              className={`text-xs font-bold block ${
                isAssistiveMode ? 'text-yellow-300' : 'text-slate-600'
              }`}
            >
              {language === 'ta' ? 'பயனர் பெயர் (User Name)' : 'User Name'}
            </label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Arun"
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-semibold transition focus:outline-none focus:ring-2 ${
                  isAssistiveMode
                    ? 'bg-neutral-900 border-yellow-400 text-yellow-300 focus:ring-yellow-300'
                    : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-[#1652C5] shadow-xs'
                }`}
              />
            </div>
          </div>

          {/* Age */}
          <div className="space-y-1">
            <label
              className={`text-xs font-bold block ${
                isAssistiveMode ? 'text-yellow-300' : 'text-slate-600'
              }`}
            >
              {language === 'ta' ? 'வயது (Age)' : 'Age'}
            </label>
            <div className="relative flex items-center">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="number"
                min="1"
                max="120"
                required
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="22"
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-semibold transition focus:outline-none focus:ring-2 ${
                  isAssistiveMode
                    ? 'bg-neutral-900 border-yellow-400 text-yellow-300 focus:ring-yellow-300'
                    : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-[#1652C5] shadow-xs'
                }`}
              />
            </div>
          </div>

          {/* Gender */}
          <div className="space-y-1">
            <label
              className={`text-xs font-bold block ${
                isAssistiveMode ? 'text-yellow-300' : 'text-slate-600'
              }`}
            >
              {language === 'ta' ? 'பாலினம் (Gender)' : 'Gender'}
            </label>
            <div className="relative flex items-center">
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className={`w-full px-4 py-3 rounded-2xl border text-sm font-semibold transition focus:outline-none focus:ring-2 appearance-none cursor-pointer ${
                  isAssistiveMode
                    ? 'bg-neutral-900 border-yellow-400 text-yellow-300 focus:ring-yellow-300'
                    : 'bg-white border-slate-200 text-slate-800 focus:ring-[#1652C5] shadow-xs'
                }`}
              >
                <option value="Male">{language === 'ta' ? 'ஆண் (Male)' : 'Male'}</option>
                <option value="Female">{language === 'ta' ? 'பெண் (Female)' : 'Female'}</option>
                <option value="Other">{language === 'ta' ? 'மற்றவை (Other)' : 'Other'}</option>
              </select>
              <div className="pointer-events-none absolute right-4 text-slate-400 text-xs">▼</div>
            </div>
          </div>

          {/* Phone Number (optional) */}
          <div className="space-y-1">
            <label
              className={`text-xs font-bold block ${
                isAssistiveMode ? 'text-yellow-300' : 'text-slate-600'
              }`}
            >
              {language === 'ta' ? 'தொலைபேசி எண் (விருப்பத்தேர்வு)' : 'Phone Number (optional)'}
            </label>
            <div className="relative flex items-center">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className={`w-full pl-10 pr-4 py-3 rounded-2xl border text-sm font-semibold transition focus:outline-none focus:ring-2 ${
                  isAssistiveMode
                    ? 'bg-neutral-900 border-yellow-400 text-yellow-300 focus:ring-yellow-300'
                    : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-[#1652C5] shadow-xs'
                }`}
              />
            </div>
          </div>
        </form>
      </div>

      {/* Continue CTA Button matching Screen 2 */}
      <div className="pt-6">
        <button
          type="submit"
          form="profileForm"
          className="w-full py-4 px-6 rounded-2xl bg-[#1652C5] hover:bg-blue-700 text-white font-black text-base shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{t.continue}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
