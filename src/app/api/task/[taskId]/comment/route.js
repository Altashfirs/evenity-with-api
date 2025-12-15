import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { CommentRepositoryImpl } from "@/domain/comment/repository/CommentRepositoryImpl";
import { CommentDTO } from "@/domain/comment/dto/CommentDTO";
import { prisma } from "@/lib/prisma";

export async function GET(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const taskId = params.taskId;

    // Check if user has access to the task through event assignment
    const assignment = await prisma.assignment.findFirst({
      where: {
        user_id: user.id,
        event: {
          assignments: {
            some: {
              tasks: {
                some: {
                  id: Number(taskId)
                }
              }
            }
          }
        }
      }
    });
    
    if (!assignment) {
      return NextResponse.json(
        { error: "You don't have access to this task" },
        { status: 403 }
      );
    }

    const commentRepo = new CommentRepositoryImpl();
    const comments = await commentRepo.findAllByTaskId(taskId);
    
    const commentsDTO = comments.map(comment => 
      CommentDTO.fromEntity(comment)
    );
    
    return NextResponse.json(commentsDTO);
  } catch (error) {
    console.error("Get task comments error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const taskId = params.taskId;

    // Check if user has access to the task through event assignment
    const assignment = await prisma.assignment.findFirst({
      where: {
        user_id: user.id,
        event: {
          assignments: {
            some: {
              tasks: {
                some: {
                  id: Number(taskId)
                }
              }
            }
          }
        }
      }
    });
    
    if (!assignment) {
      return NextResponse.json(
        { error: "You don't have access to this task" },
        { status: 403 }
      );
    }

    const { content } = await request.json();

    // Validate input
    if (!content) {
      return NextResponse.json(
        { error: "Comment content is required" },
        { status: 400 }
      );
    }

    const commentRepo = new CommentRepositoryImpl();
    const commentData = {
      userId: user.id,
      taskId,
      content,
    };

    const comment = await commentRepo.create(commentData);
    const commentDTO = CommentDTO.fromEntity(comment);

    return NextResponse.json(commentDTO, { status: 201 });
  } catch (error) {
    console.error("Create comment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}