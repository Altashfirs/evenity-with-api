import { auth } from "@/auth";

export async function getCurrentUser() {
  const session = await auth();

  if (!session || !session.user) {
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
  };
}

export async function requireAuth() {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Authentication required");
  }

  return user;
}

export async function checkUserRoleInEvent(userId, eventId) {
  const { AssignmentRepositoryImpl } = await import("@/domain/assignment/repository/AssignmentRepositoryImpl");
  const assignmentRepo = new AssignmentRepositoryImpl();

  // Find assignment by user ID and event ID
  const assignment = await assignmentRepo.findByUserIdAndEventId(userId, Number(eventId));
  if (!assignment) {
    return null;
  }

  return assignment.role;
}