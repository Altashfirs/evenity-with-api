export type UserDTO = {
  id: string,
  name: string,
  email: string,
  profilePicture: string | null,
  createdAt: Date,
  updatedAt: Date
}

export type CreateUserDTO = {
  name: string,
  email: string,
  profilePicture: string | null,
  rawPassword: string
}
