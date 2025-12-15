import { UserRepositoryInterface } from "./UserRepositoryInterface";
import { prisma } from "@/lib/prisma";

export class UserRepositoryImpl extends UserRepositoryInterface {
  async findById(id) {
    return await prisma.user.findUnique({
      where: { id: Number(id) },
    });
  }

  async findByEmail(email) {
    return await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });
  }

  async create(userData) {
    const { name, email, password, profilePicture } = userData;
    
    return await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password,
        profile_picture: profilePicture || null,
      },
    });
  }

  async update(id, userData) {
    const { name, profilePicture } = userData;
    
    return await prisma.user.update({
      where: { id: Number(id) },
      data: {
        name,
        profile_picture: profilePicture,
        updated_at: new Date(),
      },
    });
  }

  async delete(id) {
    await prisma.user.delete({
      where: { id: Number(id) },
    });
    return true;
  }
}