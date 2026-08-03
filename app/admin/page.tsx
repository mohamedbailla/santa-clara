"use client";

import { useState, useEffect, useCallback } from "react";
import {
  LogOut, Search, CheckCircle, XCircle, Trash2,
  Edit3, CalendarDays, Users, Clock, TrendingUp,
  X, Save, Loader2, RefreshCw, Plus, Lock, Phone
} from "lucide-react";
import type { Reservation } from "@/db/schema";

type Status = "pending" | "confirmed" | "cancelled" | "deleted";

interface Stats {
  today: number;
  upcoming: number;
  pending: number;
  confirmed: number;
  cancelled: number;
  totalGuests: number;
}

/* ── Shared input style ── */
const inp = "w-full px-3 py-2 rounded-xl border border-[#3D5C30]/30 bg-[#0F1F0F]/60 text-[#F7F3E8] text-sm focus:outline-none focus:ring-2 focus:ring-[#7A9E50]/50 placeholder-[#7A9E50]/40";

/* ─────────────────────────────── LOGIN ─────────────────────────────── */
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) { onLogin(); }
      else { setError("Contraseña incorrecta"); }
    } catch { setError("Error de conexión"); }
    finally { setLoading(false); }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(160deg, #0A140A 0%, #1A2E1A 60%, #0F1F0F 100%)" }}
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#7A9E50]/8 blur-3xl pointer-events-none" />

      <div
        className="relative w-full max-w-sm"
        style={{
          background: "rgba(26,46,26,0.85)",
          border: "1px solid rgba(122,158,80,0.25)",
          borderRadius: "1.5rem 0.75rem 1.5rem 0.75rem",
          backdropFilter: "blur(16px)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
        }}
      >
        <div className="p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <img src="/logo.png" alt="Santa Clara" className="h-10 w-auto brightness-0 invert mb-4" />
            <div className="flex items-center gap-2 text-[#7A9E50]">
              <Lock className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">Panel de administración</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#B5C9A1] uppercase tracking-wider mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inp}
                  placeholder="••••••••"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A9E50]/60 hover:text-[#7A9E50] transition-colors text-xs"
                >
                  {show ? "Ocultar" : "Ver"}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 border border-red-500/20 rounded-xl px-3 py-2">
                <XCircle className="w-4 h-4 flex-shrink-0" />{error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-60"
              style={{
                background: "linear-gradient(135deg, #3D6B3D, #5A7A3A)",
                boxShadow: "0 6px 20px rgba(61,107,61,0.4)",
              }}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-4 h-4" />}
              Entrar
            </button>
          </form>

          <p className="text-center text-[#7A9E50]/40 text-xs mt-6">
            Acceso exclusivo para personal autorizado
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#7A9E50]/50 hover:text-[#7A9E50] transition-colors group"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5">
                <path d="M10 4L6 8l4 4" />
              </svg>
              Volver al sitio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────── STATUS BADGE ─────────────────────────── */
function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, { label: string; style: React.CSSProperties }> = {
    pending:   { label: "Pendiente",  style: { background: "rgba(200,136,42,0.2)", color: "#C8882A", border: "1px solid rgba(200,136,42,0.35)" } },
    confirmed: { label: "Confirmada", style: { background: "rgba(90,122,58,0.2)",  color: "#7AB550", border: "1px solid rgba(90,122,58,0.35)" } },
    cancelled: { label: "Cancelada",  style: { background: "rgba(200,60,60,0.15)", color: "#F08080", border: "1px solid rgba(200,60,60,0.3)" } },
    deleted:   { label: "Eliminada",  style: { background: "rgba(120,120,120,0.15)", color: "#aaa", border: "1px solid rgba(120,120,120,0.3)" } },
  };
  const { label, style } = map[status] ?? map.pending;
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold" style={style}>
      {label}
    </span>
  );
}

