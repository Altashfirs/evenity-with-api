import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { EventRepositoryImpl } from "@/domain/event/repository/EventRepositoryImpl";
import { EventDTO } from "@/domain/event/dto/EventDTO";

export async function GET(request) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const eventRepo = new EventRepositoryImpl();
    const events = await eventRepo.findAllByUserId(user.id);
    
    const eventsDTO = events.map(event => EventDTO.fromEntity(event));
    return NextResponse.json(eventsDTO);
  } catch (error) {
    console.error("Get events error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const { name, description } = await request.json();

    // Validate input
    if (!name) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const eventRepo = new EventRepositoryImpl();
    const eventData = {
      name,
      description,
    };

    const event = await eventRepo.create(eventData);
    
    // Assign the creator as EO (Event Organizer)
    const assignmentRepo = await import("@/domain/assignment/repository/AssignmentRepositoryImpl");
    const assignmentRepository = new assignmentRepo.AssignmentRepositoryImpl();
    
    await assignmentRepository.create({
      eventId: event.id,
      userId: user.id,
      role: 'EO', // Event Organizer
    });

    const eventDTO = EventDTO.fromEntity(event);
    return NextResponse.json(eventDTO, { status: 201 });
  } catch (error) {
    console.error("Create event error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}