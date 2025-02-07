'use client';
import { useState } from 'react';
import styles from './ReactionChatStatus.module.scss';

const ReactionChatStatus = ({ statusReaction, agree, disagree }) => {
  return (
    <div
      className={`${styles.status} ${agree && styles.status} ${
        disagree && styles.status
      }`}
    >
      {statusReaction}
    </div>
  );
};

export default ReactionChatStatus;
