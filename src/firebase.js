// Firebase configuration - localStorage fallback only (no Firebase SDK installed)
// To enable Firebase, install firebase package and add your credentials below.

// Check if Firebase is configured (currently always false - localStorage only)
export const isFirebaseConfigured = () => false;

// Stub functions - no-op until Firebase SDK is installed
export const initializeFirebase = async () => null;
export const getFirebaseAuth = () => null;
export const getFirebaseDb = () => null;
export const getFirebaseStorage = () => null;

// ============================================
// localStorage Fallback Storage
// ============================================

const STORAGE_KEY = 'mediclock_data';

const getStorageData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

const setStorageData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

// ---- Medicines ----
export const localDB = {
  getMedicines: () => {
    const data = getStorageData();
    return data.medicines || [];
  },

  addMedicine: (medicine) => {
    const data = getStorageData();
    if (!data.medicines) data.medicines = [];
    const newMed = { ...medicine, id: generateId(), createdAt: new Date().toISOString() };
    data.medicines.push(newMed);
    setStorageData(data);
    return newMed;
  },

  updateMedicine: (id, updates) => {
    const data = getStorageData();
    const idx = (data.medicines || []).findIndex(m => m.id === id);
    if (idx !== -1) {
      data.medicines[idx] = { ...data.medicines[idx], ...updates };
      setStorageData(data);
      return data.medicines[idx];
    }
    return null;
  },

  deleteMedicine: (id) => {
    const data = getStorageData();
    data.medicines = (data.medicines || []).filter(m => m.id !== id);
    setStorageData(data);
  },

  // ---- History ----
  getHistory: () => {
    const data = getStorageData();
    return (data.history || []).sort((a, b) => new Date(b.time) - new Date(a.time));
  },

  addHistory: (entry) => {
    const data = getStorageData();
    if (!data.history) data.history = [];
    const newEntry = { ...entry, id: generateId() };
    data.history.push(newEntry);
    setStorageData(data);
    return newEntry;
  },

  // ---- Symptoms ----
  getSymptoms: () => {
    const data = getStorageData();
    return (data.symptoms || []).sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  addSymptom: (symptom) => {
    const data = getStorageData();
    if (!data.symptoms) data.symptoms = [];
    const newSym = { ...symptom, id: generateId(), date: new Date().toISOString() };
    data.symptoms.push(newSym);
    setStorageData(data);
    return newSym;
  },

  deleteSymptom: (id) => {
    const data = getStorageData();
    data.symptoms = (data.symptoms || []).filter(s => s.id !== id);
    setStorageData(data);
  },

  // ---- Prescriptions ----
  getPrescriptions: () => {
    const data = getStorageData();
    return data.prescriptions || [];
  },

  addPrescription: (prescription) => {
    const data = getStorageData();
    if (!data.prescriptions) data.prescriptions = [];
    const newPresc = { ...prescription, id: generateId(), uploadedAt: new Date().toISOString() };
    data.prescriptions.push(newPresc);
    setStorageData(data);
    return newPresc;
  },

  deletePrescription: (id) => {
    const data = getStorageData();
    data.prescriptions = (data.prescriptions || []).filter(p => p.id !== id);
    setStorageData(data);
  },

  // ---- User Profile ----
  getProfile: () => {
    const data = getStorageData();
    return data.profile || { name: 'User', phone: '', emergencyContact: '', language: 'en' };
  },

  updateProfile: (updates) => {
    const data = getStorageData();
    data.profile = { ...(data.profile || {}), ...updates };
    setStorageData(data);
    return data.profile;
  },

  // ---- Settings ----
  getSettings: () => {
    const data = getStorageData();
    return data.settings || { notifications: true, darkMode: false, language: 'en' };
  },

  updateSettings: (updates) => {
    const data = getStorageData();
    data.settings = { ...(data.settings || {}), ...updates };
    setStorageData(data);
    return data.settings;
  },

  // ---- Emergency Contacts ----
  getEmergencyContacts: () => {
    const data = getStorageData();
    return data.emergencyContacts || [];
  },

  addEmergencyContact: (contact) => {
    const data = getStorageData();
    if (!data.emergencyContacts) data.emergencyContacts = [];
    const newContact = { ...contact, id: generateId() };
    data.emergencyContacts.push(newContact);
    setStorageData(data);
    return newContact;
  },

  deleteEmergencyContact: (id) => {
    const data = getStorageData();
    data.emergencyContacts = (data.emergencyContacts || []).filter(c => c.id !== id);
    setStorageData(data);
  },

  // ---- Clear All ----
  clearAll: () => {
    localStorage.removeItem(STORAGE_KEY);
  },

  // ---- Seed Sample Data ----
  seedSampleData: (sampleData) => {
    const data = getStorageData();
    if (!data.medicines || data.medicines.length === 0) {
      setStorageData({ ...data, ...sampleData });
      return true;
    }
    return false;
  }
};
