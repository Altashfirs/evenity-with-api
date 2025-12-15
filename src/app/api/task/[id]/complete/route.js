import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { TaskRepositoryImpl } from "@/domain/task/repository/TaskRepositoryImpl";
import { TaskDTO } from "@/domain/task/dto/TaskDTO";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const taskId = params.id;

    // First get the task
    const taskRepo = new TaskRepositoryImpl();
    const task = await taskRepo.findById(taskId);

    if (!task) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    // Check if the user has access to this task through assignments
    // Find if the user is assigned to an event that has this task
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
        { error: "You don't have access to this task" },
        { status: 403 }
      );
    }

    // Mark the task as completed (isDone = true)
    const updatedTask = await taskRepo.markComplete(taskId, true);
    const taskDTO = TaskDTO.fromEntity(updatedTask);

    // TODO: Create notification for EO about task completion

    return NextResponse.json(taskDTO);
  } catch (error) {
    console.error("Update task completion error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}