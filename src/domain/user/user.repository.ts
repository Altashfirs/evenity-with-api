import { UserDTO, CreateUserDTO } from "./user.dto"

interface UserRepository {
  getAll(): Promise<Array<UserDTO>>
  getByEmail(email: string): Promise<UserDTO | null>
  getById(id: string): Promise<UserDTO | null>
  createUser(createUserDto: CreateUserDTO): Promise<UserDTO>
  deleteUserById(id: string): Promise<string | null>
}
