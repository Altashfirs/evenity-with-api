export class CommentRepositoryInterface {
  /**
   * Find comment by ID
   * @param {number} id
   * @returns {Promise<Object>} Comment entity
   */
  async findById(id) {
    throw new Error("Method findById not implemented");
  }

  /**
   * Create a new comment
   * @param {Object} commentData
   * @returns {Promise<Object>} Created comment entity
   */
  async create(commentData) {
    throw new Error("Method create not implemented");
  }

  /**
   * Update comment
   * @param {number} id
   * @param {Object} commentData
   * @returns {Promise<Object>} Updated comment entity
   */
  async update(id, commentData) {
    throw new Error("Method update not implemented");
  }

  /**
   * Delete comment
   * @param {number} id
   * @returns {Promise<boolean>} Success status
   */
  async delete(id) {
    throw new Error("Method delete not implemented");
  }

  /**
   * Get all comments for a task
   * @param {number} taskId
   * @returns {Promise<Array>} Array of comments
   */
  async findAllByTaskId(taskId) {
    throw new Error("Method findAllByTaskId not implemented");
  }
}