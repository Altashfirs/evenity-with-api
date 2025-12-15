import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { EventRepositoryImpl } from "@/domain/event/repository/EventRepositoryImpl";
import { AssignmentRepositoryImpl } from "@/domain/assignment/repository/AssignmentRepositoryImpl";
import { AssignmentDTO } from "@/domain/assignment/dto/AssignmentDTO";

export async function POST(request) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const { uniqueCode } = await request.json();

    // Validate input
    if (!uniqueCode) {
      return NextResponse.json(
        { error: "Unique code is required" },
        { status: 400 }
      );
    }

    const eventRepo = new EventRepositoryImpl();
    const event = await eventRepo.findByUniqueCode(uniqueCode);
    
    if (!event) {
      return NextResponse.json(
        { error: "Event with this code does not exist" },
        { status: 404 }
      );
    }

    // Check if user is already in the event
    const assignmentRepo = new AssignmentRepositoryImpl();
    const existingAssignment = await assignmentRepo.findByUserIdAndEventId(user.id, event.id);
    
    if (existingAssignment) {
      return NextResponse.json(
        { error: "You are already a member of this event" },
        { status: 409 }
      );
    }

    // Create assignment with MEMBER role
    const assignmentData = {
      eventId: event.id,
      userId: user.id,
      role: 'MEMBER',
    };

    const assignment = await assignmentRepo.create(assignmentData);
    const assignmentDTO = AssignmentDTO.fromEntity(assignment);

    // TODO: Send notification to EO about new member
    // This would require creating a notification which we'll implement later

    return NextResponse.json(assignmentDTO, { status: 201 });
  } catch (error) {
    console.error("Join event error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}