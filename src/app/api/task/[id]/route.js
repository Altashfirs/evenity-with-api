import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { TaskRepositoryImpl } from "@/domain/task/repository/TaskRepositoryImpl";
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

    const taskId = params.id;

    // First, get the task to identify which event it belongs to
    const taskRepo = new TaskRepositoryImpl();
    const task = await taskRepo.findById(taskId);
    
    if (!task) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    // Check if user is EO or ADMIN for the event associated with this task
    // We need to find the event through assignments
    const assignment = await prisma.assignment.findFirst({
      where: {
        user_id: user.id,
        event: {
          assignments: {
            some: {
              tasks: {
                some: {
                  id: Number(taskId)
                }
              }
            }
          }
        }
      }
    });
    
    if (!assignment) {
      return NextResponse.json(
        { error: "You don't have permission to access this task" },
        { status: 403 }
      );
    }
    
    // Only EO and ADMIN (Inti) can delete tasks
    if (assignment.role !== 'EO' && assignment.role !== 'ADMIN') {
      return NextResponse.json(
        { error: "Only EO and Inti can delete tasks" },
        { status: 403 }
      );
    }

    // Delete the task
    await taskRepo.delete(taskId);

    return NextResponse.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Delete task error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}