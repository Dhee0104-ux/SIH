import { NextResponse } from "next/server";
import { clientData } from '@/lib/client-data';

export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  try {
    const events = clientData.getTimelineEvents();
    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch timeline events' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const eventData = await request.json();
    
    // Validate required fields
    if (!eventData.userId || !eventData.title || !eventData.date) {
      return NextResponse.json(
        { success: false, error: 'UserId, title, and date are required' },
        { status: 400 }
      );
    }

    const event = {
      id: eventData.id || Date.now().toString(),
      userId: eventData.userId,
      title: eventData.title,
      description: eventData.description || '',
      date: eventData.date,
      category: eventData.category || 'general',
      isNotified: eventData.isNotified || false,
      createdAt: new Date().toISOString()
    };

    clientData.saveTimelineEvent(event);
    
    return NextResponse.json({ success: true, data: event });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to save timeline event' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...updates } = await request.json();
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Event ID is required' },
        { status: 400 }
      );
    }

    clientData.updateTimelineEvent(id, updates);
    
    return NextResponse.json({ success: true, message: 'Event updated successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update timeline event' },
      { status: 500 }
    );
  }
}