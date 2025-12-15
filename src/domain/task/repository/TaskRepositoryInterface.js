export class TaskRepositoryInterface {
  /**
   * Find task by ID
   * @param {number} id
   * @returns {Promise<Object>} Task entity
   */
  async findById(id) {
    throw new Error("Method findById not implemented");
  }

  /**
   * Create a new task
   * @param {Object} taskData
   * @returns {Promise<Object>} Created task entity
   */
  async create(taskData) {
    throw new Error("Method create not implemented");
  }

  /**
   * Update task
   * @param {number} id
   * @param {Object} taskData
   * @returns {Promise<Object>} Updated task entity
   */
  async update(id, taskData) {
    throw new Error("Method update not implemented");
  }

  /**
   * Delete task
   * @param {number} id
   * @returns {Promise<boolean>} Success status
   */
  async delete(id) {
    throw new Error("Method delete not implemented");
  }

  /**
   * Get all tasks for an event
   * @param {number} eventId
   * @returns {Promise<Array>} Array of tasks
   */
  async findAllByEventId(eventId) {
    throw new Error("Method findAllByEventId not implemented");
  }

  /**
   * Mark task as complete/incomplete
   * @param {number} id
   * @param {boolean} isDone
   * @returns {Promise<Object>} Updated task entity
   */
  async markComplete(id, isDone) {
    throw new Error("Method markComplete not implemented");
  }
}