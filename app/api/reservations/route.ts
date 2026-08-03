import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reservations, type NewReservation } from "@/db/schema";
import { z } from "zod";

const reservationSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  phone: z.string().min(6).max(30),
  email: z.string().email().optional().or(z.literal("")),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  guests: z.number().int().min(1).max(50),
  specialRequests: z.string().max(1000).optional(),
  occasion: z.enum(["birthday", "anniversary", "other"]).optional().nullable(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos de reserva inválidos", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Reject past dates
    const today = new Date().toISOString().split("T")[0];
    if (data.date < today) {
      return NextResponse.json(
        { error: "No se pueden hacer reservas en el pasado" },
        { status: 400 }
      );
    }

    const newReservation: NewReservation = {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      date: data.date,
      time: data.time,
      guests: data.guests,
      specialRequests: data.specialRequests ?? null,
      occasion: data.occasion ?? null,
      status: "pending",
    };

    const [created] = await db.insert(reservations).values(newReservation).returning();

    return NextResponse.json({ success: true, id: created.id }, { status: 201 });
  } catch (err) {
    console.error("Reservation error:", err);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
