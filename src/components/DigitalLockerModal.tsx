import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  FolderArchive,
  FileText,
  FileCheck2,
  Stethoscope,
  Download,
  Eye,
  Plus,
  Search,
} from 'lucide-react';

export const DigitalLockerModal: React.FC = () => {
  const { checkups, language, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [activeCategory, setActiveCategory] = useState<'all' | 'prescriptions' | 'reports' | 'notes'>('all');
  const [search, setSearch] = useState('');

  const documents = checkups.flatMap((c) => [
    {
      id: `presc-${c.id}`,
      title: c.prescriptionName || `Prescription_${c.monthKey}.pdf`,
      type: 'prescription' as const,
      category: 'prescriptions',
      date: c.dateFormatted,
      doctor: c.doctorName || 'Dr. Ramanathan, MD',
      size: '1.2 MB',
    },
    {
      id: `rep-${c.id}`,
      title: c.labReportName || `Lab_Report_${c.monthKey}.pdf`,
      type: 'report' as const,
      category: 'reports',
      date: c.dateFormatted,
      doctor: 'Metropolis Diagnostics',
      size: '2.4 MB',
    },
    {
      id: `note-${c.id}`,
      title: `Clinical Consultation Notes - ${c.monthKey}`,
      type: 'note' as const,
      category: 'notes',
      date: c.dateFormatted,
      doctor: c.doctorName || 'Dr. Ramanathan, MD',
      size: '340 KB',
    },
  ]);

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory = activeCategory === 'all' || doc.category === activeCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      doc.doctor.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
          <h1 className="text-xl font-black tracking-tight">{t.digitalLocker}</h1>
        </div>

        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
          Encrypted & Safe
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={language === 'ta' ? 'ஆவணங்களைத் தேடுக...' : 'Search records by name or doctor...'}
          className="w-full pl-9 pr-4 py-2 rounded-2xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
        />
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'all', label: 'All Files' },
          { id: 'prescriptions', label: 'Prescriptions' },
          { id: 'reports', label: 'Lab Reports' },
          { id: 'notes', label: 'Doctor Notes' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-amber-600 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Documents List */}
      <div className="space-y-2.5">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
              isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  doc.type === 'prescription'
                    ? 'bg-purple-50 text-purple-600'
                    : doc.type === 'report'
                    ? 'bg-cyan-50 text-cyan-600'
                    : 'bg-amber-50 text-amber-600'
                }`}
              >
                {doc.type === 'prescription' && <FileText className="w-5 h-5" />}
                {doc.type === 'report' && <FileCheck2 className="w-5 h-5" />}
                {doc.type === 'note' && <Stethoscope className="w-5 h-5" />}
              </div>

              <div className="space-y-0.5">
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 line-clamp-1">
                  {doc.title}
                </h4>
                <p className="text-[11px] text-slate-400">
                  {doc.doctor} • {doc.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  if (doc.type === 'prescription') setActiveScreen('prescription');
                  else if (doc.type === 'report') setActiveScreen('report');
                  else alert(`Viewing ${doc.title}`);
                }}
                className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 transition"
                title="View document"
              >
                <Eye className="w-4 h-4" />
              </button>

              <button
                onClick={() => alert(`Downloaded ${doc.title} (${doc.size})`)}
                className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 transition"
                title="Download document"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
