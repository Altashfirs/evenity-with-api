import { EventRepositoryInterface } from "./EventRepositoryInterface";
import { prisma } from "@/lib/prisma";

export class EventRepositoryImpl extends EventRepositoryInterface {
  async findById(id) {
    return await prisma.event.findUnique({
      where: { id: Number(id) },
    });
  }

  async findByUniqueCode(uniqueCode) {
    return await prisma.event.findUnique({
      where: { unique_code: uniqueCode },
    });
  }

  async create(eventData) {
    const { name, description } = eventData;
    
    // Generate unique code (16 characters hex)
    const uniqueCode = Array.from({ length: 16 }, () => 
      Math.floor(Math.random() * 36).toString(36)
    ).join('');

    return await prisma.event.create({
      data: {
        unique_code: uniqueCode,
        name,
        description: description || null,
      },
    });
  }

  async update(id, eventData) {
    const { name, description } = eventData;
    
    return await prisma.event.update({
      where: { id: Number(id) },
      data: {
        name,
        description,
        updated_at: new Date(),
      },
    });
  }

  async delete(id) {
    await prisma.event.delete({
      where: { id: Number(id) },
    });
    return true;
  }

  async findAllByUserId(userId) {
    return await prisma.event.findMany({
      where: {
        assignments: {
          some: {
            user_id: Number(userId),
          },
        },
      },
    });
  }
}