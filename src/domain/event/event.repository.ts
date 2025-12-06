import { prisma } from "@/lib/prisma"
import { CreateEventDTO, EventDTO } from "./event.dto"
import crypto from "crypto"

export interface EventRepository {
  createEvent(createEventDto: CreateEventDTO): Promise<EventDTO>
  getAllEvent(): Promise<Array<EventDTO>>
}

export class EventRepositoryImpl implements EventRepository {
  async createEvent(createEventDto: CreateEventDTO): Promise<EventDTO> {
    const event = await prisma.event.create({
      data: {
        name: createEventDto.name,
        description: createEventDto.description,
        unique_code: crypto.randomBytes(16).toString("hex").slice(0, 16)
      }
    })

    return {
      id: event.id.toString(),
      uniqueCode: event.unique_code,
      name: event.name,
      description: event.description,
      createdAt: new Date(event.created_at),
      updatedAt: new Date(event.updated_at)
    }
  }

  async getAllEvent(): Promise<Array<EventDTO>> {
    const events = await prisma.event.findMany()

    const eventsMapped = events.map(event => {
      return {
        id: event.id.toString(),
        uniqueCode: event.unique_code,
        name: event.name,
        description: event.description,
        createdAt: new Date(event.created_at),
        updatedAt: new Date(event.updated_at)
      }
    })

    return eventsMapped
  }
}

export class EventFactory {
  private static instance: EventRepository;

  static getInstance() {
    if (!this.instance) {
      this.instance = new EventRepositoryImpl();
    }
    return this.instance;
  }
}
