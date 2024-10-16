'use client';
import styles from './FilterSchedule.module.scss';
import { useState } from 'react';
import FormCheckbox from '../../Form/FormCheckbox/FormCheckbox';

const FilterSchedule = ({ onClick }) => {
  return (
    <div className={styles.schedule}>
      <FormCheckbox
        id="schedule"
        array={[
          'Полный день',
          'Гибкий график',
          'Удалённая работа',
          'Сменный график',
          'Вахта',
        ]}
        nameCheckbox="schedule"
        // selectedValues={formData.schedule}
        // onChange={(value) => handleCheckboxChange('schedule', value)}
      />
    </div>
  );
};

export default FilterSchedule;
