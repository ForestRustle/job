// import { useState } from "react";
// import ModalStep1 from "./ModalStep1/ModalStep1";
// import ModalStep2 from "./ModalStep2/ModalStep2";
// import ModalStep3 from "./ModalStep3/ModalStep3";

// const PasswordRecovery = ({ isOpen, onClose }) => {
//   const [step, setStep] = useState(1);
//   const [email, setEmail] = useState("");

//   const handleEmailSubmit = (enteredEmail) => {
//     setEmail(enteredEmail);
//     setStep(2);
//   };

//   const handleCodeVerification = () => {
//     setStep(3);
//   };

//   const handlePasswordSave = (newPassword) => {
//     // Здесь будет логика сохранения нового пароля
//     console.log("Новый пароль сохранен для email:", email);
//     // Закрываем модальное окно
//     onClose();
//   };

//   if (!isOpen) return null;

//   return (
//     <>
//       {step === 1 && (
//         <ModalStep1
//           isOpen={true}
//           onClose={onClose}
//           onNext={handleEmailSubmit}
//         />
//       )}

//       {step === 2 && (
//         <ModalStep2
//           isOpen={true}
//           onClose={onClose}
//           onNext={handleCodeVerification}
//           onBack={() => setStep(1)}
//           email={email}
//         />
//       )}

//       {step === 3 && (
//         <ModalStep3
//           isOpen={true}
//           onClose={onClose}
//           onSave={handlePasswordSave}
//           onBack={() => setStep(2)}
//         />
//       )}
//     </>
//   );
// };

// export default PasswordRecovery;
import { useState } from "react";
import ModalStep1 from "./ModalStep1/ModalStep1";
import ModalStep2 from "./ModalStep2/ModalStep2";
import ModalStep3 from "./ModalStep3/ModalStep3";
import ModalStep4 from "./ModalStep4/ModalStep4";

const PasswordRecovery = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");

  const handleEmailSubmit = (enteredEmail) => {
    setEmail(enteredEmail);
    setStep(2);
  };

  const handleCodeVerification = () => {
    setStep(3);
  };

  const handlePasswordSave = (newPassword) => {
    console.log("Новый пароль сохранен для email:", email);

    setStep(4);
  };

  const handleLogin = () => {
    console.log("Переход к входу");
    onClose();
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {step === 1 && (
        <ModalStep1
          isOpen={true}
          onClose={onClose}
          onNext={handleEmailSubmit}
        />
      )}

      {step === 2 && (
        <ModalStep2
          isOpen={true}
          onClose={onClose}
          onNext={handleCodeVerification}
          onBack={() => setStep(1)}
          email={email}
        />
      )}

      {step === 3 && (
        <ModalStep3
          isOpen={true}
          onClose={onClose}
          onSave={handlePasswordSave}
          onBack={() => setStep(2)}
        />
      )}

      {step === 4 && (
        <ModalStep4 isOpen={true} onLogin={handleLogin} onSkip={handleSkip} />
      )}
    </>
  );
};

export default PasswordRecovery;
