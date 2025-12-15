import { TaskRepositoryInterface } from "./TaskRepositoryInterface";
import { prisma } from "@/lib/prisma";

export class TaskRepositoryImpl extends TaskRepositoryInterface {
  async findById(id) {
    return await prisma.task.findUnique({
      where: { id: Number(id) },
    });
  }

  async create(taskData) {
    const { name, dueDate, eventId } = taskData;
    
    return await prisma.task.create({
      data: {
        name,
        due_date: dueDate ? new Date(dueDate) : null,
        is_done: false,
        assignments: eventId ? {
          create: {
            event_id: eventId,
            role: 'MEMBER', // Default role, can be updated later
          }
        } : undefined
      },
    });
  }

  async update(id, taskData) {
    const { name, dueDate } = taskData;
    
    return await prisma.task.update({
      where: { id: Number(id) },
      data: {
        name,
        due_date: dueDate ? new Date(dueDate) : null,
        updated_at: new Date(),
      },
    });
  }

  async delete(id) {
    await prisma.task.delete({
      where: { id: Number(id) },
    });
    return true;
  }

  async findAllByEventId(eventId) {
    return await prisma.task.findMany({
      where: {
        assignments: {
          some: {
            event_id: Number(eventId),
          },
        },
      },
      include: {
        comments: true,
      },
    });
  }

  async markComplete(id, isDone) {
    return await prisma.task.update({
      where: { id: Number(id) },
      data: {
        is_done: isDone,
        updated_at: new Date(),
      },
    });
  }
}