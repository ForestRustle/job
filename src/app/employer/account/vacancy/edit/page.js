'use client';
import { EditVacancyProvider } from '@/contexts/EditVacancyContext';
import EditVacancyContent from '@/components/EditVacancy/EditVacancyContent';

const EditVacancyPage = () => {
  return (
    <EditVacancyProvider>
      <EditVacancyContent />
    </EditVacancyProvider>
  );
};

export default EditVacancyPage;
