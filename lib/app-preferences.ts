export const START_TABS = ["home", "notebook", "tools", "saved", "explore"] as const;
export type AppPreferences = {
  accent: "orange" | "gold"; density: "comfortable" | "compact"; textSize: "normal" | "large";
  startTab: typeof START_TABS[number]; haptics: "off" | "light" | "medium";
  motion: "system" | "reduced"; recent: boolean; discover: boolean; community: boolean; showStats: boolean;
  personalizedGreeting: boolean; launchAnimation: boolean;
};
export const DEFAULT_APP_PREFERENCES: AppPreferences = { accent: "orange", density: "comfortable", textSize: "normal", startTab: "home", haptics: "light", motion: "system", recent: true, discover: false, community: false, showStats: false, personalizedGreeting: true, launchAnimation: true };
export function parseAppPreferences(raw: unknown): AppPreferences {
  const data = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  const result = { ...DEFAULT_APP_PREFERENCES };
  for (const key of ["recent", "discover", "community", "showStats", "personalizedGreeting", "launchAnimation"] as const) if (typeof data[key] === "boolean") result[key] = data[key];
  if (data.accent === "gold") result.accent = "gold";
  if (data.density === "compact") result.density = "compact";
  if (data.textSize === "large") result.textSize = "large";
  if (data.motion === "reduced") result.motion = "reduced";
  if (data.haptics === "off" || data.haptics === "medium") result.haptics = data.haptics;
  if (START_TABS.includes(data.startTab as AppPreferences["startTab"])) result.startTab = data.startTab as AppPreferences["startTab"];
  return result;
}
