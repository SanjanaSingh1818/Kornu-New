import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { reviews } from '@/db/schema';
import { desc } from 'drizzle-orm';

export async function GET() {
  try {
    let list = await db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(20);
    
    // Seed reviews if empty
    if (list.length === 0) {
      const mockReviews = [
        {
          authorName: 'Johanna Bergqvist',
          rating: 5,
          comment: 'Fantastisk körskola! Tack vare Kornu klarade jag min uppkörning i Farsta på första försöket! Jättepedagogiska lärare och superrolig simulator.',
          courseName: 'Intensivpaket Guld',
        },
        {
          authorName: 'Sven Malmström',
          rating: 5,
          comment: 'Rekomenderar starkt! Riskettan och Risktvåan var otroligt lärorika. Simulatorn hjälpte mig verkligen att få känsla för dragläget innan jag klev in i riktiga bilen.',
          courseName: 'Riskettan & Risktvåan',
        },
        {
          authorName: 'Emma Wallin',
          rating: 5,
          comment: 'Tack Stefan för ditt tålamod med min backning! Väldigt professionella instruktörer och smidig betalning med Swish och BankID.',
          courseName: 'B-körkort Automat',
        }
      ];
      
      await db.insert(reviews).values(mockReviews);
      list = await db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(20);
    }
    
    return NextResponse.json({ success: true, data: list });
  } catch (error: any) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { authorName, rating, comment, courseName } = body;

    if (!authorName || !rating || !comment || !courseName) {
      return NextResponse.json({ success: false, error: 'Missing review parameters' }, { status: 400 });
    }

    const [newReview] = await db.insert(reviews).values({
      authorName,
      rating: Number(rating),
      comment,
      courseName,
    }).returning();

    return NextResponse.json({ success: true, data: newReview });
  } catch (error: any) {
    console.error('Error saving review:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
