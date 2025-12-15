import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { NotificationRepositoryImpl } from "@/domain/notification/repository/NotificationRepositoryImpl";

export async function PUT(request) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const notificationRepo = new NotificationRepositoryImpl();
    await notificationRepo.markAllRead(user.id);

    return NextResponse.json({ message: "All notifications marked as read" });
  } catch (error) {
    console.error("Mark all notifications as read error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}