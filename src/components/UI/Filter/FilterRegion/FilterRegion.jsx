import FormCheckbox from '../../Form/FormCheckbox/FormCheckbox';
import styles from './FilterRegion.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import {
  updateUserText,
  getCityandRegionData,
} from '@/store/cityAndRegionSlice';
import { useEffect, useState } from 'react';

const FilterRegion = ({ onSelect, currentRegion }) => {
  const [selected, setSeleted] = useState(
    currentRegion === 'Любой город' ? 'Любой город' : ''
  );
  const cities = [
    'Москва',
    'Ростов',
    'Калуга',
    'Иркутск',
    'Алушта',
    'Феодосия',
    'Ялта',
    'Севастополь',
    'Симферополь',
    'Абакан',
    'Адлер',
    'Анапа',
    'Ангарск',
    'Архангельск',
    'Астрахань',
    'Барнаул',
    'Белгород',
  ];
  const filteredRegions = cities.filter((region) =>
    region.toLowerCase().includes(currentRegion.toLowerCase())
  );
  const dispatch = useDispatch();
  const citiesAndRegions = useSelector((state) => {
    return state.citiesAndRegions.data;
  });
  useEffect(() => {
    dispatch(updateUserText(currentRegion));
    dispatch(getCityandRegionData(currentRegion));
    // dispatch(getCityandRegionData());
    console.log(citiesAndRegions);
  }),
    [currentRegion];
  return (
    <div className={styles.region}>
      <div
        className={`${styles.region__checkbox} ${
          currentRegion.length > 3 &&
          currentRegion !== 'Любой город' &&
          citiesAndRegions.length > 0 &&
          styles.cities
        }`}
      >
        <FormCheckbox
          array={['Любой город']}
          nameCheckbox="city"
          id="city"
          onChange={(e) => {
            e.preventDefault();
            e.target.checked ? onSelect('Любой город') : onSelect('');
            setSeleted(e.target.checked ? 'Любой город' : '');
          }}
          selectedValues={selected}
        />
      </div>
      {currentRegion.length > 3 &&
        currentRegion !== 'Любой город' &&
        citiesAndRegions.length > 0 && (
          <div className={styles.wrap}>
            <div className={styles.region__wrap}>
              {citiesAndRegions.map((item, index) => (
                <div
                  key={index}
                  className={`${styles.option} ${
                    currentRegion === item && styles.option_active
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelect(item);
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
    </div>
  );
};

export default FilterRegion;
