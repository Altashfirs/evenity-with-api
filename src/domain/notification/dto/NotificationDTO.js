export class NotificationDTO {
  constructor(id, userId, subject, body, isRead, createdAt, updatedAt) {
    this.id = id;
    this.userId = userId;
    this.subject = subject;
    this.body = body;
    this.isRead = isRead;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromEntity(notification) {
    return new NotificationDTO(
      notification.id,
      notification.user_id,
      notification.subject,
      notification.body,
      notification.is_read,
      notification.created_at,
      notification.updated_at
    );
  }

  static create(notificationData) {
    return new NotificationDTO(
      notificationData.id,
      notificationData.userId,
      notificationData.subject,
      notificationData.body,
      notificationData.isRead || false,
      notificationData.createdAt || new Date(),
      notificationData.updatedAt || new Date()
    );
  }
}