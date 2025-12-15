export class UserRepositoryInterface {
  /**
   * Find user by ID
   * @param {number} id
   * @returns {Promise<Object>} User entity
   */
  async findById(id) {
    throw new Error("Method findById not implemented");
  }

  /**
   * Find user by email
   * @param {string} email
   * @returns {Promise<Object>} User entity
   */
  async findByEmail(email) {
    throw new Error("Method findByEmail not implemented");
  }

  /**
   * Create a new user
   * @param {Object} userData
   * @returns {Promise<Object>} Created user entity
   */
  async create(userData) {
    throw new Error("Method create not implemented");
  }

  /**
   * Update user profile
   * @param {number} id
   * @param {Object} userData
   * @returns {Promise<Object>} Updated user entity
   */
  async update(id, userData) {
    throw new Error("Method update not implemented");
  }

  /**
   * Delete user
   * @param {number} id
   * @returns {Promise<boolean>} Success status
   */
  async delete(id) {
    throw new Error("Method delete not implemented");
  }
}