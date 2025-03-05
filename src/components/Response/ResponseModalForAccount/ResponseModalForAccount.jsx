'use client';
import { useState } from 'react';
import FirstModalForAccount from '../FirstModalForAccount/FirstModalForAccount';
import SecondModalForAccount from '../SecondModalForAccount/SecondModalForAccount';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import Footer from '@/components/Footer/Footer';
import styles from '../Response.module.scss';

const ResponseModalForAccount = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [coverLetter, setCoverLetter] = useState('');
  const isMobile = useResponsiveLayout();
  const handleSubmit = (letter) => {
    setCoverLetter(letter);
    setStep(2);
  };

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <>
      {step === 1 && (
        <FirstModalForAccount onSubmit={handleSubmit} onClose={handleClose} />
      )}

      {step === 2 && <SecondModalForAccount onClose={handleClose} />}
      {isMobile && (
        <div className={styles.footer}>
          <Footer />
        </div>
      )}
    </>
  );
};

export default ResponseModalForAccount;
