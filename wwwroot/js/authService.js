/**
 * AgileFlow Authentication Service
 * Handles user registration, login, logout, and role management
 */

const AuthService = {
    /**
     * Initialize authentication system with seed data
     */
    init() {
        if (!StorageService.exists(STORAGE_KEYS.USERS)) {
            // Create default users
            const defaultUsers = [
                {
                    id: this.generateId(),
                    email: 'admin@agileflow.com',
                    password: 'admin123', // In production, use proper hashing
                    firstName: 'Admin',
                    lastName: 'User',
                    role: 'Admin',
                    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=667eea&color=fff',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    email: 'manager@agileflow.com',
                    password: 'manager123',
                    firstName: 'John',
                    lastName: 'Manager',
                    role: 'Project Manager',
                    avatar: 'https://ui-avatars.com/api/?name=John+Manager&background=f59e0b&color=fff',
                    createdAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    email: 'team@agileflow.com',
                    password: 'team123',
                    firstName: 'Sarah',
                    lastName: 'Developer',
                    role: 'Team Member',
                    avatar: 'https://ui-avatars.com/api/?name=Sarah+Developer&background=10b981&color=fff',
                    createdAt: new Date().toISOString()
                }
            ];
            StorageService.set(STORAGE_KEYS.USERS, defaultUsers);
        }
    },

    /**
     * Generate unique ID
     */
    generateId() {
        return 'usr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Register a new user
     */
    register(userData) {
        const users = StorageService.get(STORAGE_KEYS.USERS) || [];
        
        // Check if email already exists
        if (users.find(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = {
            id: this.generateId(),
            email: userData.email,
            password: userData.password, // In production, hash this
            firstName: userData.firstName,
            lastName: userData.lastName,
            role: userData.role || 'Team Member',
            avatar: userData.avatar || `https://ui-avatars.com/api/?name=${userData.firstName}+${userData.lastName}&background=random`,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        StorageService.set(STORAGE_KEYS.USERS, users);

        return { success: true, message: 'Registration successful', user: newUser };
    },

    /**
     * Login user
     */
    login(email, password) {
        const users = StorageService.get(STORAGE_KEYS.USERS) || [];
        const user = users.find(u => 
            u.email.toLowerCase() === email.toLowerCase() && 
            u.password === password
        );

        if (user) {
            // Don't store password in session
            const sessionUser = { ...user };
            delete sessionUser.password;
            
            StorageService.set(STORAGE_KEYS.CURRENT_USER, sessionUser);
            return { success: true, message: 'Login successful', user: sessionUser };
        }

        return { success: false, message: 'Invalid email or password' };
    },

    /**
     * Logout current user
     */
    logout() {
        StorageService.remove(STORAGE_KEYS.CURRENT_USER);
        window.location.href = '/Auth/Login';
    },

    /**
     * Get current logged-in user
     */
    getCurrentUser() {
        return StorageService.get(STORAGE_KEYS.CURRENT_USER);
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return StorageService.exists(STORAGE_KEYS.CURRENT_USER);
    },

    /**
     * Check if current user has specific role
     */
    hasRole(role) {
        const user = this.getCurrentUser();
        return user && user.role === role;
    },

    /**
     * Check if current user is admin
     */
    isAdmin() {
        return this.hasRole('Admin');
    },

    /**
     * Check if current user is project manager
     */
    isProjectManager() {
        return this.hasRole('Project Manager');
    },

    /**
     * Check if current user is team member
     */
    isTeamMember() {
        return this.hasRole('Team Member');
    },

    /**
     * Get all users
     */
    getAllUsers() {
        return StorageService.get(STORAGE_KEYS.USERS) || [];
    },

    /**
     * Get user by ID
     */
    getUserById(userId) {
        const users = this.getAllUsers();
        return users.find(u => u.id === userId);
    },

    /**
     * Update user profile
     */
    updateProfile(userId, updates) {
        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            StorageService.set(STORAGE_KEYS.USERS, users);

            // Update current user if it's the logged-in user
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                const updatedCurrentUser = { ...users[userIndex] };
                delete updatedCurrentUser.password;
                StorageService.set(STORAGE_KEYS.CURRENT_USER, updatedCurrentUser);
            }

            return { success: true, message: 'Profile updated successfully' };
        }

        return { success: false, message: 'User not found' };
    },

    /**
     * Delete user
     */
    deleteUser(userId) {
        const users = this.getAllUsers();
        const filteredUsers = users.filter(u => u.id !== userId);
        StorageService.set(STORAGE_KEYS.USERS, filteredUsers);
        return { success: true, message: 'User deleted successfully' };
    },

    /**
     * Protect page - redirect if not authenticated
     */
    protectPage(requiredRole = null) {
        if (!this.isAuthenticated()) {
            window.location.href = '/Auth/Login';
            return false;
        }

        if (requiredRole) {
            const user = this.getCurrentUser();
            if (user.role !== requiredRole) {
                window.location.href = '/Dashboard/Index';
                return false;
            }
        }

        return true;
    }
};

// Initialize auth service
AuthService.init();

// Make available globally
window.AuthService = AuthService;
