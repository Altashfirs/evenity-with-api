export class NotificationRepositoryInterface {
  /**
   * Find notification by ID
   * @param {number} id
   * @returns {Promise<Object>} Notification entity
   */
  async findById(id) {
    throw new Error("Method findById not implemented");
  }

  /**
   * Create a new notification
   * @param {Object} notificationData
   * @returns {Promise<Object>} Created notification entity
   */
  async create(notificationData) {
    throw new Error("Method create not implemented");
  }

  /**
   * Update notification
   * @param {number} id
   * @param {Object} notificationData
   * @returns {Promise<Object>} Updated notification entity
   */
  async update(id, notificationData) {
    throw new Error("Method update not implemented");
  }

  /**
   * Delete notification
   * @param {number} id
   * @returns {Promise<boolean>} Success status
   */
  async delete(id) {
    throw new Error("Method delete not implemented");
  }

  /**
   * Get all notifications for a user
   * @param {number} userId
   * @returns {Promise<Array>} Array of notifications
   */
  async findAllByUserId(userId) {
    throw new Error("Method findAllByUserId not implemented");
  }

  /**
   * Mark notification as read/unread
   * @param {number} id
   * @param {boolean} isRead
   * @returns {Promise<Object>} Updated notification entity
   */
  async markRead(id, isRead) {
    throw new Error("Method markRead not implemented");
  }

  /**
   * Mark all notifications as read for a user
   * @param {number} userId
   * @returns {Promise<boolean>} Success status
   */
  async markAllRead(userId) {
    throw new Error("Method markAllRead not implemented");
  }
}