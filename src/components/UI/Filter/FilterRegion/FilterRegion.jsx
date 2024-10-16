import FormCheckbox from '../../Form/FormCheckbox/FormCheckbox';
import styles from './FilterRegion.module.scss';
import { useState } from 'react';

const FilterRegion = ({ onClick, value }) => {
  const cities = ['Москва', 'Ростов', 'Калуга', 'Иркутск'];
  return (
    <div className={styles.region}>
      <div className={styles.region__checkbox}>
        <FormCheckbox
          array={['Любой город']}
          nameCheckbox="city"
          id="city"
          // onChange={handleDisabled}
          // selectedValues={formData.noExperience}
        />
      </div>
      <div className={styles.region__wrap}>
        {cities.map((item, index) => (
          <div key={index} className={styles.option} onClick={onClick}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterRegion;
