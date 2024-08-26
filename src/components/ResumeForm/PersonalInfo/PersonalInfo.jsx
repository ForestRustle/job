'use client';
import styles from './PersonalInfo.module.scss';
import FormButton from '../FormButton/FormButton';
import FormInput from '../FormInput/FormInput';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import FormRadio from '../FormRadio/FormRadio';
import FormDate from '../FormDate/FormDate';
import FormAvatar from '../FormAvatar/FormAvatar';
import FormText from '../FormText/FormText';

const PersonalInfo = () => {
  const dispatch = useDispatch();

  return <div></div>;
};

export default PersonalInfo;
