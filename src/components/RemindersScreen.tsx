import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  Pill,
  Check,
  Clock,
  Plus,
  Calendar,
  AlertCircle,
  BellRing,
  Sparkles,
  Trash2,
  Camera,
} from 'lucide-react';

export const RemindersScreen: React.FC = () => {
  const {
    medicines,
    toggleMedicineTaken,
    addMedicine,
    deleteMedicine,
    language,
    isAssistiveMode,
    setActiveScreen,
    speakText,
  } = useApp();

  const t = translations[language];

  const [showAddModal, setShowAddModal] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);

  // New med form state
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('500 mg');
  const [instructions, setInstructions] = useState('After Food');
  const [medTime, setMedTime] = useState('08:00 AM');
  const [frequency, setFrequency] = useState('Daily');

  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName.trim()) return;

    addMedicine({
      name: medName.trim(),
      dosage,
      instructions: `${dosage} • ${instructions}`,
      time: medTime,
      frequency,
      durationDays: 7,
    });

    setMedName('');
    setShowAddModal(false);
    if (isAssistiveMode) speakText(`${medName} reminder added`);
  };

  return (
    <div
      className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
        isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
      }`}
    >
      {/* Top Header matching Screen 8 */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('home')}
            className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-black tracking-tight">{t.medicineReminder}</h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition flex items-center gap-1 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'ta' ? 'புதிய மருந்து' : 'Add Medicine'}</span>
        </button>
      </div>

      {/* ONLY SHOW ACTIVE/FEATURED MEDICINE AND UPCOMING LIST WHEN USER HAS ADDED MEDICINES */}
      {medicines.length === 0 ? (
        <div
          className={`p-6 rounded-3xl border text-center transition-all ${
            isAssistiveMode
              ? 'bg-neutral-900 border-yellow-400'
              : 'bg-white border-slate-200/80 shadow-sm'
          }`}
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shadow-inner mb-3">
            <Pill className="w-8 h-8 rotate-45" />
          </div>

          <h2 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            {language === 'ta' ? 'மருந்து நினைவூட்டல் எதுவும் இல்லை' : 'No Medicine Reminders Yet'}
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs mx-auto">
            {language === 'ta'
              ? 'பயனர் நீங்கள் சேர்க்கும் மருந்துகள் அல்லது மருத்துவர் சீட்டு புகைப்படத்திலிருந்து எடுக்கப்பட்ட மருந்துகள் மட்டுமே இங்கே காட்டப்படும்.'
              : 'Only medicines added by you or extracted from your scanned prescription photo will be shown here.'}
          </p>

          <div className="mt-5 flex flex-col gap-2 max-w-xs mx-auto">
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full py-3 px-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'ta' ? '+ மருந்து சேர்க்கவும்' : '+ Add Your Medicine'}</span>
            </button>

            <button
              onClick={() => setActiveScreen('prescription')}
              className="w-full py-2.5 px-4 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs border border-purple-200 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>
                {language === 'ta'
                  ? '📷 சீட்டு புகைப்படத்திலிருந்து சேர்'
                  : '📷 Import from Prescription Photo'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Featured Pill Card matching Screen 8 (Selector 1) */}
          <div
            className={`p-5 rounded-3xl border text-center transition-all ${
              isAssistiveMode
                ? 'bg-neutral-900 border-yellow-400'
                : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            {/* Pill Icon with green glow */}
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner mb-3">
              <Pill className="w-9 h-9 rotate-45" />
            </div>

            <h2 className="text-lg sm:text-xl font-black text-slate-800 tracking-tight">
              {medicines[0].name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
              {medicines[0].instructions}
            </p>

            {/* Mark as Taken CTA Button matching Screen 8 */}
            <button
              onClick={() => toggleMedicineTaken(medicines[0].id)}
              className={`w-full mt-4 py-3.5 px-6 rounded-2xl font-black text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                medicines[0].status === 'taken'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#1652C5] hover:bg-blue-700 text-white shadow-blue-500/25'
              }`}
            >
              <Check className="w-5 h-5 stroke-[3]" />
              <span>{medicines[0].status === 'taken' ? `${t.taken} ✓` : t.markAsTaken}</span>
            </button>
          </div>

          {/* Upcoming Reminders Section matching Screen 8 (Selector 2, 3, 4) */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.upcomingReminders} ({medicines.length})
              </h3>
              <span className="text-xs font-semibold text-slate-400">Today</span>
            </div>

            <div className="space-y-2.5">
              {medicines.map((med) => {
                const isTaken = med.status === 'taken';

                return (
                  <div
                    key={med.id}
                    className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                      isAssistiveMode
                        ? 'bg-neutral-900 border-yellow-400'
                        : 'bg-white border-slate-100 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-left">
                        <span className="text-xs font-extrabold text-[#1652C5] bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-100">
                          {med.time}
                        </span>
                      </div>
                      <div className="space-y-0.5">
                        <h4
                          className={`text-xs sm:text-sm font-extrabold ${
                            isTaken ? 'line-through text-slate-400' : 'text-slate-800'
                          }`}
                        >
                          {med.name}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium">
                          {med.instructions}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleMedicineTaken(med.id)}
                        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition cursor-pointer ${
                          isTaken
                            ? 'bg-teal-500 border-teal-500 text-white'
                            : 'border-slate-300 hover:border-teal-500 text-transparent'
                        }`}
                        title={isTaken ? 'Taken' : 'Mark as taken'}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>

                      <button
                        onClick={() => deleteMedicine(med.id)}
                        className="p-1 text-slate-300 hover:text-red-500 transition cursor-pointer"
                        title="Remove reminder"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* View All Medicines Button matching Screen 8 */}
          <button
            onClick={() => setShowAllModal(true)}
            className="w-full py-3 px-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm hover:bg-slate-50 transition shadow-sm cursor-pointer"
          >
            {t.viewAllMedicines}
          </button>
        </>
      )}

      {/* Add Medicine Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAddNew}
            className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl border border-slate-100"
          >
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-base text-slate-900">
                {language === 'ta' ? 'புதிய மருந்து நினைவூட்டல்' : 'Add Medicine Reminder'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'ta' ? 'மருந்து பெயர்' : 'Medicine Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Paracetamol 500mg"
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'ta' ? 'அளவு' : 'Dosage'}
                  </label>
                  <input
                    type="text"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                    placeholder="1 tablet / 10 ml"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'ta' ? 'நேரம்' : 'Time'}
                  </label>
                  <input
                    type="text"
                    value={medTime}
                    onChange={(e) => setMedTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold text-teal-700"
                    placeholder="08:00 AM"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'ta' ? 'வழிமுறை' : 'Instructions'}
                </label>
                <input
                  type="text"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                  placeholder="After Food / Before Food"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'ta' ? 'அதிர்வெண்' : 'Frequency'}
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                >
                  <option value="Daily">Daily</option>
                  <option value="Twice Daily">Twice Daily (Morning & Night)</option>
                  <option value="Thrice Daily">Thrice Daily</option>
                  <option value="Once Weekly">Once Weekly</option>
                  <option value="As Needed">As Needed (SOS)</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                {language === 'ta' ? 'ரத்துசெய்' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition shadow-sm cursor-pointer"
              >
                {language === 'ta' ? 'சேமி' : 'Save Reminder'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* View All Medicines Modal */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl border border-slate-100 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-base text-slate-900">
                {language === 'ta' ? 'அனைத்து மருந்து நினைவூட்டல்கள்' : 'All Medicine Schedules'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="text-slate-400 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 text-xs">
              {medicines.map((m) => (
                <div
                  key={m.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between"
                >
                  <div>
                    <h5 className="font-bold text-slate-800">{m.name}</h5>
                    <p className="text-[11px] text-slate-500">{m.instructions}</p>
                    <span className="text-[10px] font-bold text-teal-700">{m.time} • {m.frequency}</span>
                  </div>
                  <button
                    onClick={() => deleteMedicine(m.id)}
                    className="p-1.5 text-slate-300 hover:text-red-500 transition cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAllModal(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
            >
              {language === 'ta' ? 'மூடு' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
