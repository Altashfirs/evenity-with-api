export class CommentDTO {
  constructor(id, userId, taskId, content, createdAt, updatedAt) {
    this.id = id;
    this.userId = userId;
    this.taskId = taskId;
    this.content = content;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromEntity(comment) {
    return new CommentDTO(
      comment.id,
      comment.user_id,
      comment.task_id,
      comment.content,
      comment.created_at,
      comment.updated_at
    );
  }

  static create(commentData) {
    return new CommentDTO(
      commentData.id,
      commentData.userId,
      commentData.taskId,
      commentData.content,
      commentData.createdAt || new Date(),
      commentData.updatedAt || new Date()
    );
  }
}