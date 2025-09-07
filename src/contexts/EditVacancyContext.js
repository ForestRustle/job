'use client';
import { createContext, useContext } from 'react';

// Создаем контекст
const EditVacancyContext = createContext();

// Провайдер контекста
export const EditVacancyProvider = ({ children }) => {
  // Здесь можно добавить состояние и методы для управления
  const contextValue = {
    // Пока пустой объект, можно расширить по необходимости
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
