import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Accessibility,
  CheckCircle,
} from 'lucide-react';

export const VoiceAssistantModal: React.FC = () => {
  const { language, setLanguage, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState(
    language === 'ta'
      ? 'வணக்கம்! கீழே உள்ள மைக்ரோஃபோன் பொத்தானை அழுத்தி பேசுங்கள். நான் உங்களுக்கு குரல் மூலம் பதிலளிப்பேன்.'
      : 'Hello! Tap the microphone button below and speak your health question. I will respond via voice.'
  );
  const [loading, setLoading] = useState(false);

  const startVoiceCapture = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please use text mode.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'ta' ? 'ta-IN' : 'en-US';
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsListening(true);
        setTranscript('');
      };

      recognition.onresult = (event: any) => {
        const current = event.results[0][0].transcript;
        setTranscript(current);
        if (event.results[0].isFinal) {
          processVoiceQuery(current);
        }
      };

      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
  };

  const processVoiceQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiResponse(data.text);
        speakText(data.text);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`pb-24 pt-2 px-4 max-w-md mx-auto space-y-5 text-center ${
      isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
    }`}>
      {/* Top Header */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={() => setActiveScreen('home')}
          className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-black tracking-tight">{t.voiceAssistant}</h1>
        <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
          <Accessibility className="w-5 h-5" />
        </div>
      </div>

      {/* Assistive Banner */}
      <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 text-blue-900 text-xs font-semibold">
        🗣️ {language === 'ta'
          ? 'டைப் செய்ய முடியாதவர்களுக்கான எளிய குரல் உதவியாளர்'
          : 'Hands-free assistive voice technology designed for elderly and accessible care'}
      </div>

      {/* Voice Visualizer Orb */}
      <div className="py-6 flex flex-col items-center justify-center">
        <div className="relative">
          {/* Animated pulsing rings when listening */}
          {isListening && (
            <>
              <div className="absolute -inset-4 bg-teal-400 rounded-full blur-xl opacity-40 animate-ping"></div>
              <div className="absolute -inset-8 bg-blue-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            </>
          )}

          <button
            onClick={startVoiceCapture}
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all transform active:scale-95 cursor-pointer relative z-10 ${
              isListening
                ? 'bg-red-500 text-white shadow-red-500/50 scale-105'
                : 'bg-gradient-to-tr from-[#1652C5] to-[#059669] text-white shadow-teal-500/30 hover:scale-105'
            }`}
          >
            {isListening ? (
              <MicOff className="w-12 h-12 animate-bounce" />
            ) : (
              <Mic className="w-12 h-12" />
            )}
            <span className="text-[11px] font-black uppercase tracking-wider mt-1">
              {isListening ? 'Listening...' : 'Tap to Speak'}
            </span>
          </button>
        </div>

        {transcript && (
          <div className="mt-4 p-3 bg-slate-100 rounded-2xl max-w-xs text-xs font-bold text-slate-800">
            "{transcript}"
          </div>
        )}
      </div>

      {/* Spoken Response Box */}
      <div className={`p-5 rounded-3xl border text-left transition-all ${
        isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#1652C5]">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>AI Voice Response</span>
          </div>

          <button
            onClick={() => speakText(aiResponse)}
            className="p-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
            title="Repeat voice"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed whitespace-pre-line">
          {aiResponse}
        </p>
      </div>

      {/* Preset Voice Prompts */}
      <div className="space-y-1.5 text-left">
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          {language === 'ta' ? 'மாதிரி குரல் கேள்விகள்' : 'Sample Questions to Try'}
        </p>
        <div className="grid grid-cols-1 gap-2">
          {[
            language === 'ta' ? 'எனக்கு தலைவலி இருக்கிறது, என்ன செய்வது?' : 'I have a headache, what should I do?',
            language === 'ta' ? 'பாராசிட்டமால் மாத்திரை எப்போது சாப்பிட வேண்டும்?' : 'When should I take Paracetamol 500mg?',
            language === 'ta' ? 'இதயத் துடிப்பு 72 bpm சரியா?' : 'Is a heart rate of 72 bpm normal?',
          ].map((prompt, i) => (
            <button
              key={i}
              onClick={() => {
                setTranscript(prompt);
                processVoiceQuery(prompt);
              }}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-teal-50 transition text-left"
            >
              🎤 "{prompt}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
