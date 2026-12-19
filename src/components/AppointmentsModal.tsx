import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../utils/translations';
import {
  ChevronLeft,
  Calendar,
  Clock,
  MapPin,
  Plus,
  Stethoscope,
  CheckCircle,
} from 'lucide-react';

export const AppointmentsModal: React.FC = () => {
  const { appointments, addAppointment, language, isAssistiveMode, setActiveScreen, speakText } = useApp();
  const t = translations[language];

  const [showAdd, setShowAdd] = useState(false);
  const [docName, setDocName] = useState('Dr. R. Ramanathan, MD');
  const [specialty, setSpecialty] = useState('General Medicine & Cardiology');
  const [hospital, setHospital] = useState('Apollo City Clinic, Anna Nagar');
  const [aptDate, setAptDate] = useState('2026-11-02');
  const [aptTime, setAptTime] = useState('10:30 AM');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addAppointment({
      doctorName: docName,
      specialty,
      hospital,
      date: aptDate,
      time: aptTime,
    });
    setShowAdd(false);
    if (isAssistiveMode) speakText('Appointment scheduled successfully');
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
          <h1 className="text-xl font-black tracking-tight">{t.doctorAppointment}</h1>
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 transition flex items-center gap-1 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Book New</span>
        </button>
      </div>

      {/* Appointments List */}
      <div className="space-y-3">
        {appointments.map((apt) => (
          <div
            key={apt.id}
            className={`p-4 rounded-3xl border transition-all ${
              isAssistiveMode ? 'bg-neutral-900 border-yellow-400' : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-800">{apt.doctorName}</h3>
                  <p className="text-[11px] text-teal-700 font-semibold">{apt.specialty}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                Confirmed
              </span>
            </div>

            <div className="space-y-1 text-xs text-slate-600 pt-2 border-t border-slate-50">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Date: {apt.date} • {apt.time}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{apt.hospital}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Book New Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreate}
            className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-3 text-xs shadow-2xl"
          >
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-bold text-sm text-slate-800">Book Doctor Appointment</h3>
              <button type="button" onClick={() => setShowAdd(false)} className="text-slate-400 font-bold">
                ✕
              </button>
            </div>

            <div>
              <label className="font-bold text-slate-700">Doctor Name</label>
              <input
                type="text"
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">Specialty</label>
              <input
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">Clinic / Hospital</label>
              <input
                type="text"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700">Date</label>
                <input
                  type="date"
                  value={aptDate}
                  onChange={(e) => setAptDate(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700">Time</label>
                <input
                  type="text"
                  value={aptTime}
                  onChange={(e) => setAptTime(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
