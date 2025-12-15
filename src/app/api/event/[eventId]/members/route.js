import { NextResponse } from "next/server";
import { getCurrentUser, checkUserRoleInEvent } from "@/lib/auth";
import { AssignmentRepositoryImpl } from "@/domain/assignment/repository/AssignmentRepositoryImpl";
import { AssignmentDTO } from "@/domain/assignment/dto/AssignmentDTO";

export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const eventId = params.eventId;

    // Check if user has access to this event
    const userRole = await checkUserRoleInEvent(user.id, eventId);
    if (!userRole) {
      return NextResponse.json(
        { error: "You don't have access to this event" },
        { status: 403 }
      );
    }

    const assignmentRepo = new AssignmentRepositoryImpl();
    const assignments = await assignmentRepo.findByEventId(eventId);
    
    // Convert to DTOs
    const assignmentsDTO = assignments.map(assignment => {
      return {
        id: assignment.id,
        eventId: assignment.event_id,
        userId: assignment.user_id,
        role: assignment.role,
        customRole: assignment.custom_role,
        createdAt: assignment.created_at,
        updatedAt: assignment.updated_at,
        user: {
          id: assignment.user.id,
          name: assignment.user.name,
          email: assignment.user.email,
        }
      };
    });
    
    return NextResponse.json(assignmentsDTO);
  } catch (error) {
    console.error("Get event members error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}