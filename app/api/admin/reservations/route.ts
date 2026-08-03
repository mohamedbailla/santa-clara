import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reservations, type NewReservation } from "@/db/schema";
import { eq, desc, and, like, gte, lte, ne, sql } from "drizzle-orm";
import { z } from "zod";
import { cookies } from "next/headers";

function isAuthenticated(request: NextRequest): boolean {
  const cookieHeader = request.headers.get("cookie") ?? "";
  return cookieHeader.includes("admin_session=authenticated");
}

// GET /api/admin/reservations
export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const dateFilter = searchParams.get("date") ?? "";
  const statusFilter = searchParams.get("status") ?? "";

  let query = db
    .select()
    .from(reservations)
    .where(ne(reservations.status, "deleted"))
    .orderBy(desc(reservations.date), desc(reservations.time));

  const conditions = [];

  if (search) {
    conditions.push(
      sql`(${reservations.firstName} ILIKE ${"%" + search + "%"} OR 
           ${reservations.lastName} ILIKE ${"%" + search + "%"} OR 
           ${reservations.email} ILIKE ${"%" + search + "%"} OR
           ${reservations.phone} ILIKE ${"%" + search + "%"})`
    );
  }

  if (dateFilter) {
    conditions.push(eq(reservations.date, dateFilter));
  }

  if (statusFilter && statusFilter !== "all") {
    conditions.push(
      eq(
        reservations.status,
        statusFilter as "pending" | "confirmed" | "cancelled" | "deleted"
      )
    );
  }

  const allReservations =
    conditions.length > 0
      ? await db
          .select()
          .from(reservations)
          .where(and(ne(reservations.status, "deleted"), ...conditions))
          .orderBy(desc(reservations.createdAt))
      : await db
          .select()
          .from(reservations)
          .where(ne(reservations.status, "deleted"))
          .orderBy(desc(reservations.createdAt));

  // Stats
  const today = new Date().toISOString().split("T")[0];
  const todayRes = allReservations.filter((r) => r.date === today);
  const upcomingRes = allReservations.filter((r) => r.date >= today);
  const pendingRes = allReservations.filter((r) => r.status === "pending");
  const confirmedRes = allReservations.filter((r) => r.status === "confirmed");
  const cancelledRes = allReservations.filter((r) => r.status === "cancelled");
  const totalGuests = upcomingRes.reduce((sum, r) => sum + r.guests, 0);

  return NextResponse.json({
    reservations: allReservations,
    stats: {
      today: todayRes.length,
      upcoming: upcomingRes.length,
      pending: pendingRes.length,
      confirmed: confirmedRes.length,
      cancelled: cancelledRes.length,
      totalGuests,
    },
  });
}

// POST /api/admin/reservations (manual add)
const manualSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  phone: z.string().min(6).max(30),
  email: z.string().email().optional().or(z.literal("")),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  guests: z.number().int().min(1).max(50),
  specialRequests: z.string().max(1000).optional(),
  occasion: z.enum(["birthday", "anniversary", "other"]).optional().nullable(),
  status: z.enum(["pending", "confirmed", "cancelled"]).default("confirmed"),
});

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = manualSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
    }

    const [created] = await db
      .insert(reservations)
      .values({ ...parsed.data, occasion: parsed.data.occasion ?? null })
      .returning();

    return NextResponse.json({ success: true, reservation: created }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
