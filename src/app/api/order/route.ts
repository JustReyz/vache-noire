// src/app/api/order/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, contact, gameId, serviceName, target, deadline, notes } =
      body;

    // 1. Buat atau cari customer (simple logic: buat baru saja)
    const customer = await prisma.customer.create({
      data: {
        name: name,
        contact: contact,
      },
    });

    // 2. Cari service ID (asumsi frontend mengirim gameId dan serviceName)
    // Untuk simplifikasi, kita ambil service pertama dari game tsb jika tidak spesifik
    const service = await prisma.service.findFirst({
      where: {
        gameId: parseInt(gameId),
        name: serviceName,
      },
    });

    if (!service) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    // 3. Buat Order
    const order = await prisma.order.create({
      data: {
        customerId: customer.id,
        serviceId: service.id,
        targetDescription: target,
        notes: notes,
        deadline: new Date(deadline),
        price: service.startingPrice, // Harga default, bisa diadjust admin nanti
        status: "pending",
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
