import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { NotificationRepositoryImpl } from "@/domain/notification/repository/NotificationRepositoryImpl";
import { NotificationDTO } from "@/domain/notification/dto/NotificationDTO";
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

    const notificationId = params.id;

    // Check if the notification belongs to the user
    const notification = await prisma.notification.findUnique({
      where: {
        id: Number(notificationId),
        user_id: user.id,
      },
    });
    
    if (!notification) {
      return NextResponse.json(
        { error: "Notification not found or doesn't belong to user" },
        { status: 404 }
      );
    }

    const notificationRepo = new NotificationRepositoryImpl();
    const updatedNotification = await notificationRepo.markRead(notificationId, true);
    const notificationDTO = NotificationDTO.fromEntity(updatedNotification);

    return NextResponse.json(notificationDTO);
  } catch (error) {
    console.error("Mark notification as read error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}