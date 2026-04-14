import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { localDB } from '../firebase';

const LanguageContext = createContext();

const translations = {
  en: {
    appName: 'MEDICLOCK',
    loading: 'Loading MEDICLOCK...',
    notifications: 'Notifications',
    themeDark: 'Switch to dark mode',
    themeLight: 'Switch to light mode',
    languageSwitch: 'Switch language',
    languageEnglish: 'English',
    languageHindi: 'हिन्दी',
    login: {
      tagline: 'Never Miss a Dose Again.',
      fullName: 'Full Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'you@email.com',
      password: 'Password',
      passwordPlaceholder: '••••••••',
      signIn: 'Sign In',
      signUp: 'Sign Up',
      createAccount: 'Create Account',
      continueGuest: 'Continue as Guest',
      alreadyHaveAccount: 'Already have an account?',
      noAccount: "Don't have an account?",
      error: 'Please fill in all fields',
      authFailed: 'Authentication failed',
    },
    home: {
      greetingMorning: 'Good Morning',
      greetingAfternoon: 'Good Afternoon',
      greetingEvening: 'Good Evening',
      yourMedicines: 'Your Medicines',
      takenToday: 'Taken Today',
      adherence: 'Adherence',
      schedule: "Today\'s Schedule", 
      medicines: 'medicines',
      empty: 'No medicines added yet. Tap the + button to add your first medicine.',
      notificationsPrompt: 'Enable notifications to never miss a dose',
      enable: 'Enable',
      addMedicine: 'Add Medicine',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Customize your experience',
      appearance: 'Appearance',
      darkMode: 'Dark Mode',
      darkActive: 'Dark theme active',
      lightActive: 'Light theme active',
      notifications: 'Notifications',
      pushNotifications: 'Push Notifications',
      receiveDose: 'Receive dose reminders',
      language: 'Language',
      data: 'Data',
      clearAll: 'Clear All Data',
      clearDescription: 'Delete all stored data',
      resetSample: 'Reset Sample Data',
      resetDescription: 'Load demo data for testing',
      about: 'About',
      footerLine: 'Never Miss a Dose Again.',
      clearConfirm: 'Are you sure you want to clear all data? This cannot be undone.',
    },
    nav: {
      home: 'Home',
      medicines: 'Medicines',
      history: 'History',
      sos: 'SOS',
      profile: 'Profile',
      pharmacy: 'Pharmacy',
      symptoms: 'Symptoms',
      prescriptions: 'Rx',
    },
    side: {
      profile: 'Profile',
      pharmacy: 'Pharmacy',
      history: 'History',
      symptoms: 'Symptoms',
      prescriptions: 'Prescriptions',
    },
  },
  hi: {
    appName: 'मेडिक्लॉक',
    loading: 'मेडिक्लॉक लोड हो रहा है...',
    notifications: 'सूचनाएँ',
    themeDark: 'डार्क मोड में बदलें',
    themeLight: 'लाइट मोड में बदलें',
    languageSwitch: 'भाषा बदलें',
    languageEnglish: 'English',
    languageHindi: 'हिन्दी',
    login: {
      tagline: 'अब कोई डोज़ न छूटे।',
      fullName: 'पूरा नाम',
      namePlaceholder: 'आपका नाम',
      email: 'ईमेल',
      emailPlaceholder: 'you@email.com',
      password: 'पासवर्ड',
      passwordPlaceholder: '••••••••',
      signIn: 'साइन इन',
      signUp: 'साइन अप',
      createAccount: 'खाता बनाएं',
      continueGuest: 'गेस्ट के रूप में जारी रखें',
      alreadyHaveAccount: 'क्या आपके पास पहले से खाता है?',
      noAccount: 'क्या आपके पास खाता नहीं है?',
      error: 'कृपया सभी फ़ील्ड भरें',
      authFailed: 'लॉगिन विफल रहा',
    },
    home: {
      greetingMorning: 'सुप्रभात',
      greetingAfternoon: 'शुभ दोपहर',
      greetingEvening: 'शुभ संध्या',
      yourMedicines: 'आपकी दवाएँ',
      takenToday: 'आज ली गई',
      adherence: 'अनुपालन',
      schedule: 'आज की समय-सारणी',
      medicines: 'दवाएँ',
      empty: 'अभी कोई दवा नहीं जोड़ी गई है। पहली दवा जोड़ने के लिए + बटन दबाएँ।',
      notificationsPrompt: 'डोज़ मिस न करने के लिए सूचनाएँ चालू करें',
      enable: 'चालू करें',
      addMedicine: 'दवा जोड़ें',
    },
    settings: {
      title: 'सेटिंग्स',
      subtitle: 'अपने अनुभव को अनुकूलित करें',
      appearance: 'दिखावट',
      darkMode: 'डार्क मोड',
      darkActive: 'डार्क थीम चालू है',
      lightActive: 'लाइट थीम चालू है',
      notifications: 'सूचनाएँ',
      pushNotifications: 'पुश सूचनाएँ',
      receiveDose: 'डोज़ रिमाइंडर प्राप्त करें',
      language: 'भाषा',
      data: 'डेटा',
      clearAll: 'सभी डेटा हटाएँ',
      clearDescription: 'सभी सहेजा गया डेटा मिटाएँ',
      resetSample: 'नमूना डेटा रीसेट करें',
      resetDescription: 'परीक्षण के लिए डेमो डेटा लोड करें',
      about: 'परिचय',
      footerLine: 'अब कोई डोज़ न छूटे।',
      clearConfirm: 'क्या आप वाकई सभी डेटा हटाना चाहते हैं? इसे वापस नहीं किया जा सकता।',
    },
    nav: {
      home: 'होम',
      medicines: 'दवाएँ',
      history: 'इतिहास',
      sos: 'SOS',
      profile: 'प्रोफ़ाइल',
      pharmacy: 'फ़ार्मेसी',
      symptoms: 'लक्षण',
      prescriptions: 'पर्चे',
    },
    side: {
      profile: 'प्रोफ़ाइल',
      pharmacy: 'फ़ार्मेसी',
      history: 'इतिहास',
      symptoms: 'लक्षण',
      prescriptions: 'पर्चे',
    },
  },
};

const getLanguageFromStorage = () => {
  const savedLanguage = localStorage.getItem('mediclock_language');
  if (savedLanguage === 'en' || savedLanguage === 'hi') {
    return savedLanguage;
  }

  const settings = localDB.getSettings();
  return settings.language === 'hi' ? 'hi' : 'en';
};

const getTranslation = (dictionary, key) => {
  return key.split('.').reduce((value, segment) => value?.[segment], dictionary) ?? key;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(getLanguageFromStorage);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem('mediclock_language', language);
    localDB.updateSettings({ language });
  }, [language]);

  const setLanguage = nextLanguage => {
    setLanguageState(nextLanguage === 'hi' ? 'hi' : 'en');
  };

  const toggleLanguage = () => {
    setLanguageState(prev => (prev === 'en' ? 'hi' : 'en'));
  };

  const t = useMemo(() => {
    const dictionary = translations[language] || translations.en;
    return key => getTranslation(dictionary, key);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};