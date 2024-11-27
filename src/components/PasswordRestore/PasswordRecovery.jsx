// import { useState } from "react";
// import ModalStep1 from "./ModalStep1/ModalStep1";
// import ModalStep2 from "./ModalStep2/ModalStep2";
// import ModalStep3 from "./ModalStep3/ModalStep3";
// import ModalStep4 from "./ModalStep4/ModalStep4";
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
//     console.log("Новый пароль сохранен для email:", email);

//     setStep(4);
//   };

//   const handleLogin = () => {
//     console.log("Переход к входу");
//     onClose();
//   };

//   const handleSkip = () => {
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

//       {step === 4 && (
//         <ModalStep4 isOpen={true} onLogin={handleLogin} onSkip={handleSkip} />
//       )}
//     </>
//   );
// };

// export default PasswordRecovery;
import {
  postRestorePasswordComplete,
  postRestorePasswordConfirm,
  postRestorePasswordInitiate,
  postRestorePasswordResendCode,
  resetRestorePasswordState,
  updateRestorePasswordData,
} from "@/store/API/restorePasswordSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ModalStep1 from "./ModalStep1/ModalStep1";
import ModalStep2 from "./ModalStep2/ModalStep2";
import ModalStep3 from "./ModalStep3/ModalStep3";
import ModalStep4 from "./ModalStep4/ModalStep4";

const PasswordRecovery = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { restorePasswordData, responseErrors, isLoading, status } =
    useSelector((state) => state.restorePassword);

  const [step, setStep] = useState(1);

  // Обработчик первого шага - отправка email
  const handleEmailSubmit = (enteredEmail) => {
    dispatch(postRestorePasswordInitiate(enteredEmail));
    dispatch(
      updateRestorePasswordData({
        nameKey: "email",
        data: enteredEmail,
      })
    );
  };

  // Обработчик второго шага - подтверждение кода
  const handleCodeVerification = (otp) => {
    if (restorePasswordData.email && otp) {
      dispatch(
        postRestorePasswordConfirm({
          email: restorePasswordData.email,
          otp,
        })
      );
    } else {
      console.error("Email or OTP is missing");
    }
  };

  // Обработчик третьего шага - сохранение нового пароля
  const handlePasswordSave = (newPassword) => {
    dispatch(
      postRestorePasswordComplete({
        email: restorePasswordData.email,
        otp: restorePasswordData.otp,
        new_password: newPassword,
      })
    );
  };

  // Обработчик пересылки кода
  const handleResendCode = () => {
    dispatch(postRestorePasswordResendCode(restorePasswordData.email));
  };
  const handleCodeChange = (otp) => {
    if (otp.length === 4) {
      dispatch(
        postRestorePasswordConfirm({
          email: restorePasswordData.email,
          otp,
        })
      );
    }

    // Если длина кода 4 символа, сразу отправляем подтверждение
    if (otp.length === 4) {
      dispatch(
        postRestorePasswordConfirm({
          email: restorePasswordData.email,
          otp,
        })
      );
    }
  };
  // Обработка изменений статуса
  useEffect(() => {
    switch (status) {
      case "initiated":
        setStep(2);
        break;
      case "confirmed":
        setStep(3);
        break;
      case "completed":
        setStep(4);
        break;
      case "error":
        // Можно добавить обработку ошибок, например, показ уведомления
        break;
    }
  }, [status]);

  // Очистка при закрытии
  const handleClose = () => {
    dispatch(resetRestorePasswordState());
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {step === 1 && (
        <ModalStep1
          isOpen={true}
          onClose={handleClose}
          onNext={handleEmailSubmit}
          isLoading={isLoading}
          errors={responseErrors}
        />
      )}

      {step === 2 && (
        <ModalStep2
          isOpen={true}
          onClose={handleClose}
          onNext={handleCodeVerification}
          onBack={() => setStep(1)}
          onCodeChange={handleCodeChange}
          onResend={handleResendCode}
          email={restorePasswordData.email}
          isLoading={isLoading}
          errors={responseErrors}
        />
      )}

      {step === 3 && (
        <ModalStep3
          isOpen={true}
          onClose={handleClose}
          onSave={handlePasswordSave}
          onBack={() => setStep(2)}
          isLoading={isLoading}
          errors={responseErrors}
        />
      )}

      {step === 4 && (
        <ModalStep4 isOpen={true} onLogin={handleClose} onSkip={handleClose} />
      )}
    </>
  );
};

export default PasswordRecovery;
