export class UserDTO {
  constructor(id, name, email, profilePicture, createdAt, updatedAt) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.profilePicture = profilePicture;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static fromEntity(user) {
    return new UserDTO(
      user.id,
      user.name,
      user.email,
      user.profile_picture,
      user.created_at,
      user.updated_at
    );
  }

  static create(userData) {
    return new UserDTO(
      userData.id,
      userData.name,
      userData.email,
      userData.profilePicture || null,
      userData.createdAt || new Date(),
      userData.updatedAt || new Date()
    );
  }
}