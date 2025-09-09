'use client';
import { createContext, useContext } from 'react';
import { useGeneralInfo } from '@/hooks/useGeneralInfo';

// Создаем контекст
const EditVacancyContext = createContext();

// Провайдер контекста
export const EditVacancyProvider = ({ children }) => {
  // Подключаем хук для GeneralInfo
  const generalInfo = useGeneralInfo();
  
  const contextValue = {
    generalInfo,
  };

  return (
    <EditVacancyContext.Provider value={contextValue}>
      {children}
    </EditVacancyContext.Provider>
  );
};

// Хук для использования контекста
export const useEditVacancy = () => {
  const context = useContext(EditVacancyContext);
  if (context === undefined) {
    throw new Error('useEditVacancy must be used within an EditVacancyProvider');
  }
  return context;
};

export default EditVacancyContext;
