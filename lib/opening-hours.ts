import { OPENING_HOURS } from "./config";

export type OpenStatus =
  | { open: true; todayClose: string }
  | { open: false; nextOpenDay: string; nextOpenTime: string; isToday: boolean };

/**
 * Returns the current open/closed status for the restaurant.
 * Uses Europe/Madrid timezone.
 * Correctly handles closing times that are past midnight (nextDay: true).
 */
export function getOpenStatus(): OpenStatus {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Europe/Madrid" })
  );
  const currentDayOfWeek = now.getDay(); // 0=Sun, 1=Mon ... 6=Sat
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentMinutes = currentHour * 60 + currentMinute;

  // JS Sunday=0, our array is Mon=0 ... Sun=6
  const todayIndex = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1;
  const yesterdayIndex = todayIndex === 0 ? 6 : todayIndex - 1;

  const toMinutes = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  // Check if we're in yesterday's late-night window (e.g. 00:00–01:00)
  const yesterday = OPENING_HOURS[yesterdayIndex];
  if (yesterday.nextDay) {
    const yClose = toMinutes(yesterday.close);
    if (currentMinutes < yClose) {
      return { open: true, todayClose: yesterday.close };
    }
  }

  // Check today's window
  const today = OPENING_HOURS[todayIndex];
  const todayOpen = toMinutes(today.open);
  const todayCloseRaw = toMinutes(today.close);
  // If nextDay, closing time is after midnight → add 24h for comparison
  const todayClose = today.nextDay ? todayCloseRaw + 24 * 60 : todayCloseRaw;

  if (currentMinutes >= todayOpen && currentMinutes < todayClose) {
    return { open: true, todayClose: today.close };
  }

  // Find next opening
  // If before today's opening
  if (currentMinutes < todayOpen) {
    return {
      open: false,
      nextOpenDay: OPENING_HOURS[todayIndex].day,
      nextOpenTime: today.open,
      isToday: true,
    };
  }

  // After today's closing — find next day
  for (let i = 1; i <= 7; i++) {
    const nextIndex = (todayIndex + i) % 7;
    const next = OPENING_HOURS[nextIndex];
    return {
      open: false,
      nextOpenDay: next.day,
      nextOpenTime: next.open,
      isToday: false,
    };
  }

  // fallback
  return { open: false, nextOpenDay: "", nextOpenTime: "", isToday: false };
}

/**
 * Generates available time slots for a given date.
 * Respects restaurant opening hours and handles after-midnight slots.
 */
export function getAvailableTimeSlots(dateStr: string): string[] {
  const date = new Date(dateStr + "T12:00:00"); // midday to avoid DST issues
  const dayOfWeek = date.getDay();
  const dayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const hours = OPENING_HOURS[dayIndex];

  const slots: string[] = [];
  const [openH, openM] = hours.open.split(":").map(Number);
  const [closeH, closeM] = hours.close.split(":").map(Number);

  let startMinutes = openH * 60 + openM;
  let endMinutes = closeH * 60 + closeM;

  // If close time is past midnight
  if (hours.nextDay && endMinutes < startMinutes) {
    endMinutes += 24 * 60;
  }

  // Last slot 30 mins before closing
  const lastSlot = endMinutes - 30;

  for (let m = startMinutes; m <= lastSlot; m += 30) {
    const actualMinutes = m % (24 * 60);
    const h = Math.floor(actualMinutes / 60);
    const min = actualMinutes % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`);
  }

  return slots;
}
