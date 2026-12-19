import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  Send,
  Mic,
  MicOff,
  Volume2,
  Sparkles,
  Bot,
  User,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export const AIAssistantModal: React.FC = () => {
  const { language, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text:
        language === 'ta'
          ? 'வணக்கம்! நான் உங்கள் ஸ்மார்ட் கேர் AI நல உதவியாளர். நீங்கள் உடல்நலம், சத்தான உணவு, மருந்துகள் அல்லது உடற்பயிற்சி பற்றிய கேள்விகளை கேட்கலாம்.'
          : "Hello! I'm your SmartCare AI Health Assistant. Feel free to ask about symptoms, wellness habits, medications, or preventive care.",
      time: 'Just now',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend.trim(),
          history: messages.map((m) => ({ role: m.sender === 'user' ? 'user' : 'model', text: m.text })),
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.text || 'Unable to generate response.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
        if (isAssistiveMode) {
          speakText(aiMsg.text.slice(0, 200));
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'ta' ? 'ta-IN' : 'en-US';
      recognition.interimResults = false;
      recognition.continuous = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
          handleSend(transcript);
        }
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  const suggestedQuestions =
    language === 'ta'
      ? [
          'காய்ச்சல் வந்தால் என்ன முதலுதவி செய்ய வேண்டும்?',
          'இரத்த அழுத்தத்தை (BP) 120/80-ல் பராமரிப்பது எப்படி?',
          'தினமும் எவ்வளவு தண்ணீர் குடிக்க வேண்டும்?',
          'வைட்டமின் D குறைபாடு அறிகுறிகள் என்ன?',
        ]
      : [
          'What should I do for a mild seasonal fever?',
          'How can I maintain normal blood pressure?',
          'What are the signs of dehydration?',
          'Tips for improving sleep quality?',
        ];

  return (
    <div className={`pb-24 pt-2 px-4 max-w-md mx-auto h-[90vh] flex flex-col ${
      isAssistiveMode ? 'text-yellow-300' : 'text-slate-800'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between pt-1 pb-2 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('home')}
            className="p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
              <span>{t.aiAssistantTitle}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
            </h1>
            <p className="text-[10px] text-slate-400">Powered by Gemini 3.8 Flash</p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([messages[0]]);
            if (isAssistiveMode) speakText('Chat cleared');
          }}
          className="p-2 text-slate-400 hover:text-slate-600 transition"
          title="Clear chat"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto py-3 space-y-3">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div key={m.id} className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm text-sm">
                  🤖
                </div>
              )}
              <div
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed relative ${
                  isUser
                    ? 'bg-[#1652C5] text-white rounded-br-xs shadow-sm shadow-blue-500/10'
                    : isAssistiveMode
                    ? 'bg-neutral-900 border border-yellow-400 text-yellow-300 rounded-bl-xs'
                    : 'bg-white border border-slate-100 text-slate-800 rounded-bl-xs shadow-sm'
                }`}
              >
                <div className="whitespace-pre-line font-medium">{m.text}</div>
                <div className="flex items-center justify-between mt-1.5 pt-1 border-t border-white/10 text-[9px] opacity-70">
                  <span>{m.time}</span>
                  {!isUser && (
                    <button
                      onClick={() => speakText(m.text)}
                      className="p-1 hover:opacity-100 cursor-pointer"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-2 items-center text-xs text-slate-400 italic">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            <span>AI is reviewing clinical guidance...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested prompts carousel */}
      <div className="py-2 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="text-[11px] px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 font-semibold shrink-0 hover:bg-teal-50 hover:border-teal-200 transition"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Input Box */}
      <div className="pt-2 border-t border-slate-100 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleVoiceInput}
            className={`p-2.5 rounded-xl border transition ${
              isListening
                ? 'bg-red-500 text-white border-red-500 animate-pulse'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
            }`}
            title="Speech input"
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={language === 'ta' ? 'கேள்வி கேளுங்கள்...' : 'Ask any health question...'}
            className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-[#1652C5] text-white hover:bg-blue-700 transition disabled:opacity-50 cursor-pointer shadow-md shadow-blue-500/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-center text-slate-400 mt-1">
          SmartCare AI provides general wellness information, not medical diagnosis.
        </p>
      </div>
    </div>
  );
};
