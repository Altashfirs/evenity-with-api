export class TaskDTO {
  constructor(id, name, isDone, dueDate, createdAt, updatedAt) {
    this.id = id;
    this.name = name;
    this.isDone = isDone;
    this.dueDate = dueDate;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromEntity(task) {
    return new TaskDTO(
      task.id,
      task.name,
      task.is_done,
      task.due_date,
      task.created_at,
      task.updated_at
    );
  }

  static create(taskData) {
    return new TaskDTO(
      taskData.id,
      taskData.name,
      taskData.isDone || false,
      taskData.dueDate || null,
      taskData.createdAt || new Date(),
      taskData.updatedAt || new Date()
    );
  }
}