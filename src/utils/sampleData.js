// Sample data for demo/testing
export const sampleMedicines = [
  {
    id: 'med_001',
    name: 'Paracetamol',
    dosage: '500mg',
    times: ['08:00', '14:00', '20:00'],
    startDate: '2026-04-01',
    endDate: '2026-05-01',
    quantity: 90,
    notes: 'Take after meals',
    icon: '💊',
    createdAt: '2026-04-01T10:00:00Z'
  },
  {
    id: 'med_002',
    name: 'Amoxicillin',
    dosage: '250mg',
    times: ['09:00', '21:00'],
    startDate: '2026-04-10',
    endDate: '2026-04-20',
    quantity: 20,
    notes: 'Complete the full course',
    icon: '💉',
    createdAt: '2026-04-10T10:00:00Z'
  },
  {
    id: 'med_003',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    times: ['10:00'],
    startDate: '2026-03-01',
    endDate: '2026-06-01',
    quantity: 60,
    notes: 'Take with breakfast',
    icon: '🌞',
    createdAt: '2026-03-01T10:00:00Z'
  },
  {
    id: 'med_004',
    name: 'Metformin',
    dosage: '500mg',
    times: ['07:30', '13:00', '19:30'],
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    quantity: 180,
    notes: 'For blood sugar management',
    icon: '💊',
    createdAt: '2026-01-01T10:00:00Z'
  },
  {
    id: 'med_005',
    name: 'Cetirizine',
    dosage: '10mg',
    times: ['22:00'],
    startDate: '2026-04-05',
    endDate: '2026-04-15',
    quantity: 10,
    notes: 'For allergy relief, may cause drowsiness',
    icon: '🤧',
    createdAt: '2026-04-05T10:00:00Z'
  }
];

const today = new Date();
const formatDate = (d) => d.toISOString();
const addHours = (h) => {
  const d = new Date(today);
  d.setHours(h, 0, 0, 0);
  return d;
};

export const sampleHistory = [
  { id: 'hist_001', medicineId: 'med_001', medicineName: 'Paracetamol', time: formatDate(addHours(8)), scheduledTime: '08:00', status: 'taken' },
  { id: 'hist_002', medicineId: 'med_001', medicineName: 'Paracetamol', time: formatDate(addHours(14)), scheduledTime: '14:00', status: 'taken' },
  { id: 'hist_003', medicineId: 'med_002', medicineName: 'Amoxicillin', time: formatDate(addHours(9)), scheduledTime: '09:00', status: 'taken' },
  { id: 'hist_004', medicineId: 'med_003', medicineName: 'Vitamin D3', time: formatDate(addHours(10)), scheduledTime: '10:00', status: 'missed' },
  { id: 'hist_005', medicineId: 'med_004', medicineName: 'Metformin', time: formatDate(addHours(7)), scheduledTime: '07:30', status: 'taken' },
  { id: 'hist_006', medicineId: 'med_004', medicineName: 'Metformin', time: formatDate(addHours(13)), scheduledTime: '13:00', status: 'skipped' },
  { id: 'hist_007', medicineId: 'med_001', medicineName: 'Paracetamol', time: formatDate(addHours(20)), scheduledTime: '20:00', status: 'taken' },
  { id: 'hist_008', medicineId: 'med_002', medicineName: 'Amoxicillin', time: formatDate(addHours(21)), scheduledTime: '21:00', status: 'taken' },
];

export const sampleSymptoms = [
  { id: 'sym_001', text: 'Mild headache after lunch', tags: ['Headache', 'Mild'], date: formatDate(addHours(13)), severity: 'low' },
  { id: 'sym_002', text: 'Feeling drowsy after Cetirizine', tags: ['Drowsiness', 'Side-effect'], date: formatDate(addHours(23)), severity: 'medium' },
  { id: 'sym_003', text: 'Slight nausea in the morning', tags: ['Nausea', 'Morning'], date: formatDate(addHours(7)), severity: 'low' },
];

export const samplePrescriptions = [
  { id: 'presc_001', doctorName: 'Dr. Sharma', notes: 'Antibiotic course for throat infection', imageUrl: null, uploadedAt: '2026-04-10T10:00:00Z' },
  { id: 'presc_002', doctorName: 'Dr. Patel', notes: 'Routine checkup - blood sugar management', imageUrl: null, uploadedAt: '2026-03-15T10:00:00Z' },
];

export const sampleEmergencyContacts = [
  { id: 'ec_001', name: 'Dr. Sharma', phone: '+91-9876543210', relation: 'Doctor' },
  { id: 'ec_002', name: 'Mom', phone: '+91-9876543211', relation: 'Family' },
];

export const sampleProfile = {
  name: 'Jayesh',
  phone: '+91-9876543210',
  emergencyContact: '+91-9876543211',
  language: 'en',
};

export const allSampleData = {
  medicines: sampleMedicines,
  history: sampleHistory,
  symptoms: sampleSymptoms,
  prescriptions: samplePrescriptions,
  emergencyContacts: sampleEmergencyContacts,
  profile: sampleProfile,
  settings: { notifications: true, darkMode: false, language: 'en' },
};
