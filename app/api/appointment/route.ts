import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.phone) {
      return NextResponse.json({ error: "Name and phone are required." }, { status: 400 });
    }

    // Demo endpoint: connect a secure email, CRM or database provider here.
    // Do not treat this placeholder as persistent appointment storage.
    console.log("Appointment enquiry received:", {
      name: body.name,
      phone: body.phone,
      email: body.email,
      treatment: body.treatment,
      preferredDate: body.preferredDate,
    });

    return NextResponse.json({ success: true, message: "Enquiry received." });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
