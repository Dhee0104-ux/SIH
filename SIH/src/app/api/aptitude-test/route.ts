import { NextResponse } from "next/server";
import { clientData } from '@/lib/client-data';

export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  try {
    const aptitudeTest = clientData.getAptitudeTest();
    return NextResponse.json({ success: true, data: aptitudeTest });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch aptitude test data' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const testData = await request.json();
    
    // Validate required fields
    if (!testData.userId || !testData.score) {
      return NextResponse.json(
        { success: false, error: 'UserId and score are required' },
        { status: 400 }
      );
    }

    const aptitudeTest = {
      id: testData.id || Date.now().toString(),
      userId: testData.userId,
      score: testData.score,
      interests: testData.interests || [],
      strengths: testData.strengths || [],
      personality: testData.personality || [],
      completedAt: new Date().toISOString()
    };

    clientData.saveAptitudeTest(aptitudeTest);
    
    return NextResponse.json({ success: true, data: aptitudeTest });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to save aptitude test data' },
      { status: 500 }
    );
  }
}