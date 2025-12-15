export class AssignmentRepositoryInterface {
  /**
   * Find assignment by ID
   * @param {number} id
   * @returns {Promise<Object>} Assignment entity
   */
  async findById(id) {
    throw new Error("Method findById not implemented");
  }

  /**
   * Find assignments by event ID
   * @param {number} eventId
   * @returns {Promise<Array>} Array of assignments
   */
  async findByEventId(eventId) {
    throw new Error("Method findByEventId not implemented");
  }

  /**
   * Find assignments by user ID
   * @param {number} userId
   * @returns {Promise<Array>} Array of assignments
   */
  async findByUserId(userId) {
    throw new Error("Method findByUserId not implemented");
  }

  /**
   * Find assignment by user ID and event ID
   * @param {number} userId
   * @param {number} eventId
   * @returns {Promise<Object>} Assignment entity
   */
  async findByUserIdAndEventId(userId, eventId) {
    throw new Error("Method findByUserIdAndEventId not implemented");
  }

  /**
   * Create a new assignment
   * @param {Object} assignmentData
   * @returns {Promise<Object>} Created assignment entity
   */
  async create(assignmentData) {
    throw new Error("Method create not implemented");
  }

  /**
   * Update assignment
   * @param {number} id
   * @param {Object} assignmentData
   * @returns {Promise<Object>} Updated assignment entity
   */
  async update(id, assignmentData) {
    throw new Error("Method update not implemented");
  }

  /**
   * Delete assignment
   * @param {number} id
   * @returns {Promise<boolean>} Success status
   */
  async delete(id) {
    throw new Error("Method delete not implemented");
  }

  /**
   * Check if user has assignment to an event
   * @param {number} userId
   * @param {number} eventId
   * @returns {Promise<boolean>} True if user has assignment to event
   */
  async userHasEventAccess(userId, eventId) {
    throw new Error("Method userHasEventAccess not implemented");
  }
}