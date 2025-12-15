import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { CommentRepositoryImpl } from "@/domain/comment/repository/CommentRepositoryImpl";
import { prisma } from "@/lib/prisma";

export async function PUT(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const commentId = params.id;

    // Get the existing comment to check ownership
    const commentRepo = new CommentRepositoryImpl();
    const existingComment = await prisma.taskComment.findUnique({
      where: { id: Number(commentId) },
    });
    
    if (!existingComment) {
      return NextResponse.json(
        { error: "Comment not found" },
        { status: 404 }
      );
    }

    // Check if user is the author of the comment
    if (existingComment.user_id !== user.id) {
      // Or check if user is EO of the event (they can edit any comment)
      // First, find which event the task belongs to
      const assignment = await prisma.assignment.findFirst({
        where: {
          user_id: user.id,
          event: {
            assignments: {
              some: {
                tasks: {
                  some: {
                    comments: {
                      some: {
                        id: Number(commentId)
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });
      
      if (!assignment || assignment.role !== 'EO') {
        return NextResponse.json(
          { error: "Only comment author or EO can edit this comment" },
          { status: 403 }
        );
      }
    }

    const { content } = await request.json();

    // Validate input
    if (!content) {
      return NextResponse.json(
        { error: "Comment content is required" },
        { status: 400 }
      );
    }

    const updatedComment = await commentRepo.update(commentId, {
      content,
    });

    return NextResponse.json(updatedComment);
  } catch (error) {
    console.error("Update comment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const commentId = params.id;

    // Get the existing comment to check ownership
    const commentRepo = new CommentRepositoryImpl();
    const existingComment = await prisma.taskComment.findUnique({
      where: { id: Number(commentId) },
    });
    
    if (!existingComment) {
      return NextResponse.json(
        { error: "Comment not found" },
        { status: 404 }
      );
    }

    // Check if user is the author of the comment
    if (existingComment.user_id !== user.id) {
      // Or check if user is EO of the event (they can delete any comment)
      // First, find which event the task belongs to
      const assignment = await prisma.assignment.findFirst({
        where: {
          user_id: user.id,
          event: {
            assignments: {
              some: {
                tasks: {
                  some: {
                    comments: {
                      some: {
                        id: Number(commentId)
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });
      
      if (!assignment || assignment.role !== 'EO') {
        return NextResponse.json(
          { error: "Only comment author or EO can delete this comment" },
          { status: 403 }
        );
      }
    }

    await commentRepo.delete(commentId);

    return NextResponse.json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Delete comment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}