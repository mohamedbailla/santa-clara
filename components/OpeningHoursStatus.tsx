"use client";

import { useEffect, useState } from "react";
import { OPENING_HOURS } from "@/lib/config";
import { getOpenStatus } from "@/lib/opening-hours";
import { useLanguage } from "@/lib/language-store";

interface Props {
  compact?: boolean;
}

export function OpeningHoursStatus({ compact = false }: Props) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<ReturnType<typeof getOpenStatus> | null>(null);
  const [currentDayIndex, setCurrentDayIndex] = useState<number>(0);

  useEffect(() => {
    const update = () => {
      setStatus(getOpenStatus());
      const now = new Date(
        new Date().toLocaleString("en-US", { timeZone: "Europe/Madrid" })
      );
      const d = now.getDay();
      setCurrentDayIndex(d === 0 ? 6 : d - 1);
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!status) return null;

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-medium ${
          status.open ? "text-emerald-700" : "text-red-600"
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${status.open ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
        {status.open
          ? t.hours.open_now
          : `${t.hours.closed_now} — ${t.hours.opens_at} ${
              !status.open && status.nextOpenTime
            }`}
      </span>
    );
  }

  return (
    <div className="space-y-1">
      <div
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-3 ${
          status.open
            ? "bg-emerald-100 text-emerald-800"
            : "bg-red-100 text-red-700"
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            status.open ? "bg-emerald-500 animate-pulse" : "bg-red-500"
          }`}
        />
        {status.open
          ? `${t.hours.open_now} — ${t.hours.opens_at.replace("Abre", "Cierra").replace("Opens", "Closes").replace("Ouvre", "Ferme")} ${
              (status as { open: true; todayClose: string }).todayClose
            }`
          : `${t.hours.closed_now} — ${t.hours.opens_at} ${
              !status.open
                ? (status as { open: false; nextOpenTime: string; nextOpenDay: string; isToday: boolean }).nextOpenTime
                : ""
            }`}
      </div>
      <div className="space-y-0.5">
        {OPENING_HOURS.map((h, i) => (
          <div
            key={h.dayEn}
            className={`flex justify-between py-1.5 px-2 rounded-lg text-sm transition-colors ${
              i === currentDayIndex
                ? "bg-[#0F2942] text-white font-semibold"
                : "text-[#0F2942]/70"
            }`}
          >
            <span>{t.hours.days[i]}</span>
            <span>
              {h.open}–{h.close}
              {h.nextDay && (
                <span className="text-xs opacity-60 ml-1">(+1)</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
