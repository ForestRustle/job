

// Функция для рассчёта возраста по дате рождения
export const getAge = (birthDate) =>
  Math.floor((new Date() - new Date(birthDate).getTime()) / 3.15576e10);

// Функции для рассчёта опыта по данным с бэка
export const getExpPeriod = (start, end) => Math.floor(end - start);

// Функция для склонения слова "год" в отображении опыта работы
export const getYearString = (x) => {
  const count = x;
  let result = "";

  if (count >= 10 && count <= 20) {
    result = "лет";
    return result;
  } else {
    const count = x % 10;
    result = "";
    if (count === 1) result = "год";
    else {
      if (count > 1 && count <= 4) result = "года";
      else result = "лет";
    }
    return result;
  }
};

// Функция для склонения слова "месяц" в отображении опыта работы
export const getMonthString = (x) => {
  const count = x % 10;
  let result = "";
  if (count === 1) result = "месяц";
  else {
    if (count > 1 && count <= 4) result = "месяца";
    else result = "месяцев";
  }
  return result;
};

// Функция для рассчёта опыта (года и месяцы)
export const calcExp = (expYears, expMonths) => {
  if (expMonths <= 0) {
    expYears--;
    expMonths = 12 + expMonths;
    if (expMonths === 12) {
      expYears++;
      expMonths = 0;
      return [expYears, expMonths];
    }
    return [expYears, expMonths];
  } else return [expYears, expMonths];
};
