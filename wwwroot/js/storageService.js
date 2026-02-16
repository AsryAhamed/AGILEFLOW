/**
 * AgileFlow Storage Service
 * Centralized LocalStorage management for all data operations
 */

const StorageService = {
    /**
     * Get data from localStorage
     * @param {string} key - Storage key
     * @returns {any} Parsed data or null
     */
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error getting ${key} from storage:`, error);
            return null;
        }
    },

    /**
     * Set data in localStorage
     * @param {string} key - Storage key
     * @param {any} data - Data to store
     * @returns {boolean} Success status
     */
    set(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error(`Error setting ${key} in storage:`, error);
            return false;
        }
    },

    /**
     * Remove data from localStorage
     * @param {string} key - Storage key
     * @returns {boolean} Success status
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing ${key} from storage:`, error);
            return false;
        }
    },

    /**
     * Clear all data from localStorage
     * @returns {boolean} Success status
     */
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing storage:', error);
            return false;
        }
    },

    /**
     * Check if a key exists in localStorage
     * @param {string} key - Storage key
     * @returns {boolean} Existence status
     */
    exists(key) {
        return localStorage.getItem(key) !== null;
    },

    /**
     * Get all keys from localStorage
     * @returns {string[]} Array of keys
     */
    getAllKeys() {
        return Object.keys(localStorage);
    },

    /**
     * Get the size of localStorage in bytes
     * @returns {number} Size in bytes
     */
    getSize() {
        let size = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                size += localStorage[key].length + key.length;
            }
        }
        return size;
    }
};

// Storage keys constants
const STORAGE_KEYS = {
    USERS: 'agileflow_users',
    CURRENT_USER: 'agileflow_current_user',
    PROJECTS: 'agileflow_projects',
    SPRINTS: 'agileflow_sprints',
    TASKS: 'agileflow_tasks',
    SETTINGS: 'agileflow_settings'
};

// Make available globally
window.StorageService = StorageService;
window.STORAGE_KEYS = STORAGE_KEYS;
