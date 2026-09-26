import { Capacitor } from "@capacitor/core";
import { Haptics, ImpactStyle } from "@capacitor/haptics";

export type HapticAvailability = "native" | "browser" | "unavailable";
export type HapticStrength = "light" | "medium";

export function getHapticAvailability(): HapticAvailability {
  if (typeof window === "undefined" || typeof navigator === "undefined") return "unavailable";
  if (Capacitor.isNativePlatform()) return "native";
  return typeof navigator.vibrate === "function" ? "browser" : "unavailable";
}

export async function triggerAppHaptic(strength: HapticStrength = "light"): Promise<boolean> {
  const availability = getHapticAvailability();
  if (availability === "native") {
    try {
      await Haptics.impact({ style: strength === "medium" ? ImpactStyle.Medium : ImpactStyle.Light });
      return true;
    } catch {
      return false;
    }
  }
  if (availability === "browser") {
    try {
      return navigator.vibrate(strength === "medium" ? 14 : 7);
    } catch {
      return false;
    }
  }
  return false;
}
