import { NextResponse } from "next/server";
import { clientData } from '@/lib/client-data';

export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  try {
    const user = clientData.getUser();
    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user data' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const userData = await request.json();
    
    // Validate required fields
    if (!userData.email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    const user = {
      id: userData.id || Date.now().toString(),
      email: userData.email,
      name: userData.name || '',
      age: userData.age || null,
      gender: userData.gender || '',
      class: userData.class || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    clientData.saveUser(user);
    
    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to save user data' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const updates = await request.json();
    const updatedUser = clientData.updateUser(updates);
    
    if (!updatedUser) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updatedUser });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update user data' },
      { status: 500 }
    );
  }
}