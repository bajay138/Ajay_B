import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SmartCareLogo } from './SmartCareLogo';
import {
  Download,
  Smartphone,
  Share2,
  Check,
  Copy,
  Laptop,
  Apple,
  ExternalLink,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallModalProps> = ({ isOpen, onClose }) => {
  const { language, isAssistiveMode } = useApp();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'android' | 'ios' | 'pc' | 'code'>('android');

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      alert(
        language === 'ta'
          ? 'உங்கள் உலாவியில் மூன்று புள்ளிகளை (⋮) அழுத்தி "Install app" அல்லது "Add to Home screen" என்பதைத் தேர்ந்தெடுக்கவும்.'
          : 'Please tap your browser menu (⋮ or Share) and select "Install app" or "Add to Home screen".'
      );
    }
  };

  const copyAppUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md p-5 sm:p-6 space-y-4 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <SmartCareLogo size="sm" showText={false} showTagline={false} />
            <div>
              <h3 className="font-black text-base sm:text-lg text-slate-900 leading-tight">
                {language === 'ta' ? 'Smart Care-ஐ பதிவிறக்குவது எப்படி?' : 'Download & Install Smart Care'}
              </h3>
              <p className="text-[11px] text-slate-400 font-medium">
                Healthier Today • Brighter Tomorrow
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 font-bold rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Quick One-Click Install Button if supported */}
        {deferredPrompt && !isInstalled && (
          <button
            onClick={handleInstallClick}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#1652C5] hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 cursor-pointer transition animate-bounce"
          >
            <Download className="w-5 h-5" />
            <span>
              {language === 'ta' ? 'நேரடியாக Install செய்க' : 'Install Smart Care App Directly'}
            </span>
          </button>
        )}

        {/* Platform Selector Tabs */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-2xl text-[11px] font-bold text-center">
          <button
            onClick={() => setActiveTab('android')}
            className={`py-2 rounded-xl transition cursor-pointer ${
              activeTab === 'android'
                ? 'bg-white text-[#1652C5] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🤖 Android
          </button>
          <button
            onClick={() => setActiveTab('ios')}
            className={`py-2 rounded-xl transition cursor-pointer ${
              activeTab === 'ios'
                ? 'bg-white text-[#1652C5] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🍎 iPhone
          </button>
          <button
            onClick={() => setActiveTab('pc')}
            className={`py-2 rounded-xl transition cursor-pointer ${
              activeTab === 'pc'
                ? 'bg-white text-[#1652C5] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            💻 PC / Laptop
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`py-2 rounded-xl transition cursor-pointer ${
              activeTab === 'code'
                ? 'bg-white text-[#1652C5] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            📦 Zip Code
          </button>
        </div>

        {/* Tab 1: Android Guide */}
        {activeTab === 'android' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs text-slate-700">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
              <span>🤖 ஆண்ட்ராய்டு போனில் App-ஆக டவுன்லோட் செய்ய:</span>
            </h4>
            <ol className="space-y-2 list-decimal list-inside font-medium leading-relaxed">
              <li>
                உங்கள் மொபைல் <strong>Google Chrome</strong> உலாவியில் இந்த ஆப் லிங்கை திறக்கவும்.
              </li>
              <li>
                மேல் வலது மூலையில் உள்ள <strong>மூன்று புள்ளிகளை (⋮)</strong> தட்டவும்.
              </li>
              <li>
                தோன்றும் மெனுவில் <strong>"Install app"</strong> அல்லது <strong>"Add to Home screen"</strong> என்பதைத் தேர்ந்தெடுக்கவும்.
              </li>
              <li>
                உடனே உங்கள் மொபைலின் முகப்புத் திரையில் (Home Screen) Smart Care அப்ளிகேஷன் வந்துவிடும்!
              </li>
            </ol>
          </div>
        )}

        {/* Tab 2: iPhone / iOS Guide */}
        {activeTab === 'ios' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs text-slate-700">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
              <span>🍎 iPhone / iPad-ல் App-ஆக டவுன்லோட் செய்ய:</span>
            </h4>
            <ol className="space-y-2 list-decimal list-inside font-medium leading-relaxed">
              <li>
                ஆப்பிள் <strong>Safari</strong> உலாவியில் இந்த லிங்கை திறக்கவும்.
              </li>
              <li>
                கீழே உள்ள <strong>Share (பகிர் ⬆️)</strong> ஐகானை தட்டவும்.
              </li>
              <li>
                கீழே உருட்டி <strong>"Add to Home Screen" (முகப்புத் திரையில் சேர்க்க)</strong> என்பதைத் தட்டவும்.
              </li>
              <li>
                மேல் வலதுபுறத்தில் உள்ள <strong>"Add"</strong> என்பதை அழுத்தினால் iPhone ஆப்பாகச் செயல்படும்!
              </li>
            </ol>
          </div>
        )}

        {/* Tab 3: PC / Desktop Guide */}
        {activeTab === 'pc' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs text-slate-700">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
              <span>💻 கணினி / லேப்டாப்பில் Install செய்ய:</span>
            </h4>
            <ol className="space-y-2 list-decimal list-inside font-medium leading-relaxed">
              <li>
                <strong>Google Chrome</strong> அல்லது <strong>Microsoft Edge</strong>-ல் URL பாரின் வலது ஓரத்தில் உள்ள <strong>Install (💻/📲)</strong> ஐகானை கிளிக் செய்யவும்.
              </li>
              <li>
                அல்லது உலாவி மெனுவில் சென்று <strong>"Install Smart Care"</strong> என்பதைத் தேர்ந்தெடுக்கவும்.
              </li>
              <li>
                உங்கள் கணினி டெஸ்க்டாப்பில் தனி சாஃப்ட்வேர் போல இயங்கும்!
              </li>
            </ol>
          </div>
        )}

        {/* Tab 4: Project Source Code (.Zip) */}
        {activeTab === 'code' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs text-slate-700">
            <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
              <span>📦 புராஜெக்ட் கோப்புகளை (Source Code) டவுன்லோட் செய்ய:</span>
            </h4>
            <p className="font-medium leading-relaxed">
              Google AI Studio Build பக்கத்தின் மேல் வலது மூலையில் உள்ள <strong>"Export" / "Download Zip"</strong> பொத்தானை கிளிக் செய்து முழு React + TypeScript கோப்புகளையும் உங்கள் கணினியில் ஜிப் ஃபைலாகப் பதிவிறக்கிக் கொள்ளலாம்.
            </p>
            <div className="p-2.5 bg-blue-50 text-[#1652C5] rounded-xl font-bold text-[11px]">
              💡 GitHub-க்கு ஏற்றுமதி செய்ய "Export to GitHub" என்ற ஆப்ஷனையும் பயன்படுத்தலாம்!
            </div>
          </div>
        )}

        {/* Copy App Link to open on mobile */}
        <div className="pt-2">
          <p className="text-[11px] text-slate-500 font-semibold mb-1.5">
            {language === 'ta' ? 'உங்கள் போனில் திறக்க இந்த லிங்கை காப்பி செய்யவும்:' : 'Copy app link to open on your phone:'}
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={window.location.href}
              className="flex-1 px-3 py-2 bg-slate-100 rounded-xl text-xs text-slate-600 font-mono select-all truncate border border-slate-200"
            />
            <button
              onClick={copyAppUrl}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
        >
          {language === 'ta' ? 'சரி, புரிந்தது' : 'Got it!'}
        </button>
      </div>
    </div>
  );
};
