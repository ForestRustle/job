import { useState } from "react";
import FirstEmployerModal from "../FirstEmployerModal/FirstEmployerModal";
import SecondEmployerModal from "../SecondEmployerModal/SecondEmployerModal";
import ThirdEmployerModal from "../ThirdEmployerModal/ThirdEmployerModal";

const ResponseModalForEmployer = () => {
  const [step, setStep] = useState(1); // Состояние для текущего шага
  const [selectedVacancy, setSelectedVacancy] = useState(null); // Выбранная вакансия
  const [message, setMessage] = useState(""); // Сообщение для приглашения

  // Обработчик клика на "Подробнее"
  const handleDetailsClick = (vacancyId) => {
    console.log("Подробнее о вакансии с ID:", vacancyId);
    // Здесь можно добавить логику для перехода на страницу с деталями вакансии
  };

  // Обработчик клика на кнопку "Пригласить"
  const handleInviteClick = () => {
    console.log("Приглашение отправлено с сообщением:", message);
    setStep(3); // Переход к третьему модальному окну
  };

  return (
    <>
      {step === 1 && (
        <FirstEmployerModal
          onClose={() => setStep(1)} // Закрытие окна
          onNext={() => setStep(2)} // Переход к следующему окну
          selectedVacancy={selectedVacancy} // Передача состояния выбранной вакансии
          setSelectedVacancy={setSelectedVacancy} // Функция для изменения выбранной вакансии
          onDetailsClick={handleDetailsClick} // Передача обработчика для подробностей
        />
      )}

      {step === 2 && (
        <SecondEmployerModal
          onClose={() => setStep(1)} // Закрытие окна
          onPrev={() => setStep(1)} // Переход к предыдущему окну
          onNext={handleInviteClick} // Отправка приглашения
          message={message} // Передача состояния сообщения
          setMessage={setMessage} // Функция для изменения сообщения
        />
      )}

      {step === 3 && (
        <ThirdEmployerModal
          onClose={() => setStep(1)} // Закрытие окна
        />
      )}
    </>
  );
};

export default ResponseModalForEmployer;
