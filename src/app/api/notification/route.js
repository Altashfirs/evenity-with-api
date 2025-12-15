import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { NotificationRepositoryImpl } from "@/domain/notification/repository/NotificationRepositoryImpl";
import { NotificationDTO } from "@/domain/notification/dto/NotificationDTO";

export async function GET(request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const notificationRepo = new NotificationRepositoryImpl();
    const notifications = await notificationRepo.findAllByUserId(user.id);

    const notificationsDTO = notifications.map(notification =>
      NotificationDTO.fromEntity(notification)
    );

    return NextResponse.json(notificationsDTO);
  } catch (error) {
    console.error("Get notifications error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}