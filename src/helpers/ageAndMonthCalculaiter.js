export const getAge = (birthDate) =>
  Math.floor((new Date() - new Date(birthDate).getTime()) / 3.15576e10);

export const getExpPeriod = (start, end) => Math.floor(end - start);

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
