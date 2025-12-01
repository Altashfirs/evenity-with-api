"use server"

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

const delay = (ms: any) => new Promise(resolve => setTimeout(resolve, ms));

export async function registerAction(prevState: any, formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  if (name.length === 0 || email.length === 0 || password.length === 0) {
    return {
      status: false,
      message: "Input cannot be blank"
    }
  }

  const hashedPassword = bcrypt.hashSync(password as string, 10);

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  redirect("/auth/login")
}
