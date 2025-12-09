import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Profile
    'settings': 'Settings',
    'editProfile': 'Edit Profile',
    'account': 'Account',
    'personalInfo': 'Personal Information',

    'changePassword': 'Change Password',
    'syncData': 'Sync & Data',
    'cloudSync': 'iCloud Sync',
    'backupNotes': 'Backup Notes',
    'clearCache': 'Clear Cache',
    'language': 'Language',
    'logOut': 'Log Out',
    'version': 'Version',
    // Home
    'goodMorning': 'Good Morning',
    'goodAfternoon': 'Good Afternoon',
    'goodEvening': 'Good Evening',
    'welcomeMessage': 'What would you like to study today?',
    'quickActions': 'Quick Actions',
    'record': 'Record',
    'summaries': 'Summaries',
    'quiz': 'Quiz',
    'chat': 'Chat',
    'search': 'Search',
    'recentSummaries': 'Recent Summaries',
    'viewAll': 'View All',

    // Library
    'recordings': 'Recordings',
    'library': 'Library',
    'searchPlaceholder': 'Search notes, dates, keywords...',
    'all': 'All',
    'lectures': 'Lectures',
    'ideas': 'Ideas',
    'seminars': 'Seminars',
    // Chat
    'aiAssistant': 'AI Assistant',
    'askAnything': 'Ask me anything about your notes',
    'chatWelcome': 'Chat with your notes',
    'chatDescription': 'Ask questions about your recordings and summaries. I will help you understand and review.',
    'suggestions': 'Try asking',
    'suggestion1': 'Summarize my last recording',
    'suggestion2': 'What are the key points from Biology?',
    'suggestion3': 'Create flashcards from History notes',
    'typeMessage': 'Type your message...',
    'cancel': 'Cancel',
  },
  es: {
    // Profile
    'settings': 'Configuración',
    'editProfile': 'Editar Perfil',
    'account': 'Cuenta',
    'personalInfo': 'Información Personal',

    'changePassword': 'Cambiar Contraseña',
    'syncData': 'Sincronización y Datos',
    'cloudSync': 'Sincronización iCloud',
    'backupNotes': 'Respaldar Notas',
    'clearCache': 'Limpiar Caché',
    'language': 'Idioma',
    'logOut': 'Cerrar Sesión',
    'version': 'Versión',
    // Home
    'goodMorning': 'Buenos Días',
    'goodAfternoon': 'Buenas Tardes',
    'goodEvening': 'Buenas Noches',
    'welcomeMessage': '¿Qué te gustaría estudiar hoy?',
    'quickActions': 'Acciones Rápidas',
    'record': 'Grabar',
    'summaries': 'Resúmenes',
    'quiz': 'Quiz',
    'chat': 'Chat',
    'search': 'Buscar',
    'recentSummaries': 'Resúmenes Recientes',
    'viewAll': 'Ver Todo',

    // Library
    'recordings': 'Grabaciones',
    'library': 'Biblioteca',
    'searchPlaceholder': 'Buscar notas, fechas, palabras clave...',
    'all': 'Todo',
    'lectures': 'Clases',
    'ideas': 'Ideas',
    'seminars': 'Seminarios',
    // Chat
    'aiAssistant': 'Asistente IA',
    'askAnything': 'Pregúntame sobre tus notas',
    'chatWelcome': 'Chatea con tus notas',
    'chatDescription': 'Haz preguntas sobre tus grabaciones y resúmenes. Te ayudaré a entender y repasar.',
    'suggestions': 'Prueba preguntar',
    'suggestion1': 'Resume mi última grabación',
    'suggestion2': '¿Cuáles son los puntos clave de Biología?',
    'suggestion3': 'Crea flashcards de las notas de Historia',
    'typeMessage': 'Escribe tu mensaje...',
    'cancel': 'Cancelar',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    AsyncStorage.getItem('language').then((lang) => {
      if (lang === 'en' || lang === 'es') {
        setLanguageState(lang);
      }
    });
  }, []);

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
