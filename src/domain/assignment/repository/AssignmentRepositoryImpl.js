import { AssignmentRepositoryInterface } from "./AssignmentRepositoryInterface";
import { prisma } from "@/lib/prisma";

export class AssignmentRepositoryImpl extends AssignmentRepositoryInterface {
  async findById(id) {
    return await prisma.assignment.findUnique({
      where: { id: Number(id) },
      include: {
        user: true,
        event: true,
      },
    });
  }

  async findByEventId(eventId) {
    return await prisma.assignment.findMany({
      where: { event_id: Number(eventId) },
      include: {
        user: true,
      },
    });
  }

  async findByUserId(userId) {
    return await prisma.assignment.findMany({
      where: { user_id: Number(userId) },
    });
  }

  async findByUserIdAndEventId(userId, eventId) {
    return await prisma.assignment.findFirst({
      where: {
        user_id: Number(userId),
        event_id: Number(eventId),
      },
    });
  }

  async create(assignmentData) {
    const { eventId, userId, role, customRole } = assignmentData;

    return await prisma.assignment.create({
      data: {
        event_id: eventId,
        user_id: userId,
        role: role || 'MEMBER',
        custom_role: customRole || null,
      },
    });
  }

  async update(id, assignmentData) {
    const { role, customRole } = assignmentData;

    return await prisma.assignment.update({
      where: { id: Number(id) },
      data: {
        role,
        custom_role: customRole,
        updated_at: new Date(),
      },
    });
  }

  async delete(id) {
    await prisma.assignment.delete({
      where: { id: Number(id) },
    });
    return true;
  }

  async userHasEventAccess(userId, eventId) {
    const assignment = await prisma.assignment.findFirst({
      where: {
        user_id: Number(userId),
        event_id: Number(eventId),
      },
    });

    return !!assignment;
  }
}