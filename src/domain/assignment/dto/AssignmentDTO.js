export class AssignmentDTO {
  constructor(id, eventId, userId, role, customRole, createdAt, updatedAt) {
    this.id = id;
    this.eventId = eventId;
    this.userId = userId;
    this.role = role;
    this.customRole = customRole;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromEntity(assignment) {
    return new AssignmentDTO(
      assignment.id,
      assignment.event_id,
      assignment.user_id,
      assignment.role,
      assignment.custom_role,
      assignment.created_at,
      assignment.updated_at
    );
  }

  static create(assignmentData) {
    return new AssignmentDTO(
      assignmentData.id,
      assignmentData.eventId,
      assignmentData.userId,
      assignmentData.role,
      assignmentData.customRole || null,
      assignmentData.createdAt || new Date(),
      assignmentData.updatedAt || new Date()
    );
  }
}