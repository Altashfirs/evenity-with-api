"use server"

import { EventFactory } from "@/domain/event/event.repository";
import { EventDTO } from "@/domain/event/event.dto";

const delay = (ms: any) => new Promise(resolve => setTimeout(resolve, ms));

export async function createEvent(prevState: any, formData: FormData) {
  const eventRepository = EventFactory.getInstance()

  try {
    const name = formData.get("name");
    const description = formData.get("description");

    await eventRepository.createEvent({
      name,
      description
    })

    return {
      status: true,
      message: ""
    }
  } catch (error) {
    return {
      status: false,
      message: error.message
    }
  }
}

export async function getEvents(): Promise<Array<EventDTO>> {
  try {
    const eventRepository = EventFactory.getInstance()

    return await eventRepository.getAllEvent()
  } catch (error) {
    throw (error)
  }
}
