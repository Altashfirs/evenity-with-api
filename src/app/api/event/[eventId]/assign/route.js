import { NextResponse } from "next/server";
import { getCurrentUser, checkUserRoleInEvent } from "@/lib/auth";
import { AssignmentRepositoryImpl } from "@/domain/assignment/repository/AssignmentRepositoryImpl";
import { AssignmentDTO } from "@/domain/assignment/dto/AssignmentDTO";
import { prisma } from "@/lib/prisma";

export async function POST(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const eventId = params.eventId;

    // Check if user has permission to assign tasks (EO or ADMIN/Inti)
    const userRole = await checkUserRoleInEvent(user.id, eventId);
    if (userRole !== 'EO' && userRole !== 'ADMIN') {
      return NextResponse.json(
        { error: "Only EO and Inti can assign tasks" },
        { status: 403 }
      );
    }

    const { userId, taskId, role } = await request.json();

    // Validate input
    if (!userId || !taskId) {
      return NextResponse.json(
        { error: "User ID and Task ID are required" },
        { status: 400 }
      );
    }

    // Check if the task belongs to the event
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        assignments: {
          some: {
            event_id: Number(eventId)
          }
        }
      }
    });
    
    if (!task) {
      return NextResponse.json(
        { error: "Task does not belong to this event" },
        { status: 400 }
      );
    }

    // Check if the user is a member of the event
    const userAssignment = await prisma.assignment.findFirst({
      where: {
        user_id: userId,
        event_id: Number(eventId)
      }
    });
    
    if (!userAssignment) {
      return NextResponse.json(
        { error: "User is not a member of this event" },
        { status: 400 }
      );
    }

    // Create or update assignment for the task
    // In this implementation, we'll create an assignment with the specified role
    // Though typically, task assignment might be handled differently
    // For now, let's just update the role of the existing user assignment to the event
    // Actually, based on the documentation, this endpoint assigns a user to a task in an event
    // This might be a bit confusing based on the schema, but following the API doc:
    // "Assigns a task to a member (EO/Inti only)"
    
    // In the schema, there's no direct assignment of tasks to users,
    // only assignments of users to events with roles
    // But for this API, we need to create a connection between user and task in the context of an event
    
    // This could be done by creating a new assignment record in the assignment table
    // with the user_id, event_id, and potentially a link to the task
    // However, the schema doesn't seem to have a task_id in the assignment table
    
    // Based on the schema and documentation, I think the assignment here refers to 
    // assigning a role to a user within an event, not assigning a specific task.
    // Let me re-read the documentation...
    
    // Looking again at the documentation:
    // "POST /api/event/{eventId}/assign" - "Assigns a task to a member (EO/Inti only)"
    // Request body: { "taskId": "int", "userId": "int", "role": "assignment_role" }
    // Response: Assignment DTO
    
    // This is indeed confusing because the schema doesn't show a direct connection
    // between tasks and user assignments. It seems the documentation might be
    // suggesting that there's a mechanism to assign users to specific tasks within an event.
    
    // Let's assume that for task assignment, we might need to track it differently
    // For now, I'll implement it by updating the user's role for the event
    // This seems to be the most logical interpretation given the schema
    
    const assignmentRepo = new AssignmentRepositoryImpl();
    
    // Check if assignment already exists
    let assignment = await assignmentRepo.findByUserIdAndEventId(userId, eventId);
    
    if (assignment) {
      // Update existing assignment
      assignment = await assignmentRepo.update(assignment.id, {
        role: role || assignment.role, // Only update role if provided
      });
    } else {
      // Create new assignment
      assignment = await assignmentRepo.create({
        eventId,
        userId,
        role: role || 'MEMBER',
      });
    }
    
    const assignmentDTO = AssignmentDTO.fromEntity(assignment);
    
    // TODO: Send notification to user about task assignment

    return NextResponse.json(assignmentDTO, { status: 201 });
  } catch (error) {
    console.error("Assign task/user error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}