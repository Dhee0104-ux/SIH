import { NextResponse } from "next/server";
import { staticCourses } from '@/lib/client-data';

export const dynamic = "force-static";
export const revalidate = false;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const stream = searchParams.get('stream');
    
    let courses = staticCourses;
    
    // Filter by stream if provided
    if (stream) {
      courses = courses.filter(course => 
        course.stream.toLowerCase() === stream.toLowerCase()
      );
    }
    
    return NextResponse.json({ success: true, data: courses });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch courses' },
      { status: 500 }
    );
  }
}