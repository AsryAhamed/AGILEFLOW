/**
 * AgileFlow Sprint Service
 * Handles all sprint-related operations
 */

const SprintService = {
    /**
     * Initialize with seed data
     */
    init() {
        if (!StorageService.exists(STORAGE_KEYS.SPRINTS)) {
            const projects = ProjectService.getAllProjects();
            const activeProject = projects.find(p => p.status === 'In Progress');
            
            const seedSprints = activeProject ? [
                {
                    id: this.generateId(),
                    name: 'Sprint 1 - Foundation',
                    projectId: activeProject.id,
                    startDate: '2025-01-15',
                    endDate: '2025-01-29',
                    goal: 'Set up project infrastructure and basic components',
                    status: 'Completed',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    name: 'Sprint 2 - Core Features',
                    projectId: activeProject.id,
                    startDate: '2025-01-30',
                    endDate: '2025-02-13',
                    goal: 'Implement core user-facing features',
                    status: 'Active',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    name: 'Sprint 3 - Integration',
                    projectId: activeProject.id,
                    startDate: '2025-02-14',
                    endDate: '2025-02-28',
                    goal: 'Integrate third-party services and APIs',
                    status: 'Planned',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                }
            ] : [];
            
            StorageService.set(STORAGE_KEYS.SPRINTS, seedSprints);
        }
    },

    /**
     * Generate unique sprint ID
     */
    generateId() {
        return 'spr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Get all sprints
     */
    getAllSprints() {
        return StorageService.get(STORAGE_KEYS.SPRINTS) || [];
    },

    /**
     * Get sprint by ID
     */
    getSprintById(sprintId) {
        const sprints = this.getAllSprints();
        return sprints.find(s => s.id === sprintId);
    },

    /**
     * Get sprints by project
     */
    getSprintsByProject(projectId) {
        const sprints = this.getAllSprints();
        return sprints.filter(s => s.projectId === projectId);
    },

    /**
     * Get active sprints
     */
    getActiveSprints() {
        const sprints = this.getAllSprints();
        return sprints.filter(s => s.status === 'Active');
    },

    /**
     * Create new sprint
     */
    createSprint(sprintData) {
        const sprints = this.getAllSprints();
        
        const newSprint = {
            id: this.generateId(),
            name: sprintData.name,
            projectId: sprintData.projectId,
            startDate: sprintData.startDate,
            endDate: sprintData.endDate,
            goal: sprintData.goal || '',
            status: sprintData.status || 'Planned',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        sprints.push(newSprint);
        StorageService.set(STORAGE_KEYS.SPRINTS, sprints);

        return { success: true, message: 'Sprint created successfully', sprint: newSprint };
    },

    /**
     * Update sprint
     */
    updateSprint(sprintId, updates) {
        const sprints = this.getAllSprints();
        const sprintIndex = sprints.findIndex(s => s.id === sprintId);

        if (sprintIndex !== -1) {
            sprints[sprintIndex] = {
                ...sprints[sprintIndex],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            StorageService.set(STORAGE_KEYS.SPRINTS, sprints);
            return { success: true, message: 'Sprint updated successfully', sprint: sprints[sprintIndex] };
        }

        return { success: false, message: 'Sprint not found' };
    },

    /**
     * Delete sprint
     */
    deleteSprint(sprintId) {
        const sprints = this.getAllSprints();
        const filteredSprints = sprints.filter(s => s.id !== sprintId);
        
        StorageService.set(STORAGE_KEYS.SPRINTS, filteredSprints);
        return { success: true, message: 'Sprint deleted successfully' };
    },

    /**
     * Calculate sprint progress
     */
    calculateProgress(sprintId) {
        const tasks = TaskService.getAllTasks().filter(t => t.sprintId === sprintId);
        
        if (tasks.length === 0) return 0;

        const completedTasks = tasks.filter(t => t.status === 'Done').length;
        return Math.round((completedTasks / tasks.length) * 100);
    },

    /**
     * Get sprint statistics
     */
    getSprintStats(sprintId) {
        const tasks = TaskService.getAllTasks().filter(t => t.sprintId === sprintId);

        return {
            totalTasks: tasks.length,
            completedTasks: tasks.filter(t => t.status === 'Done').length,
            inProgressTasks: tasks.filter(t => t.status === 'In Progress').length,
            todoTasks: tasks.filter(t => t.status === 'To Do').length,
            progress: this.calculateProgress(sprintId)
        };
    },

    /**
     * Get sprint burndown data for charts
     */
    getSprintBurndown(sprintId) {
        const sprint = this.getSprintById(sprintId);
        if (!sprint) return null;

        const tasks = TaskService.getAllTasks().filter(t => t.sprintId === sprintId);
        const totalPoints = tasks.reduce((sum, task) => sum + (task.storyPoints || 0), 0);

        // Generate ideal burndown line
        const start = new Date(sprint.startDate);
        const end = new Date(sprint.endDate);
        const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        const pointsPerDay = totalPoints / totalDays;

        const idealLine = [];
        const actualLine = [];

        for (let i = 0; i <= totalDays; i++) {
            idealLine.push({
                day: i,
                points: Math.max(0, totalPoints - (pointsPerDay * i))
            });

            // For actual, we'd need task completion dates
            // Simplified version: current progress
            if (i === totalDays) {
                const completedPoints = tasks
                    .filter(t => t.status === 'Done')
                    .reduce((sum, task) => sum + (task.storyPoints || 0), 0);
                actualLine.push({
                    day: i,
                    points: totalPoints - completedPoints
                });
            }
        }

        return { idealLine, actualLine, totalPoints };
    },

    /**
     * Get days remaining in sprint
     */
    getDaysRemaining(sprintId) {
        const sprint = this.getSprintById(sprintId);
        if (!sprint) return 0;

        const end = new Date(sprint.endDate);
        const today = new Date();
        const diffTime = end - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return Math.max(0, diffDays);
    },

    /**
     * Check if sprint is overdue
     */
    isOverdue(sprintId) {
        const sprint = this.getSprintById(sprintId);
        if (!sprint) return false;

        const end = new Date(sprint.endDate);
        const today = new Date();

        return today > end && sprint.status !== 'Completed';
    }
};

// Initialize sprint service
SprintService.init();

// Make available globally
window.SprintService = SprintService;
