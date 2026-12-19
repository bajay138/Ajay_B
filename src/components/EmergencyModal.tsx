import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  AlertTriangle,
  PhoneCall,
  MapPin,
  Share2,
  ShieldAlert,
  User,
  Heart,
  CheckCircle,
} from 'lucide-react';

export const EmergencyModal: React.FC = () => {
  const { profile, language, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [sosTriggered, setSosTriggered] = useState(false);
  const [gpsLocation, setGpsLocation] = useState({
    coords: '13.0827° N, 80.2707° E',
    address: 'Near Apollo City Clinic, Anna Nagar, Chennai, Tamil Nadu',
    accuracy: '± 5 meters',
  });

  const handleTriggerSOS = () => {
    setSosTriggered(true);
    speakText(
      language === 'ta'
        ? 'அவசர SOS செயல்படுத்தப்பட்டது. உங்கள் இருப்பிடம் அவசர தொடர்புக்கு அனுப்பப்படுகிறது.'
        : 'Emergency SOS activated. Your live GPS coordinates are being transmitted to your designated contacts and local emergency dispatch.'
    );
  };

  return (
    <div className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
      isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('home')}
            className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-black tracking-tight text-red-600">{t.emergencySupport}</h1>
        </div>

        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-100 text-red-700 animate-pulse">
          24/7 ACTIVE
        </span>
      </div>

      {/* Big SOS Button matching specifications */}
      <div className="p-6 rounded-3xl bg-red-50 border-2 border-red-200 text-center space-y-4">
        <div className="relative inline-block">
          {sosTriggered && (
            <div className="absolute -inset-4 rounded-full bg-red-500 blur-xl opacity-50 animate-ping"></div>
          )}
          <button
            onClick={handleTriggerSOS}
            className={`w-32 h-32 rounded-full font-black text-2xl tracking-widest text-white shadow-2xl transition-all transform active:scale-95 cursor-pointer flex flex-col items-center justify-center ${
              sosTriggered ? 'bg-red-700 animate-pulse' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            <ShieldAlert className="w-12 h-12 mb-1" />
            <span>SOS</span>
          </button>
        </div>

        {sosTriggered ? (
          <div className="p-3 bg-red-600 text-white rounded-2xl text-xs font-bold space-y-1">
            <p className="text-sm">🚨 SOS ALERT BROADCASTED!</p>
            <p className="opacity-90">SMS and live location sent to {profile.emergencyContactName} ({profile.emergencyContactPhone}).</p>
          </div>
        ) : (
          <div>
            <h3 className="font-black text-base text-red-950">
              {language === 'ta' ? 'அவசர உதவிக்கு அழுத்தவும்' : 'Tap for Instant Emergency SOS'}
            </h3>
            <p className="text-xs text-red-800 mt-0.5">
              Transmits your live GPS location and Medical ID to emergency services and family.
            </p>
          </div>
        )}
      </div>

      {/* Fast Dial Indian Emergency Numbers */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="tel:108"
          className="p-3.5 rounded-2xl bg-white border border-red-100 shadow-sm hover:bg-red-50 transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-800">108 Ambulance</p>
              <p className="text-[10px] text-slate-400">Emergency Medical</p>
            </div>
          </div>
        </a>

        <a
          href="tel:112"
          className="p-3.5 rounded-2xl bg-white border border-blue-100 shadow-sm hover:bg-blue-50 transition flex items-center justify-between group"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-800">112 National</p>
              <p className="text-[10px] text-slate-400">Police / Disaster</p>
            </div>
          </div>
        </a>
      </div>

      {/* GPS Location Card */}
      <div className="p-4 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Live GPS Sharing</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            Accurate {gpsLocation.accuracy}
          </span>
        </div>

        <p className="text-xs font-medium text-slate-600">
          📍 {gpsLocation.address}
        </p>
        <p className="text-[11px] font-mono text-slate-400">
          Coords: {gpsLocation.coords}
        </p>

        <button
          onClick={() => {
            navigator.clipboard?.writeText(`${gpsLocation.address} (${gpsLocation.coords})`);
            alert('Location copied to clipboard!');
          }}
          className="w-full mt-1 py-2 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Location Link</span>
        </button>
      </div>

      {/* Medical ID Summary Card */}
      <div className="p-4 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between border-b pb-2">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <h4 className="font-extrabold text-xs sm:text-sm text-slate-800">
              Emergency Medical ID
            </h4>
          </div>
          <span className="text-xs font-extrabold text-red-600 bg-red-50 px-2 py-0.5 rounded-lg">
            {profile.bloodGroup}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-slate-400 font-semibold block text-[10px]">Patient Name:</span>
            <span className="font-bold text-slate-800">{profile.name} ({profile.age} yrs, {profile.gender})</span>
          </div>
          <div>
            <span className="text-slate-400 font-semibold block text-[10px]">Primary Contact:</span>
            <span className="font-bold text-slate-800">{profile.emergencyContactName}</span>
          </div>
          <div>
            <span className="text-slate-400 font-semibold block text-[10px]">Known Allergies:</span>
            <span className="font-bold text-amber-700">None reported (Verify)</span>
          </div>
          <div>
            <span className="text-slate-400 font-semibold block text-[10px]">Doctor:</span>
            <span className="font-bold text-slate-800">Dr. Ramanathan, MD</span>
          </div>
        </div>
      </div>
    </div>
  );
};
