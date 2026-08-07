import type { DailyUptime } from "@/types";

const MINUTES_PER_DAY = 24 * 60;

export const averageUptime = (history: DailyUptime[]) => {
  if (history.length === 0) return 100;
  const sum = history.reduce((total, day) => total + day.uptimePercent, 0);
  return Math.round((sum / history.length) * 100) / 100;
};

export const totalDowntimeMinutes = (history: DailyUptime[]) =>
  history.reduce((total, day) => total + day.downtimeMinutes, 0);

export const currentStreakDays = (history: DailyUptime[]) => {
  let streak = 0;
  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (history[index].uptimePercent < 100) break;
    streak += 1;
  }
  return streak;
};

export const applyDowntime = (
  history: DailyUptime[],
  date: string,
  downtimeMinutes: number,
): DailyUptime[] =>
  history.map((day) => {
    if (day.date !== date) return day;

    const combinedDowntime = Math.min(MINUTES_PER_DAY, day.downtimeMinutes + downtimeMinutes);
    const uptimePercent =
      Math.round(((MINUTES_PER_DAY - combinedDowntime) / MINUTES_PER_DAY) * 10000) / 100;

    return { ...day, downtimeMinutes: combinedDowntime, uptimePercent };
  });

export const formatUptime = (percent: number) => `${percent.toFixed(2)}%`;
