import { NextResponse } from "next/server";
import { getCurrentUser, checkUserRoleInEvent } from "@/lib/auth";
import { AssignmentRepositoryImpl } from "@/domain/assignment/repository/AssignmentRepositoryImpl";
import { prisma } from "@/lib/prisma";

export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const assignmentId = params.id;

    // Get the assignment to find which event it belongs to
    const assignmentRepo = new AssignmentRepositoryImpl();
    const assignment = await assignmentRepo.findById(assignmentId);
    
    if (!assignment) {
      return NextResponse.json(
        { error: "Assignment not found" },
        { status: 404 }
      );
    }

    // Check if the current user is EO of the event (only EO can remove members)
    const userRole = await checkUserRoleInEvent(user.id, assignment.event_id);
    if (userRole !== 'EO') {
      return NextResponse.json(
        { error: "Only EO can remove members from event" },
        { status: 403 }
      );
    }

    // Prevent EO from removing themselves
    if (assignment.user_id === user.id) {
      return NextResponse.json(
        { error: "EO cannot remove themselves from the event" },
        { status: 400 }
      );
    }

    // Delete the assignment
    await assignmentRepo.delete(assignmentId);

    return NextResponse.json({ message: "Member removed successfully" });
  } catch (error) {
    console.error("Remove member error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const assignmentId = params.id;

    // Get the assignment to find which event it belongs to
    const assignmentRepo = new AssignmentRepositoryImpl();
    const assignment = await assignmentRepo.findById(assignmentId);
    
    if (!assignment) {
      return NextResponse.json(
        { error: "Assignment not found" },
        { status: 404 }
      );
    }

    // Check if the current user is EO of the event (only EO can update roles)
    const userRole = await checkUserRoleInEvent(user.id, assignment.event_id);
    if (userRole !== 'EO') {
      return NextResponse.json(
        { error: "Only EO can update member roles" },
        { status: 403 }
      );
    }

    const { role } = await request.json();

    // Validate role
    if (!['EO', 'ADMIN', 'MEMBER'].includes(role)) {
      return NextResponse.json(
        { error: "Invalid role. Must be EO, ADMIN, or MEMBER" },
        { status: 400 }
      );
    }

    // Prevent EO from changing their own role to something else
    if (assignment.user_id === user.id && role !== 'EO') {
      return NextResponse.json(
        { error: "EO cannot change their own role" },
        { status: 400 }
      );
    }

    // Update the assignment role
    const updatedAssignment = await assignmentRepo.update(assignmentId, {
      role,
    });

    return NextResponse.json(updatedAssignment);
  } catch (error) {
    console.error("Update member role error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}