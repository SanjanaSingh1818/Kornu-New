import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { simulatorScores } from '@/db/schema';
import { desc, sql } from 'drizzle-orm';

export async function GET() {
  try {
    let list = await db.select().from(simulatorScores).orderBy(desc(simulatorScores.score)).limit(10);
    
    // Seed database if empty
    if (list.length === 0) {
      const mockScores = [
        { driverName: 'Lars Bergman (Stockholm)', score: 98, timeSpent: 38.4, mistakes: 'None' },
        { driverName: 'Astrid Lind (Solna)', score: 95, timeSpent: 42.1, mistakes: 'Slightly slow' },
        { driverName: 'Elin Andersson (Göteborg)', score: 88, timeSpent: 45.8, mistakes: 'Missed turn signal' },
        { driverName: 'Mikael Nilsson (Uppsala)', score: 82, timeSpent: 51.2, mistakes: 'Speeding' },
        { driverName: 'Sven-Erik Johansson (Malmö)', score: 75, timeSpent: 62.0, mistakes: 'Ran Red Light, Speeding' },
      ];
      
      await db.insert(simulatorScores).values(mockScores);
      list = await db.select().from(simulatorScores).orderBy(desc(simulatorScores.score)).limit(10);
    }
    
    return NextResponse.json({ success: true, data: list });
  } catch (error: any) {
    console.error('Error fetching scores:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { driverName, score, timeSpent, mistakes } = body;

    if (!driverName || score === undefined || !timeSpent) {
      return NextResponse.json({ success: false, error: 'Missing driver name, score, or time spent' }, { status: 400 });
    }

    const [newScore] = await db.insert(simulatorScores).values({
      driverName,
      score: Number(score),
      timeSpent: Number(timeSpent),
      mistakes: mistakes || 'None',
    }).returning();

    return NextResponse.json({ success: true, data: newScore });
  } catch (error: any) {
    console.error('Error saving score:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
