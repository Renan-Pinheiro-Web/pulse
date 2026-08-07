export const usagePercent = (used: number, limit: number) =>
  limit === 0 ? 0 : Math.min(100, Math.round((used / limit) * 100));

export const usageTone = (percent: number): "pulse" | "amber" | "coral" => {
  if (percent >= 90) return "coral";
  if (percent >= 75) return "amber";
  return "pulse";
};
