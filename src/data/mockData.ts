import {
  UserProfile,
  VitalCheckup,
  MedicineReminder,
  NotificationItem,
  NotificationSettings,
  DoctorAppointment,
} from '../types';

export const initialProfile: UserProfile = {
  name: 'Arun',
  age: 22,
  gender: 'Male',
  phone: '+91 98765 43210',
  email: 'arun.health@smartcare.app',
  bloodGroup: 'O+',
  heightCm: 175,
  weightKg: 62,
  emergencyContactName: 'Ramesh (Father)',
  emergencyContactPhone: '+91 98765 43211',
  avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
};

export const initialCheckups: VitalCheckup[] = [];

export const initialMedicines: MedicineReminder[] = [];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'medicine',
    title: 'Medicine Reminder',
    message: 'Your Paracetamol 500 mg is due now. Take 1 tablet after food.',
    timeAgo: 'Today 08:00 AM',
    read: false,
    actionUrl: 'reminders',
  },
  {
    id: 'notif-2',
    type: 'checkup',
    title: 'Monthly Checkup',
    message: 'Your monthly health checkup is due this week.',
    timeAgo: 'Today 10:00 AM',
    read: false,
    actionUrl: 'history',
  },
  {
    id: 'notif-3',
    type: 'report',
    title: 'Report Follow-up',
    message: 'Your lab report has been uploaded. Please review it.',
    timeAgo: 'Yesterday 06:30 PM',
    read: true,
    actionUrl: 'report-analysis',
  },
  {
    id: 'notif-4',
    type: 'appointment',
    title: 'Doctor Appointment',
    message: 'Your appointment is tomorrow at 10:30 AM with Dr. R. Ramanathan.',
    timeAgo: '2 Nov 2026, 10:30 AM',
    read: false,
    actionUrl: 'appointments',
  },
  {
    id: 'notif-5',
    type: 'water',
    title: 'Water Reminder',
    message: 'Time to drink water! Stay hydrated. Target: 2.5L daily.',
    timeAgo: 'Today 12:00 PM',
    read: true,
    actionUrl: 'water',
  },
  {
    id: 'notif-6',
    type: 'vitals',
    title: 'Health Tracking',
    message: 'Please enter your daily health data (BP, Heart rate).',
    timeAgo: 'Today 08:00 PM',
    read: false,
    actionUrl: 'dashboard',
  },
  {
    id: 'notif-7',
    type: 'ai',
    title: 'AI Follow-up Insight',
    message: 'AI analyzed your latest vitals: BP has improved by 10 mmHg! Keep up the good work.',
    timeAgo: '2 days ago',
    read: true,
    actionUrl: 'compare',
  },
];

export const initialSettings: NotificationSettings = {
  masterEnabled: true,
  medicineReminders: true,
  monthlyCheckup: true,
  appointments: true,
  reportFollowUp: true,
  waterReminder: true,
  healthTracking: true,
  aiFollowUp: true,
  prescriptionRenewal: true,
  preferredTime: '08:00 AM',
};

export const initialAppointments: DoctorAppointment[] = [
  {
    id: 'apt-1',
    doctorName: 'Dr. R. Ramanathan, MD',
    specialty: 'Internal Medicine & Cardiology',
    hospital: 'Apollo City Clinic & Diagnostics, Anna Nagar',
    date: '04 Oct 2026',
    time: '10:30 AM',
    status: 'upcoming',
  },
  {
    id: 'apt-2',
    doctorName: 'Dr. Priya Sundaram, MBBS',
    specialty: 'General Physician & Preventive Health',
    hospital: 'Fortis Malar Hospital, Adyar',
    date: '15 Nov 2026',
    time: '04:00 PM',
    status: 'upcoming',
  },
];
