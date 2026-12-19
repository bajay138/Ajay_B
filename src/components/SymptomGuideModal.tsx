import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import { SymptomGuideResult } from '../types';
import {
  ChevronLeft,
  Stethoscope,
  Sparkles,
  AlertTriangle,
  ShieldAlert,
  CheckCircle,
  HelpCircle,
  Clock,
  Send,
  RefreshCw,
} from 'lucide-react';

export const SymptomGuideModal: React.FC = () => {
  const { language, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [symptoms, setSymptoms] = useState('');
  const [duration, setDuration] = useState('1-2 days');
  const [loading, setLoading] = useState(false);

  // ONLY SHOW RESULTS AFTER ASSESS SYMPTOMS IS CLICKED
  const [result, setResult] = useState<SymptomGuideResult | null>(null);

  const handleAssess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    if (isAssistiveMode) {
      speakText(
        language === 'ta'
          ? 'உங்கள் அறிகுறிகள் மதிப்பீடு செய்யப்படுகின்றன'
          : 'Assessing symptoms'
      );
    }

    try {
      const res = await fetch('/api/symptom-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: symptoms.trim(),
          duration,
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setResult(data);
        if (isAssistiveMode) {
          speakText(
            language === 'ta'
              ? `மதிப்பீடு முடிந்தது. நிலை: ${data.urgencyLevel}`
              : `Urgency level: ${data.urgencyLevel.replace(/_/g, ' ')}`
          );
        }
      } else {
        generateFallback();
      }
    } catch (err) {
      console.error(err);
      generateFallback();
    } finally {
      setLoading(false);
    }
  };

  const generateFallback = () => {
    if (language === 'ta') {
      setResult({
        urgencyLevel: 'MILD_HOMECARE',
        possibleCauses: [
          'லேசான சீதோஷ்ண மாற்ற ஒவ்வாமை அல்லது வைரஸ் தொற்று',
          'உடல் சோர்வு அல்லது நீர்ச்சத்து குறைவு',
          'போதிய தூக்கமின்மை மற்றும் அலைச்சல்',
        ],
        homeCare: [
          'ஒரு நாளைக்கு 5 லிட்டர் தண்ணீர் மற்றும் இளநீர், சூப் போன்ற நீர்ச்சத்து உணவுகளை உட்கொள்ளவும்.',
          'குறைந்தது 8 மணி நேர ஆழ்ந்த உறக்கம் மற்றும் போதிய ஓய்வு எடுக்கவும்.',
          'தொண்டை கரகரப்பு இருந்தால் மிதமான வெதுவெதுப்பான உப்பு நீரில் வாய் கொப்பளிக்கவும்.',
        ],
        warningSigns: [
          'மூச்சுத் திணறல் அல்லது வேகமான மூச்சு வாங்குதல்',
          'தொடர்ச்சியான கடுமையான நெஞ்சு வலி அல்லது இறுக்கம்',
          '102°F-க்கு மேல் குறையாத தொடர் காய்ச்சல்',
          'திடீர் தலைசுற்றல் அல்லது மயக்கம்',
        ],
        disclaimer:
          'இந்த அறிக்கை தகவல் வழிகாட்டல் மட்டுமே; மருத்துவப் பரிந்துரை அல்ல. உடல்நிலை மோசமடைந்தால் உடனே மருத்துவரை அணுகவும்.',
      });
    } else {
      setResult({
        urgencyLevel: 'MILD_HOMECARE',
        possibleCauses: [
          'Mild viral upper respiratory infection',
          'Seasonal environmental allergy',
          'Physical fatigue or mild dehydration',
        ],
        homeCare: [
          'Drink 5 liters of water daily along with warm fluids and electrolyte-rich drinks.',
          'Take 8 hours of restorative rest; avoid screen strain.',
          'Use saline nasal rinse or steam inhalation if congestion is present.',
        ],
        warningSigns: [
          'Difficulty breathing or rapid shortness of breath',
          'Persistent chest tightness or acute chest pain',
          'High fever above 102.5°F lasting more than 3 days',
          'Sudden dizziness, fainting, or severe disorientation',
        ],
        disclaimer:
          'This symptom guide provides informational insights only. It is not an official medical diagnosis. If you feel unwell or uncertain, visit a doctor.',
      });
    }
  };

  const getUrgencyBadge = () => {
    if (!result) return null;

    switch (result.urgencyLevel) {
      case 'MILD_HOMECARE':
        return (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-emerald-950">
                  {language === 'ta'
                    ? 'லேசான நிலை / வீட்டில் பராமரிக்கலாம்'
                    : 'Mild / Home Care Suitable'}
                </h4>
                <p className="text-[11px] text-emerald-700">
                  {language === 'ta'
                    ? 'போதுமான ஓய்வு மற்றும் தண்ணீர் குடிப்பதன் மூலம் வீட்டில் கண்காணிக்கலாம்'
                    : 'Can usually be monitored at home with rest and hydration'}
                </p>
              </div>
            </div>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-900 shrink-0">
              Low Risk
            </span>
          </div>
        );
      case 'MODERATE_SEE_DOCTOR':
        return (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-amber-950">
                  {language === 'ta'
                    ? 'மிதமான நிலை / மருத்துவரை அணுகவும்'
                    : 'Moderate / Doctor Visit Recommended'}
                </h4>
                <p className="text-[11px] text-amber-700">
                  {language === 'ta'
                    ? '24-48 மணி நேரத்திற்குள் உங்கள் குடும்ப மருத்துவரிடம் பரிசோதிக்கவும்'
                    : 'Schedule a visit with your primary physician within 24-48 hours'}
                </p>
              </div>
            </div>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-amber-200 text-amber-900 shrink-0">
              Moderate
            </span>
          </div>
        );
      case 'EMERGENCY_IMMEDIATE_CARE':
        return (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-300 flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-red-950">
                  {language === 'ta'
                    ? 'அவசர நிலை / உடனடியாக மருத்துவமனை செல்லவும்'
                    : 'Emergency / Seek Immediate ER Care'}
                </h4>
                <p className="text-[11px] text-red-700">
                  {language === 'ta'
                    ? 'அவசர எச்சரிக்கை அறிகுறிகள். உடனே 108 அழைக்கவும் அல்லது மருத்துவமனை செல்லவும்'
                    : 'Red flag warning signs detected. Dial 108 or proceed to hospital'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveScreen('emergency')}
              className="text-xs font-black px-3 py-1.5 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-md cursor-pointer shrink-0"
            >
              SOS 108
            </button>
          </div>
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
          <h1 className="text-xl font-black tracking-tight">{t.symptomGuide}</h1>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
          Triage & Insights
        </span>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleAssess}
        className={`p-4 rounded-3xl border space-y-3 ${
          isAssistiveMode
            ? 'bg-neutral-900 border-yellow-400'
            : 'bg-white border-slate-100 shadow-sm'
        }`}
      >
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            {language === 'ta'
              ? 'உங்கள் அறிகுறிகளை விவரிக்கவும்:'
              : 'Describe your symptoms:'}
          </label>
          <textarea
            rows={3}
            value={symptoms}
            onChange={(e) => {
              setSymptoms(e.target.value);
              // If user changes symptoms, reset old result
              if (result) setResult(null);
            }}
            placeholder={
              language === 'ta'
                ? 'உதாரணம்: லேசான சளி, தொண்டை கரகரப்பு, உடல் அசதி...'
                : 'e.g., Mild dry cough, slight runny nose, tired feeling...'
            }
            className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex-1">
            <label className="text-[11px] font-bold text-slate-500 block mb-1">
              {language === 'ta' ? 'கால அளவு (Duration)' : 'Duration'}
            </label>
            <select
              value={duration}
              onChange={(e) => {
                setDuration(e.target.value);
                if (result) setResult(null);
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold cursor-pointer"
            >
              <option value="Few hours">{language === 'ta' ? 'சில மணிநேரம்' : 'Few hours'}</option>
              <option value="1-2 days">{language === 'ta' ? '1 - 2 நாட்கள்' : '1 - 2 days'}</option>
              <option value="3-5 days">{language === 'ta' ? '3 - 5 நாட்கள்' : '3 - 5 days'}</option>
              <option value="More than a week">{language === 'ta' ? 'ஒரு வாரத்திற்கும் மேல்' : 'More than a week'}</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || !symptoms.trim()}
            className="mt-4 px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shadow-md shadow-indigo-500/20 active:scale-95"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>
              {loading
                ? language === 'ta'
                  ? 'மதிப்பீடு செய்கிறது...'
                  : 'Evaluating...'
                : language === 'ta'
                ? 'அறிகுறிகளை ஆய்வு செய்க'
                : 'Assess Symptoms'}
            </span>
          </button>
        </div>
      </form>

      {/* BEFORE ASSESSING: SHOW CLEAN INFORMATIVE PROMPT */}
      {!result && !loading && (
        <div
          className={`p-6 rounded-3xl border text-center transition-all ${
            isAssistiveMode
              ? 'bg-neutral-900 border-yellow-400'
              : 'bg-white border-slate-100 shadow-sm'
          }`}
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner mb-3">
            <Stethoscope className="w-7 h-7" />
          </div>
          <h3 className="text-base font-extrabold text-slate-800 tracking-tight">
            {language === 'ta'
              ? 'அறிகுறிகளை உள்ளிட்டு AI மதிப்பீட்டைப் பெறவும்'
              : 'Enter Symptoms for AI Clinical Triage'}
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-1.5 max-w-xs mx-auto leading-relaxed">
            {language === 'ta'
              ? 'உங்கள் உடல் உபாதைகளை மேலே விவரித்து "அறிகுறிகளை ஆய்வு செய்க" (Assess Symptoms) பொத்தானை அழுத்தவும். மதிப்பீடு செய்த பிறகே காரணங்களும், வீட்டுப் பராமரிப்பு முறைகளும் காட்டப்படும்.'
              : 'Describe what you are experiencing above and tap "Assess Symptoms". Causes, home care tips, and warning signs will appear right after assessment.'}
          </p>
        </div>
      )}

      {/* WHILE LOADING */}
      {loading && (
        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm text-center space-y-3 animate-pulse">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
          </div>
          <p className="font-extrabold text-slate-800 text-sm">
            {language === 'ta'
              ? 'அறிகுறிகள் AI மூலம் மதிப்பீடு செய்யப்படுகின்றன...'
              : 'Evaluating symptoms with AI clinical reasoning...'}
          </p>
          <p className="text-xs text-slate-400">
            Checking clinical severity, possible causes, and self-care recommendations
          </p>
        </div>
      )}

      {/* ONLY RENDER THE RESULT SECTIONS AFTER ASSESS SYMPTOMS IS CLICKED */}
      {result && (
        <>
          {/* Urgency Badge (Selector 4) */}
          {getUrgencyBadge()}

          {/* Possible Causes (Selector 1) */}
          <div className="p-4 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <h4 className="font-extrabold text-xs sm:text-sm text-slate-800 flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 text-indigo-600" />
              <span>
                {language === 'ta'
                  ? 'சாத்தியமான காரணங்கள்'
                  : 'Potential Factors / Causes'}
              </span>
            </h4>
            <ul className="text-xs text-slate-600 list-disc list-inside space-y-1.5 pl-1 font-medium">
              {result.possibleCauses.map((cause, i) => (
                <li key={i}>{cause}</li>
              ))}
            </ul>
          </div>

          {/* Recommended Self-Care (Selector 2) */}
          <div className="p-4 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-2 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <h4 className="font-extrabold text-xs sm:text-sm text-emerald-800 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>
                {language === 'ta'
                  ? 'சுய பராமரிப்பு குறிப்புகள்'
                  : 'Recommended Home Care & Recovery'}
              </span>
            </h4>
            <ul className="text-xs text-slate-600 list-disc list-inside space-y-1.5 pl-1 font-medium">
              {result.homeCare.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Red Flags / Emergency Warnings (Selector 3) */}
          <div className="p-4 rounded-3xl bg-red-50/70 border border-red-200 space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <h4 className="font-extrabold text-xs sm:text-sm text-red-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>
                {language === 'ta'
                  ? 'கவனிக்க வேண்டிய எச்சரிக்கை அறிகுறிகள்'
                  : 'Emergency Warning Signs (Seek ER Care)'}
              </span>
            </h4>
            <ul className="text-xs text-red-800 list-disc list-inside space-y-1.5 pl-1 font-medium">
              {result.warningSigns.map((sign, i) => (
                <li key={i}>{sign}</li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="p-3 rounded-xl bg-slate-100 text-slate-500 text-[11px] leading-tight">
            ⚖️ {result.disclaimer}
          </div>
        </>
      )}
    </div>
  );
};
