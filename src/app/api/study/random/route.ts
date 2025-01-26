import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { questions } from "@/server/db/schema";
import { eq, sql } from "drizzle-orm";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  if (!type || !['math', 'english'].includes(type)) {
    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  }

  try {
    const randomQuestion = await db.select()
      .from(questions)
      .where(eq(questions.qtype, type as any))
      .orderBy(sql`RAND()`)
      .limit(1);

    if (!randomQuestion.length) {
      return NextResponse.json({ error: 'No questions found' }, { status: 404 });
    }

    return NextResponse.json(randomQuestion[0]);
  } catch (error) {
    console.error('Failed to fetch random question:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
