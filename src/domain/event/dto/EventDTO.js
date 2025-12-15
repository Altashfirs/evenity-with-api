export class EventDTO {
  constructor(id, uniqueCode, name, description, createdAt, updatedAt) {
    this.id = id;
    this.uniqueCode = uniqueCode;
    this.name = name;
    this.description = description;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromEntity(event) {
    return new EventDTO(
      event.id,
      event.unique_code,
      event.name,
      event.description,
      event.created_at,
      event.updated_at
    );
  }

  static create(eventData) {
    return new EventDTO(
      eventData.id,
      eventData.uniqueCode,
      eventData.name,
      eventData.description || null,
      eventData.createdAt || new Date(),
      eventData.updatedAt || new Date()
    );
  }
}