/* ─────────────────────────────── EDIT MODAL ───────────────────────────── */
function EditModal({ reservation, onClose, onSaved }: { reservation: Reservation; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    firstName: reservation.firstName, lastName: reservation.lastName,
    phone: reservation.phone, email: reservation.email,
    date: reservation.date, time: reservation.time, guests: reservation.guests,
    specialRequests: reservation.specialRequests ?? "", occasion: reservation.occasion ?? "",
    status: reservation.status,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    setSaving(true); setError("");
    try {
      const res = await fetch(`/api/admin/reservations/${reservation.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, guests: Number(form.guests), occasion: form.occasion || null, specialRequests: form.specialRequests || null }),
      });
      if (res.ok) { onSaved(); onClose(); }
      else setError("Error al guardar");
    } catch { setError("Error de conexión"); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{
          background: "linear-gradient(160deg, #1A2E1A 0%, #0F1F0F 100%)",
          border: "1px solid rgba(122,158,80,0.25)",
          borderRadius: "1.25rem 0.75rem 1.25rem 0.75rem",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(122,158,80,0.15)" }}>
          <h2 className="font-display text-base font-semibold text-[#F7F3E8]">Editar reserva #{reservation.id}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#7A9E50]/60 hover:text-[#7A9E50] hover:bg-white/5 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Nombre</label><input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Apellidos</label><input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} className={inp} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Teléfono</label><input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Email <span className="text-[#7A9E50]/50 normal-case font-normal">(opcional)</span></label><input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inp} /></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Fecha</label><input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Hora</label><input value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Personas</label><input type="number" min={1} max={50} value={form.guests} onChange={e => setForm(f => ({ ...f, guests: parseInt(e.target.value) || 1 }))} className={inp} /></div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Estado</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as Status }))} className={inp}>
              <option value="pending">Pendiente</option>
              <option value="confirmed">Confirmada</option>
              <option value="cancelled">Cancelada</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Peticiones especiales</label>
            <textarea value={form.specialRequests} onChange={e => setForm(f => ({ ...f, specialRequests: e.target.value }))} className={`${inp} resize-none h-20`} />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
        <div className="flex gap-3 px-5 py-4" style={{ borderTop: "1px solid rgba(122,158,80,0.15)" }}>
          <button onClick={onClose} className="flex-1 border border-[#3D5C30]/40 text-[#B5C9A1] py-2.5 rounded-xl text-sm font-medium hover:bg-white/5 transition-colors">Cancelar</button>
          <button onClick={save} disabled={saving} className="flex-1 text-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-60" style={{ background: "linear-gradient(135deg,#3D6B3D,#5A7A3A)", boxShadow: "0 4px 14px rgba(61,107,61,0.35)" }}>
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────── ADD MODAL ────────────────────────────── */
function AddModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", email: "", date: new Date().toISOString().split("T")[0], time: "13:00", guests: 2, specialRequests: "", occasion: "", status: "confirmed" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    setSaving(true); setError("");
    try {
      const res = await fetch("/api/admin/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, guests: Number(form.guests), occasion: form.occasion || null, specialRequests: form.specialRequests || undefined, status: form.status as Status }),
      });
      if (res.ok) { onSaved(); onClose(); }
      else { const d = await res.json(); setError(d.error ?? "Error"); }
    } catch { setError("Error de conexión"); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{
          background: "linear-gradient(160deg, #1A2E1A 0%, #0F1F0F 100%)",
          border: "1px solid rgba(122,158,80,0.25)",
          borderRadius: "1.25rem 0.75rem 1.25rem 0.75rem",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(122,158,80,0.15)" }}>
          <h2 className="font-display text-base font-semibold text-[#F7F3E8]">Nueva reserva manual</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#7A9E50]/60 hover:text-[#7A9E50] hover:bg-white/5"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Nombre *</label><input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Apellidos *</label><input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} className={inp} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Teléfono *</label><input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Email <span className="text-[#7A9E50]/50 normal-case font-normal">(opcional)</span></label><input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className={inp} /></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Fecha</label><input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className={inp} /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Hora</label><input value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className={inp} placeholder="13:00" /></div>
            <div><label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Personas</label><input type="number" min={1} max={50} value={form.guests} onChange={e => setForm(f => ({ ...f, guests: parseInt(e.target.value) || 1 }))} className={inp} /></div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Estado inicial</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))} className={inp}>
              <option value="confirmed">Confirmada</option>
              <option value="pending">Pendiente</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#7A9E50] uppercase tracking-wider mb-1.5">Peticiones especiales</label>
            <textarea value={form.specialRequests} onChange={e => setForm(f => ({ ...f, specialRequests: e.target.value }))} className={`${inp} resize-none h-20`} />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
        <div className="flex gap-3 px-5 py-4" style={{ borderTop: "1px solid rgba(122,158,80,0.15)" }}>
          <button onClick={onClose} className="flex-1 border border-[#3D5C30]/40 text-[#B5C9A1] py-2.5 rounded-xl text-sm font-medium hover:bg-white/5 transition-colors">Cancelar</button>
          <button onClick={save} disabled={saving} className="flex-1 text-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60" style={{ background: "linear-gradient(135deg,#8B6840,#6B4F30)", boxShadow: "0 4px 14px rgba(139,104,64,0.35)" }}>
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}Añadir
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────── DASHBOARD ────────────────────────────── */
function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingRes, setEditingRes] = useState<Reservation | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [selectedRes, setSelectedRes] = useState<Reservation | null>(null);

  const loadReservations = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (dateFilter) params.set("date", dateFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      const res = await fetch(`/api/admin/reservations?${params}`);
      if (res.ok) {
        const d = await res.json();
        setReservations(d.reservations);
        setStats(d.stats);
        // keep selected in sync after reload
        if (selectedRes) {
          const updated = d.reservations.find((r: Reservation) => r.id === selectedRes.id);
          setSelectedRes(updated ?? null);
        }
      }
    } finally { setLoading(false); }
  }, [search, dateFilter, statusFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { loadReservations(); }, [loadReservations]);

  const updateStatus = async (id: number, status: Status) => {
    setActionLoading(id);
    try {
      await fetch(`/api/admin/reservations/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      await loadReservations();
    } finally { setActionLoading(null); }
  };

  const deleteReservation = async (id: number) => {
    if (!confirm("¿Eliminar esta reserva?")) return;
    setActionLoading(id);
    try {
      await fetch(`/api/admin/reservations/${id}`, { method: "DELETE" });
      setSelectedRes(null);
      loadReservations();
    } finally { setActionLoading(null); }
  };

  const logout = async () => { await fetch("/api/admin/auth", { method: "DELETE" }); onLogout(); };

  const cardSurface: React.CSSProperties = {
    background: "rgba(26,46,26,0.7)",
    border: "1px solid rgba(122,158,80,0.18)",
    backdropFilter: "blur(8px)",
  };

  const statCards = stats ? [
    { label: "Total",       value: reservations.length,  color: "#C8882A", bg: "rgba(200,136,42,0.15)" },
    { label: "Pendientes",  value: stats.pending,         color: "#E5C44A", bg: "rgba(229,196,74,0.15)" },
    { label: "Confirmadas", value: stats.confirmed,       color: "#7AB550", bg: "rgba(122,181,80,0.15)" },
    { label: "Canceladas",  value: stats.cancelled,       color: "#F08080", bg: "rgba(240,128,128,0.15)" },
  ] : [];

  const sel = selectedRes;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #0A140A 0%, #1A2E1A 60%, #0F1F0F 100%)" }}>
      {/* Header */}
      <div style={{ background: "rgba(15,31,15,0.9)", borderBottom: "1px solid rgba(122,158,80,0.2)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Santa Clara" className="h-8 w-auto brightness-0 invert" />
            <div>
              <div className="font-display text-sm font-semibold text-[#F7F3E8]">Santa Clara Playa-bar</div>
              <div className="text-xs text-[#7A9E50]/70 tracking-widest uppercase">Admin</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="hidden sm:flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all"
              style={{ background: "linear-gradient(135deg,#8B6840,#6B4F30)", boxShadow: "0 3px 12px rgba(139,104,64,0.35)" }}
            >
              <Plus className="w-4 h-4" />Nueva reserva
            </button>
            <button onClick={logout} className="flex items-center gap-2 text-[#B5C9A1]/70 hover:text-[#B5C9A1] text-sm transition-colors px-3 py-2 rounded-xl hover:bg-white/5">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Stat cards */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {statCards.map((card) => (
              <div key={card.label} className="p-4 rounded-2xl" style={{ ...cardSurface, borderColor: card.bg }}>
                <div className="text-3xl font-bold" style={{ color: card.color }}>{card.value}</div>
                <div className="text-xs text-[#7A9E50]/60 mt-1 uppercase tracking-wider font-semibold">{card.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Search bar */}
        <div className="flex flex-wrap gap-3 items-center mb-5">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A9E50]/50" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, email o teléfono..."
              className={`${inp} pl-9`}
            />
          </div>
          <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className={inp} style={{ width: "auto" }} />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={inp} style={{ width: "auto" }}>
            <option value="all">Todos</option>
            <option value="pending">Pendientes</option>
            <option value="confirmed">Confirmadas</option>
            <option value="cancelled">Canceladas</option>
          </select>
          <button onClick={loadReservations} className="p-2.5 rounded-xl border border-[#3D5C30]/30 text-[#7A9E50] hover:bg-white/5 transition-colors" aria-label="Actualizar">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button onClick={() => setShowAddModal(true)} className="sm:hidden flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-xl" style={{ background: "linear-gradient(135deg,#8B6840,#6B4F30)" }}>
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Main area: list + detail panel */}
        <div className="flex gap-5 items-start">

          {/* ── Reservation list ── */}
          <div className="flex-1 min-w-0 rounded-2xl overflow-hidden" style={cardSurface}>
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-[#7A9E50]/40" />
              </div>
            ) : reservations.length === 0 ? (
              <div className="text-center py-20">
                <CalendarDays className="w-12 h-12 mx-auto mb-3 text-[#7A9E50]/20" />
                <p className="font-medium text-[#7A9E50]/60">No hay reservas</p>
                <p className="text-sm text-[#7A9E50]/40 mt-1">Las reservas aparecerán aquí</p>
              </div>
            ) : (
              <>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(122,158,80,0.15)", background: "rgba(15,31,15,0.5)" }}>
                      {["Cliente", "Fecha / Hora", "Personas", "Estado"].map((h, i) => (
                        <th key={h} className={`text-left px-4 py-3 text-xs font-bold text-[#7A9E50]/70 uppercase tracking-wider ${i === 2 ? "hidden sm:table-cell" : ""}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((r) => {
                      const isSelected = selectedRes?.id === r.id;
                      return (
                        <tr
                          key={r.id}
                          onClick={() => setSelectedRes(isSelected ? null : r)}
                          className="cursor-pointer transition-colors"
                          style={{
                            borderBottom: "1px solid rgba(122,158,80,0.08)",
                            background: isSelected ? "rgba(122,158,80,0.12)" : "transparent",
                            borderLeft: isSelected ? "3px solid #7A9E50" : "3px solid transparent",
                          }}
                          onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "rgba(122,158,80,0.06)"; }}
                          onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                        >
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[#F7F3E8]">{r.firstName} {r.lastName}</div>
                            <div className="text-xs text-[#7A9E50]/50 mt-0.5 font-mono">{r.phone}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[#F7F3E8]">{r.date}</div>
                            <div className="text-xs text-[#7A9E50]/50">{r.time}</div>
                          </td>
                          <td className="px-4 py-3 hidden sm:table-cell">
                            <span className="text-[#D4E3C6]">{r.guests} pax</span>
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={r.status} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <div className="px-4 py-3" style={{ borderTop: "1px solid rgba(122,158,80,0.08)" }}>
                  <span className="text-xs text-[#7A9E50]/40">{reservations.length} reserva{reservations.length !== 1 ? "s" : ""}</span>
                </div>
              </>
            )}
          </div>

          {/* ── Detail panel ── */}
          {sel ? (
            <div
              className="w-80 flex-shrink-0 rounded-2xl flex flex-col"
              style={{ ...cardSurface, position: "sticky", top: "1.5rem" }}
            >
              {/* Panel header */}
              <div className="flex items-start justify-between px-5 pt-5 pb-4" style={{ borderBottom: "1px solid rgba(122,158,80,0.12)" }}>
                <div>
                  <div className="font-display text-lg font-bold text-[#F7F3E8]">{sel.firstName} {sel.lastName}</div>
                  <div className="mt-1.5"><StatusBadge status={sel.status} /></div>
                </div>
                <button
                  onClick={() => setSelectedRes(null)}
                  className="p-1.5 rounded-lg text-[#7A9E50]/40 hover:text-[#7A9E50] hover:bg-white/5 transition-colors mt-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Detail fields */}
              <div className="px-5 py-4 space-y-4 flex-1">
                {[
                  { icon: <CalendarDays className="w-4 h-4" />, label: "Fecha", value: sel.date },
                  { icon: <Clock className="w-4 h-4" />, label: "Hora", value: sel.time },
                  { icon: <Users className="w-4 h-4" />, label: "Personas", value: `${sel.guests} personas` },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(122,158,80,0.12)", color: "#7A9E50" }}>
                      {icon}
                    </div>
                    <div>
                      <div className="text-xs text-[#7A9E50]/50 uppercase tracking-wider font-semibold">{label}</div>
                      <div className="text-[#F7F3E8] font-semibold mt-0.5">{value}</div>
                    </div>
                  </div>
                ))}

                {/* Phone — clickable */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(122,158,80,0.12)", color: "#7A9E50" }}>
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[#7A9E50]/50 uppercase tracking-wider font-semibold">Teléfono</div>
                    <a
                      href={`tel:${sel.phone.replace(/\s/g, "")}`}
                      className="font-bold text-[#C8882A] hover:text-[#E5A040] transition-colors underline-offset-2 hover:underline mt-0.5 block text-base"
                    >
                      {sel.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(122,158,80,0.12)", color: "#7A9E50" }}>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <rect x="1" y="3" width="14" height="10" rx="1.5" /><path d="M1 5l7 5 7-5" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#7A9E50]/50 uppercase tracking-wider font-semibold">Email</div>
                    <a href={`mailto:${sel.email}`} className="text-[#C8882A] hover:text-[#E5A040] transition-colors hover:underline underline-offset-2 text-sm mt-0.5 block truncate">
                      {sel.email}
                    </a>
                  </div>
                </div>

                {/* Notes */}
                {sel.specialRequests && (
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(122,158,80,0.12)", color: "#7A9E50" }}>
                      <Edit3 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-[#7A9E50]/50 uppercase tracking-wider font-semibold">Notas</div>
                      <div className="text-[#F7F3E8]/80 text-sm italic mt-0.5">{sel.specialRequests}</div>
                    </div>
                  </div>
                )}

                {/* Received */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(122,158,80,0.12)", color: "#7A9E50" }}>
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-[#7A9E50]/50 uppercase tracking-wider font-semibold">Recibida</div>
                    <div className="text-[#F7F3E8]/60 text-sm mt-0.5">
                      {sel.createdAt ? new Date(sel.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="px-5 pb-5 pt-3 space-y-2.5" style={{ borderTop: "1px solid rgba(122,158,80,0.12)" }}>
                {sel.status === "pending" && (
                  <button
                    onClick={() => updateStatus(sel.id, "confirmed")}
                    disabled={actionLoading === sel.id}
                    className="w-full flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-60 text-sm"
                    style={{ background: "linear-gradient(135deg,#3D6B3D,#5A7A3A)", boxShadow: "0 4px 14px rgba(61,107,61,0.35)" }}
                  >
                    {actionLoading === sel.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    ✓ Confirmar Reserva
                  </button>
                )}
                {sel.status === "confirmed" && (
                  <button
                    onClick={() => updateStatus(sel.id, "cancelled")}
                    disabled={actionLoading === sel.id}
                    className="w-full flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-60 text-sm"
                    style={{ background: "linear-gradient(135deg,#7A1A1A,#9B2C2C)", boxShadow: "0 4px 14px rgba(120,30,30,0.35)" }}
                  >
                    {actionLoading === sel.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                    ✕ Cancelar Reserva
                  </button>
                )}
                {sel.status === "cancelled" && (
                  <button
                    onClick={() => updateStatus(sel.id, "confirmed")}
                    disabled={actionLoading === sel.id}
                    className="w-full flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-60 text-sm"
                    style={{ background: "linear-gradient(135deg,#3D6B3D,#5A7A3A)", boxShadow: "0 4px 14px rgba(61,107,61,0.35)" }}
                  >
                    {actionLoading === sel.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    ✓ Reactivar Reserva
                  </button>
                )}
                <button
                  onClick={() => setEditingRes(sel)}
                  className="w-full flex items-center justify-center gap-2 font-semibold py-2.5 rounded-xl transition-all text-sm"
                  style={{ background: "rgba(122,158,80,0.12)", color: "#7A9E50", border: "1px solid rgba(122,158,80,0.2)" }}
                >
                  <Edit3 className="w-4 h-4" /> Editar
                </button>
                <button
                  onClick={() => deleteReservation(sel.id)}
                  disabled={actionLoading === sel.id}
                  className="w-full flex items-center justify-center gap-2 font-medium py-2.5 rounded-xl transition-all text-sm disabled:opacity-60"
                  style={{ background: "rgba(240,128,128,0.06)", color: "#F08080", border: "1px solid rgba(240,128,128,0.15)" }}
                >
                  <Trash2 className="w-3.5 h-3.5" /> Eliminar
                </button>
              </div>
            </div>
          ) : (
            /* Placeholder when nothing selected */
            <div
              className="w-80 flex-shrink-0 rounded-2xl flex flex-col items-center justify-center py-16 text-center"
              style={{ ...cardSurface, position: "sticky", top: "1.5rem" }}
            >
              <CalendarDays className="w-10 h-10 text-[#7A9E50]/20 mb-3" />
              <p className="text-sm text-[#7A9E50]/40 font-medium">Selecciona una reserva</p>
              <p className="text-xs text-[#7A9E50]/25 mt-1">para ver los detalles</p>
            </div>
          )}
        </div>
      </div>

      {editingRes && <EditModal reservation={editingRes} onClose={() => setEditingRes(null)} onSaved={loadReservations} />}
      {showAddModal && <AddModal onClose={() => setShowAddModal(false)} onSaved={loadReservations} />}
    </div>
  );
}

/* ─────────────────────────────── ROOT ─────────────────────────────────── */
export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  return authenticated
    ? <AdminDashboard onLogout={() => setAuthenticated(false)} />
    : <LoginScreen onLogin={() => setAuthenticated(true)} />;
}
