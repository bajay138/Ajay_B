import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import { PrescriptionAnalysisResult } from '../types';
import {
  ChevronLeft,
  Camera,
  Upload,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  CheckCircle,
  Plus,
  Clock,
  Pill,
  FileText,
  RotateCcw,
  Stethoscope,
  Eye,
  Trash2,
} from 'lucide-react';

export const PrescriptionAnalysisModal: React.FC = () => {
  const { language, isAssistiveMode, setActiveScreen, addMedicine, speakText } = useApp();
  const t = translations[language];

  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [userNotes, setUserNotes] = useState('');
  const [previewName, setPreviewName] = useState<string>('');

  // analysisResult is null until user uploads/takes a photo and analyzes it!
  const [analysisResult, setAnalysisResult] = useState<PrescriptionAnalysisResult | null>(null);
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreviewName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedFile(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSample = () => {
    // Generate a clean sample prescription canvas image to analyze
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 600, 800);
      ctx.fillStyle = '#1652C5';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('Apollo City Clinic & Diagnostics', 40, 50);
      ctx.fillStyle = '#334155';
      ctx.font = '16px sans-serif';
      ctx.fillText('Dr. R. Ramanathan, MD (Gen Med)', 40, 80);
      ctx.fillText('Date: 03 Oct 2026', 40, 105);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(40, 120);
      ctx.lineTo(560, 120);
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px serif';
      ctx.fillText('Rx', 40, 160);
      ctx.font = '18px serif';
      ctx.fillText('1. Tab. Paracetamol 500 mg - 1 tab twice daily (After Food) - 3 days', 50, 200);
      ctx.fillText('2. Cap. Vitamin D3 60,000 IU - 1 cap once weekly (After Food) - 4 wks', 50, 240);
      ctx.fillText('3. Tab. Cetirizine 10 mg - 1 tab at bedtime - 5 days', 50, 280);
      ctx.fillText('4. Cough Syrup 10 ml - sos', 50, 320);

      const sampleDataUrl = canvas.toDataURL('image/jpeg');
      setSelectedFile(sampleDataUrl);
      setPreviewName('Sample_Doctor_Prescription.jpg');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert(language === 'ta' ? 'முதலில் ஒரு புகைப்படத்தை பதிவேற்றவும்.' : 'Please take or upload a photo first.');
      return;
    }

    setLoading(true);
    if (isAssistiveMode) speakText('Analyzing uploaded prescription with AI OCR');

    try {
      const res = await fetch('/api/analyze-prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedFile,
          notes: userNotes,
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAnalysisResult(data);
        if (isAssistiveMode) {
          const medCount = data.medicines?.length || 0;
          speakText(`Analysis complete. Found ${medCount} medicines.`);
        }
      } else {
        alert('Failed to analyze. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error while analyzing prescription.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setSelectedFile(null);
    setPreviewName('');
    setUserNotes('');
    setAddedIds([]);
  };

  const addAllToReminders = () => {
    if (!analysisResult) return;

    analysisResult.medicines
      .filter((m) => m.confidence !== 'CANNOT_READ')
      .forEach((med, idx) => {
        addMedicine({
          name: `${med.name} ${med.dosage}`,
          dosage: med.dosage,
          instructions: `${med.timing} • ${med.precautions.slice(0, 30)}...`,
          time: idx === 0 ? '08:00 AM' : idx === 1 ? '02:00 PM' : '08:00 PM',
          frequency: med.frequency,
          durationDays: 5,
        });
      });
    setAddedIds(analysisResult.medicines.map((m) => m.name));
    if (isAssistiveMode) speakText('Extracted medicines added to your reminders');
    alert('Medicines successfully added to your Medicine Reminders!');
  };

  return (
    <div
      className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-4 ${
        isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('home')}
            className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-black tracking-tight">{t.prescriptionAnalysis}</h1>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
          AI OCR & Safety
        </span>
      </div>

      {/* Safety Badge Matrix info banner */}
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Safety Standard: AI Confidence Calibration</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[10px] text-center font-bold">
          <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
            🟢 {t.confidenceClear}
          </div>
          <div className="p-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
            🟡 {t.confidenceVerify}
          </div>
          <div className="p-1.5 rounded-lg bg-red-50 text-red-800 border border-red-200">
            🔴 {t.confidenceCannotRead}
          </div>
        </div>
      </div>

      {/* Upload Box: User MUST add/take a photo first */}
      <div
        className={`p-5 rounded-3xl border text-center transition-all ${
          isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-200/80 shadow-sm'
        }`}
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-2.5">
          <FileText className="w-7 h-7" />
        </div>
        <h3 className="font-extrabold text-base text-slate-900">
          {language === 'ta' ? 'மருத்துவர் சீட்டு புகைப்படம் சேர்க்கவும்' : 'Add Doctor Prescription Photo'}
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
          {language === 'ta'
            ? 'புகைப்படத்தை எடுத்த பிறகு அல்லது பதிவேற்றிய பிறகு AI தானாகவே மருந்துகளை ஆய்வு செய்யும்.'
            : 'Capture or upload a prescription photo. AI extracts medicines and checks safety strictly from your image.'}
        </p>

        {/* Upload Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <label className="p-3.5 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center gap-2 border border-purple-200 cursor-pointer transition">
            <Camera className="w-4 h-4" />
            <span>📷 Take Photo</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>

          <label className="p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 cursor-pointer transition">
            <Upload className="w-4 h-4" />
            <span>📁 Upload File</span>
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {/* Or Try Sample Button */}
        {!selectedFile && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={handleLoadSample}
              className="text-xs font-bold text-[#1652C5] hover:underline cursor-pointer"
            >
              🧪 {language === 'ta' ? 'மாதிரி சீட்டை வைத்து பரிசோதிக்க (Try Sample)' : 'Or try with a sample prescription photo'}
            </button>
          </div>
        )}

        {/* Image Preview if selected */}
        {selectedFile && (
          <div className="mt-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 truncate">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{previewName || 'Photo Selected'}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setAnalysisResult(null);
                  setPreviewName('');
                }}
                className="text-xs font-bold text-red-500 hover:text-red-700 p-1 flex items-center gap-0.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>

            <div className="w-full max-h-48 overflow-hidden rounded-xl bg-white border border-slate-200 shadow-inner flex items-center justify-center">
              <img src={selectedFile} alt="Prescription Preview" className="max-h-48 object-contain" />
            </div>

            {/* Read & Analyze CTA */}
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full mt-2 py-3.5 px-4 rounded-2xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-black text-sm shadow-lg shadow-purple-500/25 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>
                {loading
                  ? (language === 'ta' ? 'புகைப்படத்தை ஆய்வு செய்கிறது...' : 'Analyzing Photo with AI OCR...')
                  : (language === 'ta' ? '⚡ புகைப்படத்திலிருந்து மருந்துகளைப் பிரித்தெடு' : '⚡ Extract & Verify from Photo')}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Loading Scanning State */}
      {loading && (
        <div className="p-6 rounded-3xl bg-white border border-purple-200 shadow-md text-center space-y-3 animate-pulse">
          <div className="w-12 h-12 mx-auto rounded-full bg-purple-100 text-purple-600 flex items-center justify-center animate-spin">
            <Sparkles className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-sm text-slate-800">
            {language === 'ta' ? 'மருத்துவர் சீட்டு ஆய்வு செய்யப்படுகிறது...' : 'AI is reading prescription handwriting...'}
          </h4>
          <p className="text-xs text-slate-500">
            Verifying medicine dosage, frequency, and clinical confidence levels.
          </p>
        </div>
      )}

      {/* EXTRACTED DETAILS: ONLY SHOWN AFTER PHOTO IS ADDED AND ANALYZED */}
      {analysisResult && (
        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Extracted from Uploaded Photo</span>
            </span>

            <button
              onClick={handleReset}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Scan Another</span>
            </button>
          </div>

          {/* Doctor & Clinic Header (Targeted Elements 1, 2, 3) */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-xs text-slate-800">
                  {analysisResult.doctorName || 'Doctor Prescription'}
                </h4>
                <p className="text-[11px] text-slate-400">
                  {analysisResult.clinic || 'Clinic Details'}
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
              {analysisResult.date || 'Today'}
            </span>
          </div>

          {/* Medicines List (Targeted Elements 4, 5, 6, 7) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Found Medicines ({analysisResult.medicines?.length || 0})
              </h3>
              {analysisResult.medicines?.length > 0 && (
                <button
                  onClick={addAllToReminders}
                  className="text-xs font-bold text-purple-700 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Import all to Reminders</span>
                </button>
              )}
            </div>

            {analysisResult.medicines?.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                No readable medicines found in this photo. Please ensure good lighting and clear handwriting.
              </div>
            ) : (
              analysisResult.medicines?.map((med, idx) => {
                const isClear = med.confidence === 'CLEAR';
                const isVerify = med.confidence === 'NEEDS_VERIFICATION';
                const isCannotRead = med.confidence === 'CANNOT_READ';

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCannotRead
                        ? 'bg-red-50/60 border-red-200'
                        : isVerify
                        ? 'bg-amber-50/50 border-amber-200'
                        : 'bg-white border-slate-100 shadow-sm'
                    }`}
                  >
                    {/* Confidence Chip */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                          <Pill className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-black text-sm text-slate-900">{med.name}</h4>
                          <p className="text-xs font-bold text-purple-700">{med.dosage}</p>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                          isClear
                            ? 'bg-emerald-100 text-emerald-800'
                            : isVerify
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {isClear && <CheckCircle className="w-3 h-3" />}
                        {isVerify && <AlertTriangle className="w-3 h-3" />}
                        {isCannotRead && <AlertOctagon className="w-3 h-3" />}
                        <span>{med.confidence.replace('_', ' ')}</span>
                      </span>
                    </div>

                    {/* Details Grid */}
                    <div className="space-y-1.5 text-xs text-slate-600 pt-1 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 font-medium">Timing & Frequency:</span>
                        <span className="font-bold text-slate-800">{med.timing}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 font-medium">Duration:</span>
                        <span className="font-bold text-slate-800">{med.duration}</span>
                      </div>
                      {med.purpose && (
                        <div className="pt-1">
                          <span className="text-slate-400 font-medium block">Purpose:</span>
                          <p className="font-medium text-slate-700">{med.purpose}</p>
                        </div>
                      )}
                      {med.precautions && (
                        <div className="pt-0.5">
                          <span className="text-slate-400 font-medium block">Precautions:</span>
                          <p className="font-semibold text-amber-800 bg-amber-50/80 p-2 rounded-xl mt-0.5">
                            ⚠️ {med.precautions}
                          </p>
                        </div>
                      )}
                      {med.confidenceNote && (
                        <p className="text-[11px] text-slate-400 italic pt-1">
                          AI Note: {med.confidenceNote}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Unclear lines warnings */}
          {analysisResult.unclearLines && analysisResult.unclearLines.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
              <h4 className="font-bold text-xs text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Doctor Verification Needed</span>
              </h4>
              <ul className="text-xs text-amber-800 list-disc list-inside">
                {analysisResult.unclearLines.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Medical Safety Disclaimer */}
          <div className="p-3 rounded-xl bg-slate-100 text-slate-500 text-[11px] leading-tight">
            ⚖️ {analysisResult.disclaimer || "Always follow your doctor's instructions. Please verify unconfirmed items with your pharmacist before taking."}
          </div>
        </div>
      )}
    </div>
  );
};
