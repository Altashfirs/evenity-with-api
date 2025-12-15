import { NotificationRepositoryInterface } from "./NotificationRepositoryInterface";
import { prisma } from "@/lib/prisma";

export class NotificationRepositoryImpl extends NotificationRepositoryInterface {
  async findById(id) {
    return await prisma.notification.findUnique({
      where: { id: Number(id) },
    });
  }

  async create(notificationData) {
    const { userId, subject, body } = notificationData;
    
    return await prisma.notification.create({
      data: {
        user_id: userId,
        subject,
        body,
        is_read: false,
      },
    });
  }

  async update(id, notificationData) {
    const { subject, body } = notificationData;
    
    return await prisma.notification.update({
      where: { id: Number(id) },
      data: {
        subject,
        body,
        updated_at: new Date(),
      },
    });
  }

  async delete(id) {
    await prisma.notification.delete({
      where: { id: Number(id) },
    });
    return true;
  }

  async findAllByUserId(userId) {
    return await prisma.notification.findMany({
      where: { user_id: Number(userId) },
      orderBy: {
        created_at: 'desc',
      },
    });
  }

  async markRead(id, isRead) {
    return await prisma.notification.update({
      where: { id: Number(id) },
      data: {
        is_read: isRead,
        updated_at: new Date(),
      },
    });
  }

  async markAllRead(userId) {
    await prisma.notification.updateMany({
      where: { user_id: Number(userId) },
      data: {
        is_read: true,
        updated_at: new Date(),
      },
    });
    return true;
  }
}