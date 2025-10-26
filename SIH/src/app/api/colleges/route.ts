import { NextResponse } from "next/server";
import { staticColleges, clientData } from '@/lib/client-data';

export const dynamic = "force-static";
export const revalidate = false;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const state = searchParams.get('state');
    const search = searchParams.get('search');
    
    let colleges = staticColleges;
    
    // Filter by state if provided
    if (state) {
      colleges = colleges.filter(college => 
        college.state.toLowerCase() === state.toLowerCase()
      );
    }
    
    // Filter by search term if provided
    if (search) {
      const searchTerm = search.toLowerCase();
      colleges = colleges.filter(college => 
        college.name.toLowerCase().includes(searchTerm) ||
        college.location.toLowerCase().includes(searchTerm) ||
        college.district.toLowerCase().includes(searchTerm)
      );
    }
    
    return NextResponse.json({ success: true, data: colleges });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch colleges' },
      { status: 500 }
    );
  }
}