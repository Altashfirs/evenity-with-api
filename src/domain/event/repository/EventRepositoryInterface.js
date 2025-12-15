export class EventRepositoryInterface {
  /**
   * Find event by ID
   * @param {number} id
   * @returns {Promise<Object>} Event entity
   */
  async findById(id) {
    throw new Error("Method findById not implemented");
  }

  /**
   * Find event by unique code
   * @param {string} uniqueCode
   * @returns {Promise<Object>} Event entity
   */
  async findByUniqueCode(uniqueCode) {
    throw new Error("Method findByUniqueCode not implemented");
  }

  /**
   * Create a new event
   * @param {Object} eventData
   * @returns {Promise<Object>} Created event entity
   */
  async create(eventData) {
    throw new Error("Method create not implemented");
  }

  /**
   * Update event
   * @param {number} id
   * @param {Object} eventData
   * @returns {Promise<Object>} Updated event entity
   */
  async update(id, eventData) {
    throw new Error("Method update not implemented");
  }

  /**
   * Delete event
   * @param {number} id
   * @returns {Promise<boolean>} Success status
   */
  async delete(id) {
    throw new Error("Method delete not implemented");
  }

  /**
   * Get all events for a user
   * @param {number} userId
   * @returns {Promise<Array>} Array of events
   */
  async findAllByUserId(userId) {
    throw new Error("Method findAllByUserId not implemented");
  }
}