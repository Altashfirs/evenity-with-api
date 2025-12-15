import { UserRepositoryImpl } from "../user/repository/UserRepositoryImpl";
import { EventRepositoryImpl } from "../event/repository/EventRepositoryImpl";
import { TaskRepositoryImpl } from "../task/repository/TaskRepositoryImpl";
import { AssignmentRepositoryImpl } from "../assignment/repository/AssignmentRepositoryImpl";
import { NotificationRepositoryImpl } from "../notification/repository/NotificationRepositoryImpl";
import { CommentRepositoryImpl } from "../comment/repository/CommentRepositoryImpl";

class RepositoryFactory {
  static getUserRepository() {
    return new UserRepositoryImpl();
  }

  static getEventRepository() {
    return new EventRepositoryImpl();
  }

  static getTaskRepository() {
    return new TaskRepositoryImpl();
  }

  static getAssignmentRepository() {
    return new AssignmentRepositoryImpl();
  }

  static getNotificationRepository() {
    return new NotificationRepositoryImpl();
  }

  static getCommentRepository() {
    return new CommentRepositoryImpl();
  }
}

export default RepositoryFactory;