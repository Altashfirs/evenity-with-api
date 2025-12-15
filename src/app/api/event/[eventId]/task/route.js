import { NextResponse } from "next/server";
import { getCurrentUser, checkUserRoleInEvent } from "@/lib/auth";
import { TaskRepositoryImpl } from "@/domain/task/repository/TaskRepositoryImpl";
import { TaskDTO } from "@/domain/task/dto/TaskDTO";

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

    const taskRepo = new TaskRepositoryImpl();
    const tasks = await taskRepo.findAllByEventId(eventId);
    
    const tasksDTO = tasks.map(task => TaskDTO.fromEntity(task));
    return NextResponse.json(tasksDTO);
  } catch (error) {
    console.error("Get tasks error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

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

    // Check if user has permission to create tasks (EO or ADMIN/Inti)
    const userRole = await checkUserRoleInEvent(user.id, eventId);
    if (userRole !== 'EO' && userRole !== 'ADMIN') {
      return NextResponse.json(
        { error: "Only EO and Inti can create tasks" },
        { status: 403 }
      );
    }

    const { name, dueDate } = await request.json();

    // Validate input
    if (!name) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const taskRepo = new TaskRepositoryImpl();
    const taskData = {
      name,
      dueDate,
      eventId, // This links the task to the event via assignment
    };

    const task = await taskRepo.create(taskData);
    const taskDTO = TaskDTO.fromEntity(task);

    return NextResponse.json(taskDTO, { status: 201 });
  } catch (error) {
    console.error("Create task error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}