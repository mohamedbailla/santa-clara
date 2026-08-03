"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/language-store";
import { getAvailableTimeSlots } from "@/lib/opening-hours";
import { CalendarCheck, Users, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

type Occasion = "birthday" | "anniversary" | "other" | "";
type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
  occasion: Occasion;
}

const INITIAL_FORM: FormData = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: 2,
  specialRequests: "",
  occasion: "",
};

function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

export function ReservationSection() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Recompute time slots when date changes
  useEffect(() => {
    if (form.date) {
      const slots = getAvailableTimeSlots(form.date);
      setTimeSlots(slots);
      // Reset time if current selection is no longer valid
      if (form.time && !slots.includes(form.time)) {
        setForm((f) => ({ ...f, time: "" }));
      }
    } else {
      setTimeSlots([]);
    }
  }, [form.date]);

  const update = (key: keyof FormData, value: string | number) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.firstName.trim()) newErrors.firstName = t.reservation.error_required;
    if (!form.lastName.trim()) newErrors.lastName = t.reservation.error_required;
    if (!form.phone.trim()) newErrors.phone = t.reservation.error_required;
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = t.reservation.error_email;
    if (!form.date) newErrors.date = t.reservation.error_required;
    else if (form.date < getTodayString()) newErrors.date = t.reservation.error_past_date;
    if (!form.time) newErrors.time = t.reservation.error_required;

    setErrors(newErrors as Partial<FormData>);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          phone: form.phone,
          email: form.email,
          date: form.date,
          time: form.time,
          guests: form.guests,
          specialRequests: form.specialRequests || undefined,
          occasion: form.occasion || undefined,
        }),
      });

      if (res.ok) {
        setFormState("success");
      } else {
        const data = await res.json();
        setErrorMessage(data.error ?? t.reservation.error_generic);
        setFormState("error");
      }
    } catch {
      setErrorMessage(t.reservation.error_generic);
      setFormState("error");
    }
  };

  const reset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setFormState("idle");
    setErrorMessage("");
  };

  if (formState === "success") {
    return (
      <section id="reservas" className="py-20 bg-[#F7F3E8]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-[#B5C9A1]/60">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#1A2E1A] mb-4">
              {t.reservation.confirmation_title}
            </h2>
            <p className="text-[#1A2E1A] text-lg leading-relaxed mb-8">
              {t.reservation.confirmation_body}
            </p>
            <div className="bg-[#D4E3C6] rounded-2xl p-4 mb-8 text-left space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#2D4A2D]">{t.reservation.first_name}</span>
                <span className="text-[#1A2E1A] font-medium">{form.firstName} {form.lastName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#2D4A2D]">{t.reservation.date}</span>
                <span className="text-[#1A2E1A] font-medium">{form.date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#2D4A2D]">{t.reservation.time}</span>
                <span className="text-[#1A2E1A] font-medium">{form.time}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#2D4A2D]">{t.reservation.guests}</span>
                <span className="text-[#1A2E1A] font-medium">{form.guests}</span>
              </div>
            </div>
            <button
              onClick={reset}
              className="bg-[#2D4A2D] hover:bg-[#3D6B3D] text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              {t.reservation.confirmation_back}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservas" className="py-20 bg-[#F7F3E8]" aria-labelledby="reservation-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-[#5A7A3A] text-sm font-semibold tracking-widest uppercase mb-4">
            <div className="w-8 h-px bg-[#7A9E50]" />
            {t.reservation.title}
            <div className="w-8 h-px bg-[#7A9E50]" />
          </div>
          <h2
            id="reservation-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A2E1A] mb-3"
          >
            {t.reservation.title}
          </h2>
          <p className="text-[#2D4A2D] text-lg">{t.reservation.subtitle}</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-[#B5C9A1]/60 overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1.5 bg-gradient-to-r from-[#5A7A3A] via-[#7A9E50] to-[#3D6B3D]" />

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6" noValidate>
            {/* Error alert */}
            {formState === "error" && (
              <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm" role="alert">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {errorMessage}
              </div>
            )}

            {/* Name row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label={t.reservation.first_name}
                error={errors.firstName as string}
                required
              >
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  className={inputCls(!!errors.firstName)}
                  placeholder={t.reservation.first_name}
                  autoComplete="given-name"
                  aria-required="true"
                  aria-invalid={!!errors.firstName}
                />
              </Field>
              <Field
                label={t.reservation.last_name}
                error={errors.lastName as string}
                required
              >
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  className={inputCls(!!errors.lastName)}
                  placeholder={t.reservation.last_name}
                  autoComplete="family-name"
                  aria-required="true"
                  aria-invalid={!!errors.lastName}
                />
              </Field>
            </div>

            {/* Phone & email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label={t.reservation.phone}
                error={errors.phone as string}
                required
              >
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputCls(!!errors.phone)}
                  placeholder="+34 600 000 000"
                  autoComplete="tel"
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                />
              </Field>
              <Field
                label={`${t.reservation.email} (opcional)`}
                error={errors.email as string}
              >
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={inputCls(!!errors.email)}
                  placeholder="hola@email.com"
                  autoComplete="email"
                  aria-required="false"
                  aria-invalid={!!errors.email}
                />
              </Field>
            </div>

            {/* Date, Time, Guests */}
            <div className="grid sm:grid-cols-3 gap-4">
              <Field
                label={t.reservation.date}
                error={errors.date as string}
                required
              >
                <input
                  type="date"
                  value={form.date}
                  min={getTodayString()}
                  onChange={(e) => update("date", e.target.value)}
                  className={inputCls(!!errors.date)}
                  aria-required="true"
                  aria-invalid={!!errors.date}
                />
              </Field>

              <Field
                label={t.reservation.time}
                error={errors.time as string}
                required
              >
                <select
                  value={form.time}
                  onChange={(e) => update("time", e.target.value)}
                  className={inputCls(!!errors.time)}
                  aria-required="true"
                  aria-invalid={!!errors.time}
                  disabled={!form.date}
                >
                  <option value="">{t.reservation.select_time}</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                  {form.date && timeSlots.length === 0 && (
                    <option disabled>{t.reservation.error_no_slots}</option>
                  )}
                </select>
              </Field>

              <Field
                label={t.reservation.guests}
                error=""
                required
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => update("guests", Math.max(1, form.guests - 1))}
                    className="w-10 h-10 rounded-xl bg-[#D4E3C6] hover:bg-[#B5C9A1] text-[#1A2E1A] font-bold text-lg transition-colors flex items-center justify-center flex-shrink-0"
                    aria-label="Reducir"
                  >
                    −
                  </button>
                  <div className="flex-1 text-center">
                    <div className="font-semibold text-[#1A2E1A]">{form.guests}</div>
                    <div className="text-xs text-[#5A7A3A]">
                      {form.guests === 1 ? t.reservation.guests_person : t.reservation.guests_people}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => update("guests", Math.min(50, form.guests + 1))}
                    className="w-10 h-10 rounded-xl bg-[#D4E3C6] hover:bg-[#B5C9A1] text-[#1A2E1A] font-bold text-lg transition-colors flex items-center justify-center flex-shrink-0"
                    aria-label="Aumentar"
                  >
                    +
                  </button>
                </div>
              </Field>
            </div>

            {/* Occasion */}
            <Field label={t.reservation.occasion} error="">
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "", label: t.reservation.occasion_none },
                  { value: "birthday", label: `🎂 ${t.reservation.occasion_birthday}` },
                  { value: "anniversary", label: `💑 ${t.reservation.occasion_anniversary}` },
                  { value: "other", label: `🎊 ${t.reservation.occasion_other}` },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => update("occasion", opt.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      form.occasion === opt.value
                        ? "bg-[#2D4A2D] text-white"
                        : "bg-[#D4E3C6] text-[#1A2E1A] hover:bg-[#B5C9A1]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </Field>

            {/* Special requests */}
            <Field label={t.reservation.special_requests} error="">
              <textarea
                value={form.specialRequests}
                onChange={(e) => update("specialRequests", e.target.value)}
                className={`${inputCls(false)} resize-none h-24`}
                placeholder="Alergias, preferencias de mesa, celebraciones especiales..."
                maxLength={1000}
              />
            </Field>

            {/* Submit */}
            <div className="relative pt-2">
              {/* Glow halo behind button */}
              <div
                className="absolute inset-x-8 bottom-0 h-10 rounded-full blur-2xl pointer-events-none"
                style={{ background: "rgba(90,122,58,0.35)", animation: "reserveGlow 2.5s ease-in-out infinite" }}
              />

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="relative w-full flex items-center justify-center gap-3 text-white font-bold text-lg rounded-2xl overflow-hidden disabled:opacity-60"
                style={{
                  padding: "1.1rem 2rem",
                  background: formState === "submitting"
                    ? "linear-gradient(135deg, #5A7A3A, #3D5C30)"
                    : "linear-gradient(135deg, #2D6B2D 0%, #5A7A3A 45%, #2D6B2D 100%)",
                  backgroundSize: "200% 200%",
                  boxShadow: "0 6px 28px rgba(45,107,45,0.55), 0 2px 8px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.18)",
                  animation: formState === "submitting" ? "none" : "reserveShimmer 3s ease infinite",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  if (formState !== "submitting") {
                    e.currentTarget.style.transform = "translateY(-2px) scale(1.015)";
                    e.currentTarget.style.boxShadow = "0 10px 36px rgba(45,107,45,0.65), 0 4px 12px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.2)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 6px 28px rgba(45,107,45,0.55), 0 2px 8px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.18)";
                }}
              >
                {/* Shimmer sweep overlay */}
                {formState !== "submitting" && (
                  <span
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.14) 50%, transparent 70%)",
                      animation: "reserveSweep 3s ease-in-out infinite",
                    }}
                  />
                )}

                {/* Left leaf icon */}
                <span className="relative flex items-center justify-center w-9 h-9 rounded-xl flex-shrink-0" style={{ background: "rgba(255,255,255,0.15)" }}>
                  {formState === "submitting" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <CalendarCheck className="w-5 h-5" />
                  )}
                </span>

                <span className="relative flex-1 text-center">
                  {formState === "submitting" ? t.reservation.submitting : t.reservation.submit}
                </span>

                {/* Right arrow */}
                {formState !== "submitting" && (
                  <span className="relative flex items-center justify-center w-9 h-9 rounded-xl flex-shrink-0" style={{ background: "rgba(255,255,255,0.15)" }}>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                )}
              </button>

              <p className="text-center text-xs text-[#5A7A3A] mt-3 flex items-center justify-center gap-1">
                <svg viewBox="0 0 16 16" fill="#5A7A3A" className="w-3 h-3 flex-shrink-0">
                  <path d="M8 1C5 1 2 5 2 8.5c0 3.5 2.5 6 6 7.5 0-4 1.5-7 1.5-7s1.5 3 1.5 7C18 21 21 17.5 21 13c0-5-4-10-9-10z" />
                </svg>
                {t.reservation.no_charge}
              </p>
            </div>

            <style>{`
              @keyframes reserveShimmer {
                0%   { background-position: 0% 50%; }
                50%  { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              @keyframes reserveSweep {
                0%   { transform: translateX(-120%); }
                55%  { transform: translateX(120%); }
                100% { transform: translateX(120%); }
              }
              @keyframes reserveGlow {
                0%, 100% { opacity: 0.6; transform: scaleX(0.9); }
                50%       { opacity: 1;   transform: scaleX(1.05); }
              }
            `}</style>
          </form>
        </div>
      </div>
    </section>
  );
}

function inputCls(hasError: boolean) {
  return `w-full px-4 py-2.5 rounded-xl border text-sm text-[#1A2E1A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#7A9E50]/40 ${
    hasError
      ? "border-red-400 bg-red-50"
      : "border-[#B5C9A1]/60 hover:border-[#C8BEA8]"
  }`;
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#1A2E1A] mb-1.5">
        {label}
        {required && <span className="text-[#5A7A3A] ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
}
