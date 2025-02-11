'use client';
import { useState } from 'react';
import styles from './ReactionChatStatus.module.scss';

const ReactionChatStatus = ({ statusReaction, agree, disagree, left }) => {
  return (
    <div
      className={`${styles.status} ${agree && styles.status} ${
        disagree && styles.status
      } ${left && styles.left}`}
    >
      {statusReaction}
    </div>
  );
};

export default ReactionChatStatus;
