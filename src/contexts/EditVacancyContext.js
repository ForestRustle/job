'use client';
import { createContext, useContext, useState } from 'react';
import { useGeneralInfo } from '@/hooks/useGeneralInfo';
import { useVacancyInfo } from '@/hooks/useVacancyInfo';
import { useAdditional } from '@/hooks/useAdditional';

// Создаем контекст
const EditVacancyContext = createContext();

// Провайдер контекста
export const EditVacancyProvider = ({ children }) => {
  // Подключаем хуки для разных блоков формы
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [openPublishSuccessModal, setOpenPublishSuccessModal] = useState(false);
  const [publish, setPublish] = useState(1);
  const generalInfo = useGeneralInfo();
  const vacancyInfo = useVacancyInfo();
  const additionalInfo = useAdditional(openWarningModal, setOpenWarningModal, setOpenPublishSuccessModal, publish, setPublish);
  
  const contextValue = {
    generalInfo,
    vacancyInfo,
    additionalInfo,
    openWarningModal,
    setOpenWarningModal,
    openPublishSuccessModal,
    setOpenPublishSuccessModal,
    publish,
    setPublish,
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
