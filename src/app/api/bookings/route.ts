import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { bookings } from '@/db/schema';
import { desc } from 'drizzle-orm';

export async function GET() {
  try {
    const list = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(50);
    return NextResponse.json({ success: true, data: list });
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, personalNumber, packageName, price, paymentMethod, paymentStatus, lessonDate, notes } = body;

    if (!fullName || !email || !phone || !personalNumber || !packageName || !price || !paymentMethod || !lessonDate) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const [newBooking] = await db.insert(bookings).values({
      fullName,
      email,
      phone,
      personalNumber,
      packageName,
      price: Number(price),
      paymentMethod,
      paymentStatus: paymentStatus || 'Pending',
      lessonDate,
      notes: notes || '',
    }).returning();

    return NextResponse.json({ success: true, data: newBooking });
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
