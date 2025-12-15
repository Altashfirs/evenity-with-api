import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { UserRepositoryImpl } from "@/domain/user/repository/UserRepositoryImpl";
import { UserDTO } from "@/domain/user/dto/UserDTO";

export async function GET(request) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const userRepo = new UserRepositoryImpl();
    const dbUser = await userRepo.findById(user.id);
    
    if (!dbUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const userDTO = UserDTO.fromEntity(dbUser);
    return NextResponse.json(userDTO);
  } catch (error) {
    console.error("Get profile error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const { name, profilePicture } = await request.json();

    // Validate input
    if (!name) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const userRepo = new UserRepositoryImpl();
    const updatedUser = await userRepo.update(user.id, {
      name,
      profilePicture,
    });
    
    const userDTO = UserDTO.fromEntity(updatedUser);
    return NextResponse.json(userDTO);
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}