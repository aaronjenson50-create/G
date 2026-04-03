import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    profileSummary: '',
    education: [],
    experience: [],
    skills: [],
    photo: null,
    watermark: false,
    fontSize: 12,
    colorAccent: '#6366f1', // Indigo
  });

  const [selectedTemplate, setSelectedTemplate] = useState('minimal');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [generatedEntries, setGeneratedEntries] = useState([]);

  // Load from local storage if exists
  useEffect(() => {
    const saved = localStorage.getItem('pdf-creator-v1');
    if (saved) {
      const data = JSON.parse(saved);
      if (data.generatedEntries) {
        setGeneratedEntries(data.generatedEntries);
      }
    }
  }, []);

  const saveToHistory = (entry) => {
    const newEntries = [entry, ...generatedEntries];
    setGeneratedEntries(newEntries);
    localStorage.setItem('pdf-creator-v1', JSON.stringify({ generatedEntries: newEntries }));
  };

  const updateUserData = (newData) => {
    setUserData(prev => ({ ...prev, ...newData }));
  };

  const resetData = () => {
    setUserData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      profileSummary: '',
      education: [],
      experience: [],
      skills: [],
      photo: null,
      watermark: false,
      fontSize: 12,
      colorAccent: '#6366f1',
    });
  };

  return (
    <AppContext.Provider value={{
      userData, updateUserData,
      selectedTemplate, setSelectedTemplate,
      isDarkMode, setIsDarkMode,
      generatedEntries, saveToHistory,
      resetData
    }}>
      {children}
    </AppContext.Provider>
  );
};
