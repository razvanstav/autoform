import { NextRequest, NextResponse } from 'next/server';
import { getStats, incrementCitizensHelped, incrementFormsGenerated } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
  try {
    const stats = await getStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { citizensHelped: 127, formsGenerated: 214, lastUpdated: new Date().toISOString() },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Require authenticated operator session to prevent spam
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Acces neautorizat. Doar operatorul autentificat poate actualiza statisticile.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { action, count = 1 } = body;

    let updatedStats;
    if (action === 'incrementCitizens') {
      updatedStats = await incrementCitizensHelped(count);
    } else if (action === 'incrementForms') {
      updatedStats = await incrementFormsGenerated(count);
    } else {
      return NextResponse.json({ success: false, message: 'Acțiune invalidă.' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      stats: updatedStats,
    });
  } catch (error) {
    console.error('Error updating stats:', error);
    return NextResponse.json({ success: false, message: 'Eroare la actualizarea statisticilor.' }, { status: 500 });
  }
}
