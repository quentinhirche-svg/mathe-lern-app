export const updateStreak = (currentStreak, lastActiveDate, today) => {
  if (!lastActiveDate) {
    return { streak: 1, lastActiveDate: today };
  }

  const lastDate = new Date(lastActiveDate);
  const currentDate = new Date(today);
  const diffDays = Math.round((currentDate - lastDate) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { streak: currentStreak + 1, lastActiveDate: today };
  }

  return { streak: 1, lastActiveDate: today };
};
