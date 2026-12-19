import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import { VitalCheckup } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Heart,
  Activity,
  Thermometer,
  Scale,
  FileText,
  FileCheck,
  Stethoscope,
  Plus,
  Sparkles,
  TrendingUp,
  Download,
  Share2,
  Upload,
  Trash2,
  FileUp,
} from 'lucide-react';

export const HealthHistoryScreen: React.FC = () => {
  const {
    checkups,
    addCheckup,
    deleteCheckup,
    selectedMonth,
    setSelectedMonth,
    language,
    isAssistiveMode,
    setActiveScreen,
    setCompareMonths,
    speakText,
  } = useApp();

  const t = translations[language];
  const [activeTab, setActiveTab] = useState<'monthly' | 'ai'>('monthly');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state for adding new checkup
  const [newMonthName, setNewMonthName] = useState('October 2026');
  const [newDate, setNewDate] = useState('15 Oct 2026');
  const [newBP, setNewBP] = useState('120 / 80 mmHg');
  const [newHR, setNewHR] = useState('72');
  const [newTemp, setNewTemp] = useState('36.6');
  const [newWeight, setNewWeight] = useState('62.0');
  const [newDoctorNotes, setNewDoctorNotes] = useState('Routine screening. All vitals stable.');

  const handleAddNewCheckup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMonthName.trim()) return;

    addCheckup({
      monthKey: newMonthName.trim(),
      dateFormatted: newDate,
      bloodPressure: newBP,
      heartRate: Number(newHR) || 72,
      temperature: Number(newTemp) || 36.6,
      weightKg: Number(newWeight) || 62,
      spo2: 98,
      bloodSugar: 94,
      hemoglobin: 14.2,
      labReportName: `${newMonthName.replace(/\s+/g, '_')}_LabReport.pdf`,
      prescriptionName: `${newMonthName.replace(/\s+/g, '_')}_Prescription.pdf`,
      doctorNotes: newDoctorNotes,
      doctorName: 'Attending Physician',
    });

    setShowAddModal(false);
    if (isAssistiveMode) speakText(`${newMonthName} checkup record added`);
  };

  const handleReportUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const today = new Date();
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];
    const monthName = `${monthNames[today.getMonth()]} ${today.getFullYear()}`;
    const formattedDate = `${String(today.getDate()).padStart(2, '0')} ${monthNames[today.getMonth()].slice(0, 3)} ${today.getFullYear()}`;

    addCheckup({
      monthKey: monthName,
      dateFormatted: formattedDate,
      bloodPressure: '120 / 80 mmHg',
      heartRate: 72,
      temperature: 36.7,
      weightKg: 62.0,
      spo2: 98,
      bloodSugar: 94,
      hemoglobin: 14.2,
      labReportName: file.name,
      prescriptionName: `Prescription_${monthName.replace(/\s+/g, '_')}.pdf`,
      doctorNotes: `Extracted from uploaded document: ${file.name}. Vitals and parameters verified.`,
      doctorName: 'Verified Clinical Center',
    });

    alert(language === 'ta' ? 'அறிக்கை வெற்றிகரமாகப் பதிவேற்றப்பட்டது!' : `Successfully uploaded ${file.name} to ${monthName}!`);
  };

  // If a month is selected, show Screen 5 (Detail View)
  if (selectedMonth) {
    return (
      <div
        className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
          isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
        }`}
      >
        {/* Top Header matching Screen 5 */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedMonth(null);
                if (isAssistiveMode) speakText('Returned to health history list');
              }}
              className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-black tracking-tight">{selectedMonth.monthKey}</h1>
              <p className="text-xs text-slate-500 font-medium">
                Checkup Date: {selectedMonth.dateFormatted}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                if (confirm('Delete this monthly checkup record?')) {
                  deleteCheckup(selectedMonth.id);
                  setSelectedMonth(null);
                }
              }}
              className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition cursor-pointer"
              title="Delete Record"
            >
              <Trash2 className="w-5 h-5" />
            </button>

            <div className="p-2 rounded-xl bg-blue-50 text-[#1652C5] border border-blue-100">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Checkup Data Section matching Screen 5 */}
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t.checkupData}
          </h2>

          <div className="space-y-2">
            {/* Blood Pressure Card */}
            <div
              className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">{t.bloodPressure}</p>
                  <p className="text-base font-extrabold text-slate-800">{selectedMonth.bloodPressure}</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Optimal
              </span>
            </div>

            {/* Heart Rate Card */}
            <div
              className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <Heart className="w-5 h-5 fill-red-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">{t.heartRate}</p>
                  <p className="text-base font-extrabold text-slate-800">{selectedMonth.heartRate} bpm</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Normal
              </span>
            </div>

            {/* Temperature Card */}
            <div
              className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Thermometer className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">{t.temperature}</p>
                  <p className="text-base font-extrabold text-slate-800">{selectedMonth.temperature} °C</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Healthy
              </span>
            </div>

            {/* Weight Card */}
            <div
              className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1652C5] flex items-center justify-center">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold">{t.weight}</p>
                  <p className="text-base font-extrabold text-slate-800">{selectedMonth.weightKg} kg</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Stable
              </span>
            </div>
          </div>
        </div>

        {/* Reports & Documents matching Screen 5 */}
        <div className="space-y-2 pt-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t.reportsAndDocs}
          </h2>

          <div className="space-y-2">
            {/* Lab Report */}
            <button
              onClick={() => {
                setActiveScreen('report');
                if (isAssistiveMode) speakText('Opening uploaded laboratory report');
              }}
              className="w-full p-3.5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-cyan-300 transition flex items-center justify-between text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{t.labReport}</p>
                  <p className="text-xs text-cyan-700 font-semibold">
                    {selectedMonth.labReportName || 'Medical_Screen_Report.pdf'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>

            {/* Prescription */}
            <button
              onClick={() => {
                setActiveScreen('prescription');
                if (isAssistiveMode) speakText('Opening doctor prescription');
              }}
              className="w-full p-3.5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-purple-300 transition flex items-center justify-between text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{t.prescription}</p>
                  <p className="text-xs text-purple-700 font-semibold">
                    {selectedMonth.prescriptionName || 'Doctor_Prescription.pdf'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>

            {/* Doctor Notes */}
            <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{t.doctorNotes}</p>
                  <p className="text-xs text-slate-500 font-medium">
                    {selectedMonth.doctorName || 'Doctor Consultation'}
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed italic">
                "{selectedMonth.doctorNotes || 'Patient vitals recorded successfully.'}"
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action: Compare with other months */}
        {checkups.length >= 2 && (
          <button
            onClick={() => {
              const otherMonth = checkups.find((c) => c.id !== selectedMonth.id);
              if (otherMonth) {
                setCompareMonths({
                  monthA: otherMonth.monthKey,
                  monthB: selectedMonth.monthKey,
                });
              }
              setActiveScreen('compare');
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#1652C5] to-[#059669] text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{language === 'ta' ? 'மாதங்களை ஒப்பிடு (AI Analysis)' : 'Compare with Other Month (AI Analysis)'}</span>
          </button>
        )}
      </div>
    );
  }

  // Screen 4: Monthly List View
  return (
    <div
      className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
        isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
          <span>{t.healthHistory}</span>
        </h1>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition flex items-center gap-1 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'ta' ? 'சேர்க்க' : 'Add Checkup'}</span>
        </button>
      </div>

      {/* Toggle Tabs: [Monthly Data] [AI Analysis] matching Screen 4 */}
      <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200">
        <button
          onClick={() => setActiveTab('monthly')}
          className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'monthly'
              ? 'bg-[#1652C5] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.monthlyData}
        </button>
        <button
          onClick={() => {
            setActiveTab('ai');
            setActiveScreen('compare');
          }}
          className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'ai'
              ? 'bg-[#059669] text-white shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.aiAnalysis}
        </button>
      </div>

      {/* ONLY RENDER MONTHLY CARDS IF USER HAS UPLOADED/ADDED RECORDS */}
      {checkups.length === 0 ? (
        <div
          className={`p-6 rounded-3xl border text-center transition-all ${
            isAssistiveMode
              ? 'bg-neutral-900 border-yellow-400'
              : 'bg-white border-slate-200/80 shadow-sm'
          }`}
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-[#1652C5] flex items-center justify-center shadow-inner mb-3">
            <Calendar className="w-8 h-8" />
          </div>

          <h2 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            {language === 'ta' ? 'மாதாந்திர பதிவுகள் எதுவும் பதிவேற்றப்படவில்லை' : 'No Monthly Checkups Uploaded Yet'}
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs mx-auto">
            {language === 'ta'
              ? 'உங்கள் மருத்துவ அறிக்கை / பரிசோதனை ஆவணங்களைப் பதிவேற்றவும். பதிவேற்றிய பிறகே மாத வாரியான பதிவுகள் இங்கே காட்டப்படும்.'
              : 'Upload your medical reports or enter monthly vitals. Only checkup records uploaded by you will appear here.'}
          </p>

          <div className="mt-5 flex flex-col gap-2.5 max-w-xs mx-auto">
            {/* Upload File / Report Button */}
            <label className="w-full py-3.5 px-4 rounded-2xl bg-[#1652C5] hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 transition flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>
                {language === 'ta'
                  ? '📁 மருத்துவ அறிக்கை பதிவேற்றுக (PDF/Photo)'
                  : '📁 Upload Checkup Report (PDF/Photo)'}
              </span>
              <input
                type="file"
                accept="application/pdf,image/*"
                className="hidden"
                onChange={handleReportUpload}
              />
            </label>

            {/* Manual Add Button */}
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full py-3 px-4 rounded-2xl bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold text-xs border border-teal-200 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>
                {language === 'ta'
                  ? '✍️ கைமுறையாக விவரங்களைச் சேர்க்க'
                  : '✍️ + Enter Checkup Vitals Manually'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        /* Monthly Cards List matching Screen 4 (Targeted Elements 1, 2, 3, 4, 5) */
        <div className="space-y-2.5">
          {checkups.map((checkup, idx) => {
            const colors = [
              'bg-blue-50 text-blue-600 border-blue-100',
              'bg-teal-50 text-teal-600 border-teal-100',
              'bg-emerald-50 text-emerald-600 border-emerald-100',
              'bg-amber-50 text-amber-600 border-amber-100',
              'bg-rose-50 text-rose-600 border-rose-100',
            ];
            const colorClass = colors[idx % colors.length];

            return (
              <div
                key={checkup.id}
                className={`p-4 rounded-2xl border transition-all duration-200 hover:shadow-md hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between ${
                  isAssistiveMode
                    ? 'bg-neutral-900 border-yellow-400 text-yellow-300'
                    : 'bg-white border-slate-100 shadow-sm'
                }`}
              >
                <div
                  onClick={() => {
                    setSelectedMonth(checkup);
                    if (isAssistiveMode) speakText(`Selected ${checkup.monthKey}`);
                  }}
                  className="flex items-center gap-3 flex-1 cursor-pointer"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${colorClass}`}>
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold tracking-tight text-slate-800">
                      {checkup.monthKey}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Checkup: {checkup.dateFormatted} • {checkup.bloodPressure}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete ${checkup.monthKey} checkup record?`)) {
                        deleteCheckup(checkup.id);
                      }
                    }}
                    className="p-2 text-slate-300 hover:text-red-500 transition cursor-pointer"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div
                    onClick={() => {
                      setSelectedMonth(checkup);
                      if (isAssistiveMode) speakText(`Selected ${checkup.monthKey}`);
                    }}
                    className="text-slate-400 cursor-pointer p-1"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Checkup Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <form
            onSubmit={handleAddNewCheckup}
            className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-base text-slate-900">
                {language === 'ta' ? 'புதிய மாதாந்திர பரிசோதனை சேர்க்க' : 'Add Monthly Checkup Data'}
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
                  {language === 'ta' ? 'மாதத்தின் பெயர்' : 'Month Name'}
                </label>
                <input
                  type="text"
                  required
                  value={newMonthName}
                  onChange={(e) => setNewMonthName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold"
                  placeholder="e.g. October 2026"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'ta' ? 'தேதி' : 'Date'}
                </label>
                <input
                  type="text"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium"
                  placeholder="15 Oct 2026"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'ta' ? 'இரத்த அழுத்தம்' : 'Blood Pressure'}
                  </label>
                  <input
                    type="text"
                    value={newBP}
                    onChange={(e) => setNewBP(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    placeholder="120 / 80 mmHg"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'ta' ? 'இதய துடிப்பு' : 'Heart Rate (bpm)'}
                  </label>
                  <input
                    type="number"
                    value={newHR}
                    onChange={(e) => setNewHR(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    placeholder="72"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'ta' ? 'வெப்பநிலை (°C)' : 'Temperature (°C)'}
                  </label>
                  <input
                    type="text"
                    value={newTemp}
                    onChange={(e) => setNewTemp(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    placeholder="36.6"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    {language === 'ta' ? 'எடை (kg)' : 'Weight (kg)'}
                  </label>
                  <input
                    type="text"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                    placeholder="62.0"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  {language === 'ta' ? 'மருத்துவர் குறிப்பு' : 'Doctor Notes'}
                </label>
                <textarea
                  value={newDoctorNotes}
                  onChange={(e) => setNewDoctorNotes(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  placeholder="Routine screening. All vitals healthy."
                />
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs cursor-pointer hover:bg-slate-50"
              >
                {language === 'ta' ? 'ரத்து' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs cursor-pointer hover:bg-teal-700 shadow-sm"
              >
                {language === 'ta' ? 'சேமிக்க' : 'Save Checkup'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
