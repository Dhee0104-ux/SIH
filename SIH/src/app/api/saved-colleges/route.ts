import { NextResponse } from "next/server";
import { clientData, staticColleges } from '@/lib/client-data';

export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  try {
    const savedCollegeIds = clientData.getSavedColleges();
    const savedColleges = staticColleges.filter(college => 
      savedCollegeIds.includes(college.id)
    );
    
    return NextResponse.json({ success: true, data: savedColleges });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch saved colleges' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { collegeId } = await request.json();
    
    if (!collegeId) {
      return NextResponse.json(
        { success: false, error: 'College ID is required' },
        { status: 400 }
      );
    }

    clientData.saveCollege(collegeId);
    
    return NextResponse.json({ success: true, message: 'College saved successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to save college' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const collegeId = searchParams.get('collegeId');
    
    if (!collegeId) {
      return NextResponse.json(
        { success: false, error: 'College ID is required' },
        { status: 400 }
      );
    }

    clientData.unsaveCollege(collegeId);
    
    return NextResponse.json({ success: true, message: 'College removed from saved list' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to remove saved college' },
      { status: 500 }
    );
  }
}