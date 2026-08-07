export const daysAgo = (days: number, hour = 12, minute = 0) => {
  const date = new Date();
  date.setUTCHours(hour, minute, 0, 0);
  date.setUTCDate(date.getUTCDate() - days);
  return date;
};

export const minutesAfter = (base: Date, minutes: number) =>
  new Date(base.getTime() + minutes * 60000);

export const isoDaysAgo = (days: number, hour = 12, minute = 0) =>
  daysAgo(days, hour, minute).toISOString();
