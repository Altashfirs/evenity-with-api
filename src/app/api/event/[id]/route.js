import { NextResponse } from "next/server";
import { getCurrentUser, checkUserRoleInEvent } from "@/lib/auth";
import { EventRepositoryImpl } from "@/domain/event/repository/EventRepositoryImpl";
import { EventDTO } from "@/domain/event/dto/EventDTO";

export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const eventId = params.id;

    // Check if user has access to this event
    const userRole = await checkUserRoleInEvent(user.id, eventId);
    if (!userRole) {
      return NextResponse.json(
        { error: "You don't have access to this event" },
        { status: 403 }
      );
    }

    const eventRepo = new EventRepositoryImpl();
    const event = await eventRepo.findById(eventId);
    
    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    const eventDTO = EventDTO.fromEntity(event);
    return NextResponse.json(eventDTO);
  } catch (error) {
    console.error("Get event error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const eventId = params.id;

    // Check if user is EO (Event Organizer) for this event
    const userRole = await checkUserRoleInEvent(user.id, eventId);
    if (userRole !== 'EO') {
      return NextResponse.json(
        { error: "Only EO can delete an event" },
        { status: 403 }
      );
    }

    const eventRepo = new EventRepositoryImpl();
    
    // Delete the event
    await eventRepo.delete(eventId);

    return NextResponse.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("Delete event error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}