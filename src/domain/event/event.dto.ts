export type CreateEventDTO = {
  name: string,
  description: string | null
}

export type EventDTO = {
  id: string,
  uniqueCode: string,
  name: string,
  description: string | null,
  createdAt: Date,
  updatedAt: Date
}
