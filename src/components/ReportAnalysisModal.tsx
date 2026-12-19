import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import { ReportAnalysisResult } from '../types';
import {
  ChevronLeft,
  FileCheck2,
  Upload,
  Camera,
  Sparkles,
  HelpCircle,
  MessageSquare,
  Send,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Stethoscope,
  Trash2,
  RotateCcw,
} from 'lucide-react';

export const ReportAnalysisModal: React.FC = () => {
  const { language, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState<string>('');
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);

  // reportResult is null until user uploads/takes a photo and analyzes it!
  const [reportResult, setReportResult] = useState<ReportAnalysisResult | null>(null);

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
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 600, 700);
      ctx.fillStyle = '#0f766e';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('Metropolis Diagnostics & Health Center', 40, 50);
      ctx.fillStyle = '#475569';
      ctx.font = '14px sans-serif';
      ctx.fillText('Patient Report: Complete Metabolic Screen | Date: 03 Oct 2026', 40, 80);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('Test Name                 Value         Reference Range', 40, 130);
      ctx.fillStyle = '#334155';
      ctx.font = '15px sans-serif';
      ctx.fillText('Hemoglobin (Hb)           14.2 g/dL     13.0 - 17.0 g/dL', 40, 170);
      ctx.fillText('Fasting Blood Glucose     94 mg/dL      70 - 99 mg/dL', 40, 210);
      ctx.fillText('Total Cholesterol         208 mg/dL     < 200 mg/dL', 40, 250);
      ctx.fillText('Platelet Count            240,000 /mcL  150,000 - 450,000', 40, 290);
      ctx.fillText('Serum Creatinine          0.9 mg/dL     0.7 - 1.2 mg/dL', 40, 330);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setSelectedFile(dataUrl);
      setPreviewName('Sample_Blood_Test_Report.jpg');
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert(language === 'ta' ? 'முதலில் ஒரு அறிக்கையை பதிவேற்றவும்.' : 'Please take or upload a lab report photo first.');
      return;
    }

    setLoading(true);
    if (isAssistiveMode) speakText('Analyzing medical lab report with AI');

    try {
      const res = await fetch('/api/analyze-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedFile,
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReportResult(data);
        if (isAssistiveMode) speakText('Report analysis complete.');
      } else {
        alert('Failed to analyze report. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Error analyzing medical report.');
    } finally {
      setLoading(false);
    }
  };

  const handleAskMyReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !reportResult) return;

    setAsking(true);
    if (isAssistiveMode) speakText(`Asking report: ${question}`);

    try {
      const res = await fetch('/api/analyze-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.trim(),
          reportText: JSON.stringify(reportResult.tests),
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReportResult((prev) =>
          prev
            ? {
                ...prev,
                answerToQuestion: data.answerToQuestion || data.summary,
              }
            : null
        );
        if (isAssistiveMode && data.answerToQuestion) {
          speakText(data.answerToQuestion);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAsking(false);
    }
  };

  const handleReset = () => {
    setReportResult(null);
    setSelectedFile(null);
    setPreviewName('');
    setQuestion('');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'NORMAL':
        return (
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            ● Normal
          </span>
        );
      case 'BORDERLINE':
        return (
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
            ▲ Borderline
          </span>
        );
      case 'HIGH':
        return (
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-red-100 text-red-800">
            ▲ High
          </span>
        );
      case 'LOW':
        return (
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
            ▼ Low
          </span>
        );
      default:
        return null;
    }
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
          <h1 className="text-xl font-black tracking-tight">{t.reportAnalysis}</h1>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800">
          Ask My Report
        </span>
      </div>

      {/* Upload Box: User MUST add photo first */}
      <div
        className={`p-5 rounded-3xl border text-center transition-all ${
          isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-200/80 shadow-sm'
        }`}
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-2.5">
          <FileCheck2 className="w-7 h-7" />
        </div>
        <h3 className="font-extrabold text-base text-slate-900">
          {language === 'ta' ? 'மருத்துவ அறிக்கைப் புகைப்படம் சேர்க்கவும்' : 'Add Lab Test Report Photo'}
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
          {language === 'ta'
            ? 'இரத்தப் பரிசோதனை அல்லது ஆய்வக அறிக்கையின் புகைப்படத்தை பதிவேற்றி AI விளக்கம் பெறவும்.'
            : 'Capture or upload blood test report. AI explains all markers in simple plain language.'}
        </p>

        {/* Upload Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <label className="p-3.5 rounded-2xl bg-cyan-50 hover:bg-cyan-100 text-cyan-700 font-bold text-xs flex items-center justify-center gap-2 border border-cyan-200 cursor-pointer transition">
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
              🧪 {language === 'ta' ? 'மாதிரி அறிக்கையை வைத்து பரிசோதிக்க (Try Sample)' : 'Or try with a sample lab report photo'}
            </button>
          </div>
        )}

        {/* Image Preview if selected */}
        {selectedFile && (
          <div className="mt-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 truncate">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{previewName || 'Report Selected'}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setReportResult(null);
                  setPreviewName('');
                }}
                className="text-xs font-bold text-red-500 hover:text-red-700 p-1 flex items-center gap-0.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>

            <div className="w-full max-h-48 overflow-hidden rounded-xl bg-white border border-slate-200 shadow-inner flex items-center justify-center">
              <img src={selectedFile} alt="Report Preview" className="max-h-48 object-contain" />
            </div>

            {/* Read & Analyze CTA */}
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full mt-2 py-3.5 px-4 rounded-2xl bg-cyan-600 hover:bg-cyan-700 active:scale-[0.98] text-white font-black text-sm shadow-lg shadow-cyan-500/25 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>
                {loading
                  ? (language === 'ta' ? 'அறிக்கை ஆய்வு செய்யப்படுகிறது...' : 'Analyzing Report with AI...')
                  : (language === 'ta' ? '⚡ அறிக்கையை பகுப்பாய்வு செய்' : '⚡ Analyze Report with AI')}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Loading Scanning State */}
      {loading && (
        <div className="p-6 rounded-3xl bg-white border border-cyan-200 shadow-md text-center space-y-3 animate-pulse">
          <div className="w-12 h-12 mx-auto rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center animate-spin">
            <Sparkles className="w-6 h-6" />
          </div>
          <h4 className="font-bold text-sm text-slate-800">
            {language === 'ta' ? 'ஆய்வக அளவுகள் பரிசீலிக்கப்படுகின்றன...' : 'Reading medical markers and ranges...'}
          </h4>
          <p className="text-xs text-slate-500">
            Translating complex biological metrics into plain friendly language.
          </p>
        </div>
      )}

      {/* EXTRACTED REPORT DETAILS: ONLY SHOWN AFTER PHOTO IS ADDED AND ANALYZED */}
      {reportResult && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Extracted from Report Photo</span>
            </span>

            <button
              onClick={handleReset}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Scan Another</span>
            </button>
          </div>

          {/* Report Info Card */}
          <div
            className={`p-4 rounded-3xl border transition-all ${
              isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-800">{reportResult.reportTitle}</h3>
                  <p className="text-xs text-slate-400 font-medium">{reportResult.labName}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-lg">
                {reportResult.date}
              </span>
            </div>

            {/* AI Layman Summary */}
            <div className="mt-3 p-3.5 rounded-2xl bg-cyan-50/70 border border-cyan-100">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-cyan-900 mb-1">
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span>AI Plain-Language Summary</span>
              </div>
              <p className="text-xs sm:text-[13px] text-cyan-950 font-medium leading-relaxed">
                {reportResult.summary}
              </p>
            </div>
          </div>

          {/* Ask My Report Interactive Section */}
          <div
            className={`p-4 rounded-3xl border ${
              isAssistiveMode
                ? 'bg-neutral-900 border-yellow-400'
                : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-black text-sm text-blue-950">
                  {language === 'ta' ? '🤖 என் அறிக்கையிடம் கேள் (Ask My Report)' : '🤖 Ask My Report'}
                </h4>
                <p className="text-[11px] text-blue-800">Ask any question about your values or ranges</p>
              </div>
            </div>

            {/* Suggested chips */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                language === 'ta' ? 'இந்த report-ல என்ன இருக்கு?' : 'What does this report show?',
                language === 'ta' ? 'கொலஸ்ட்ரால் ஆபத்தா?' : 'Is my cholesterol risky?',
                language === 'ta' ? 'சர்க்கரை அளவு இயல்பா?' : 'Is my blood glucose normal?',
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => setQuestion(prompt)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white text-blue-700 font-semibold border border-blue-200 hover:bg-blue-100 transition"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input box */}
            <form onSubmit={handleAskMyReport} className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={
                  language === 'ta' ? 'உங்கள் கேள்வியை தட்டச்சு செய்க...' : 'Type your question about this report...'
                }
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-blue-200 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={asking || !question.trim()}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition flex items-center gap-1 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{asking ? '...' : 'Ask'}</span>
              </button>
            </form>

            {/* AI Answer Box */}
            {reportResult.answerToQuestion && (
              <div className="mt-3 p-3 bg-white rounded-2xl border border-blue-200 shadow-sm space-y-1">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                  AI Answer:
                </span>
                <p className="text-xs sm:text-[13px] text-slate-700 font-medium leading-relaxed">
                  {reportResult.answerToQuestion}
                </p>
              </div>
            )}
          </div>

          {/* Test Parameters Breakdown */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Found Lab Markers ({reportResult.tests?.length || 0})
            </h3>

            <div className="space-y-2">
              {reportResult.tests?.map((test, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-800">{test.name}</h4>
                      <p className="text-[11px] text-slate-400">Normal Range: {test.reference}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xs sm:text-sm text-slate-900">{test.value}</p>
                      {getStatusBadge(test.status)}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-50">
                    {test.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Discussion Points */}
          {reportResult.doctorDiscussionPoints && reportResult.doctorDiscussionPoints.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
              <h4 className="font-bold text-xs text-amber-900 flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-amber-700" />
                <span>Doctor Consultation Points</span>
              </h4>
              <ul className="text-xs text-amber-800 list-disc list-inside space-y-0.5">
                {reportResult.doctorDiscussionPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Disclaimer */}
          <div className="p-3 rounded-xl bg-slate-100 text-slate-500 text-[11px] leading-tight">
            ⚖️ {reportResult.disclaimer}
          </div>
        </div>
      )}
    </div>
  );
};
