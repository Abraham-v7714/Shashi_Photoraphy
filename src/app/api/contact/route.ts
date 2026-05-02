import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Inquiry from "@/lib/models/Inquiry";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    // In a real application, you might want to validate the data
    const inquiry = await Inquiry.create(body);
    
    return NextResponse.json({ success: true, data: inquiry }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating inquiry:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
