import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { UserRepositoryImpl } from "@/domain/user/repository/UserRepositoryImpl";
import { UserDTO } from "@/domain/user/dto/UserDTO";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const userRepo = new UserRepositoryImpl();
    const existingUser = await userRepo.findByEmail(email);
    
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const userData = {
      name,
      email,
      password: hashedPassword,
    };

    const user = await userRepo.create(userData);
    const userDTO = UserDTO.fromEntity(user);

    return NextResponse.json(userDTO, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}