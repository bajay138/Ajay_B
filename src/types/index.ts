export type Language = 'en' | 'ta' | 'hi';

export interface UserProfile {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email?: string;
  bloodGroup: string;
  heightCm: number;
  weightKg: number;
  emergencyContactName: string;
  emergencyContactPhone: string;
  avatarUrl?: string;
}

export interface VitalCheckup {
  id: string;
  monthKey: string; // e.g. "October 2026"
  dateFormatted: string; // e.g. "03 Oct 2026"
  bloodPressure: string; // "120 / 80 mmHg"
  heartRate: number; // 72 bpm
  temperature: number; // 36.7 °C
  weightKg: number; // 62 kg
  spo2?: number; // 98 %
  bloodSugar?: number; // 94 mg/dL
  hemoglobin?: number; // 14.2 g/dL
  labReportName?: string;
  prescriptionName?: string;
  doctorNotes?: string;
  doctorName?: string;
}

export interface MedicineReminder {
  id: string;
  name: string;
  dosage: string;
  instructions: string; // e.g., "1 tablet • After Food"
  time: string; // "08:00 AM"
  status: 'pending' | 'taken' | 'missed';
  frequency: string; // "Daily", "Twice Daily", "Weekly"
  durationDays?: number;
  startDate?: string;
}

export interface NotificationItem {
  id: string;
  type: 'medicine' | 'checkup' | 'report' | 'appointment' | 'water' | 'vitals' | 'ai';
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
  actionUrl?: string;
}

export interface NotificationSettings {
  masterEnabled: boolean;
  medicineReminders: boolean;
  monthlyCheckup: boolean;
  appointments: boolean;
  reportFollowUp: boolean;
  waterReminder: boolean;
  healthTracking: boolean;
  aiFollowUp: boolean;
  prescriptionRenewal: boolean;
  preferredTime: string; // "08:00 AM"
}

export interface ExtractedMedicine {
  name: string;
  dosage: string;
  timing: string;
  frequency: string;
  duration: string;
  purpose: string;
  precautions: string;
  confidence: 'CLEAR' | 'NEEDS_VERIFICATION' | 'CANNOT_READ';
  confidenceNote: string;
}

export interface PrescriptionAnalysisResult {
  doctorName: string;
  clinic: string;
  date: string;
  diagnosis: string;
  medicines: ExtractedMedicine[];
  unclearLines: string[];
  safetyNotes: string[];
  disclaimer: string;
}

export interface LabTestMetric {
  name: string;
  value: string;
  reference: string;
  status: 'NORMAL' | 'HIGH' | 'LOW' | 'BORDERLINE';
  explanation: string;
}

export interface ReportAnalysisResult {
  reportTitle: string;
  labName: string;
  date: string;
  summary: string;
  tests: LabTestMetric[];
  doctorDiscussionPoints: string[];
  answerToQuestion?: string | null;
  disclaimer: string;
}

export interface ComparisonKeyChange {
  metric: string;
  delta: string;
  status: 'Better' | 'Improved' | 'Attention' | 'Neutral' | 'Optimal' | 'Stable';
  direction: 'up' | 'down' | 'neutral';
  note: string;
}

export interface MonthlyComparisonResult {
  summary: string;
  keyChanges: ComparisonKeyChange[];
  doctorDiscussionPoints: string[];
  disclaimer: string;
}

export interface SymptomGuideResult {
  urgencyLevel: 'MILD_HOMECARE' | 'MODERATE_SEE_DOCTOR' | 'EMERGENCY_IMMEDIATE_CARE';
  possibleCauses: string[];
  homeCare: string[];
  warningSigns: string[];
  disclaimer: string;
}

export interface DoctorAppointment {
  id: string;
  doctorName: string;
  specialty: string;
  hospital: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}
