import { CommentRepositoryInterface } from "./CommentRepositoryInterface";
import { prisma } from "@/lib/prisma";

export class CommentRepositoryImpl extends CommentRepositoryInterface {
  async findById(id) {
    return await prisma.taskComment.findUnique({
      where: { id: Number(id) },
      include: {
        user: true,
      },
    });
  }

  async create(commentData) {
    const { userId, taskId, content } = commentData;
    
    return await prisma.taskComment.create({
      data: {
        user_id: userId,
        task_id: taskId,
        content,
      },
      include: {
        user: true,
      },
    });
  }

  async update(id, commentData) {
    const { content } = commentData;
    
    return await prisma.taskComment.update({
      where: { id: Number(id) },
      data: {
        content,
        updated_at: new Date(),
      },
    });
  }

  async delete(id) {
    await prisma.taskComment.delete({
      where: { id: Number(id) },
    });
    return true;
  }

  async findAllByTaskId(taskId) {
    return await prisma.taskComment.findMany({
      where: { task_id: Number(taskId) },
      include: {
        user: true,
      },
      orderBy: {
        created_at: 'asc',
      },
    });
  }
}