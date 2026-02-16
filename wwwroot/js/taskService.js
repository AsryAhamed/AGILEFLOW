/**
 * AgileFlow Task Service
 * Handles all task-related operations including Kanban board
 */

const TaskService = {
    /**
     * Initialize with seed data
     */
    init() {
        if (!StorageService.exists(STORAGE_KEYS.TASKS)) {
            const projects = ProjectService.getAllProjects();
            const sprints = SprintService.getAllSprints();
            const users = AuthService.getAllUsers();
            
            const activeProject = projects.find(p => p.status === 'In Progress');
            const activeSprint = sprints.find(s => s.status === 'Active');
            const teamMember = users.find(u => u.role === 'Team Member');

            const seedTasks = activeProject && activeSprint ? [
                {
                    id: this.generateId(),
                    title: 'Design user authentication flow',
                    description: 'Create wireframes and mockups for login, registration, and password reset',
                    projectId: activeProject.id,
                    sprintId: activeSprint.id,
                    assigneeId: teamMember?.id || null,
                    status: 'Done',
                    priority: 'High',
                    storyPoints: 5,
                    tags: ['Design', 'UX'],
                    dueDate: '2025-02-05',
                    createdAt: new Date('2025-01-30').toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Implement JWT authentication',
                    description: 'Set up JWT token-based authentication for API endpoints',
                    projectId: activeProject.id,
                    sprintId: activeSprint.id,
                    assigneeId: teamMember?.id || null,
                    status: 'In Progress',
                    priority: 'High',
                    storyPoints: 8,
                    tags: ['Backend', 'Security'],
                    dueDate: '2025-02-10',
                    createdAt: new Date('2025-02-01').toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Create product listing page',
                    description: 'Build responsive product grid with filters and search',
                    projectId: activeProject.id,
                    sprintId: activeSprint.id,
                    assigneeId: teamMember?.id || null,
                    status: 'In Progress',
                    priority: 'Medium',
                    storyPoints: 5,
                    tags: ['Frontend', 'UI'],
                    dueDate: '2025-02-12',
                    createdAt: new Date('2025-02-03').toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Set up CI/CD pipeline',
                    description: 'Configure automated testing and deployment workflows',
                    projectId: activeProject.id,
                    sprintId: activeSprint.id,
                    assigneeId: null,
                    status: 'To Do',
                    priority: 'Medium',
                    storyPoints: 3,
                    tags: ['DevOps'],
                    dueDate: '2025-02-15',
                    createdAt: new Date('2025-02-05').toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Write API documentation',
                    description: 'Document all REST API endpoints with examples',
                    projectId: activeProject.id,
                    sprintId: activeSprint.id,
                    assigneeId: null,
                    status: 'To Do',
                    priority: 'Low',
                    storyPoints: 2,
                    tags: ['Documentation'],
                    dueDate: '2025-02-13',
                    createdAt: new Date('2025-02-06').toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    title: 'Implement shopping cart',
                    description: 'Add/remove items, update quantities, persist cart state',
                    projectId: activeProject.id,
                    sprintId: activeSprint.id,
                    assigneeId: null,
                    status: 'To Do',
                    priority: 'High',
                    storyPoints: 8,
                    tags: ['Frontend', 'Backend'],
                    dueDate: '2025-02-14',
                    createdAt: new Date('2025-02-07').toISOString(),
                    updatedAt: new Date().toISOString()
                }
            ] : [];
            
            StorageService.set(STORAGE_KEYS.TASKS, seedTasks);
        }
    },

    /**
     * Generate unique task ID
     */
    generateId() {
        return 'tsk_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Get all tasks
     */
    getAllTasks() {
        return StorageService.get(STORAGE_KEYS.TASKS) || [];
    },

    /**
     * Get task by ID
     */
    getTaskById(taskId) {
        const tasks = this.getAllTasks();
        return tasks.find(t => t.id === taskId);
    },

    /**
     * Get tasks by project
     */
    getTasksByProject(projectId) {
        const tasks = this.getAllTasks();
        return tasks.filter(t => t.projectId === projectId);
    },

    /**
     * Get tasks by sprint
     */
    getTasksBySprint(sprintId) {
        const tasks = this.getAllTasks();
        return tasks.filter(t => t.sprintId === sprintId);
    },

    /**
     * Get tasks by assignee
     */
    getTasksByAssignee(assigneeId) {
        const tasks = this.getAllTasks();
        return tasks.filter(t => t.assigneeId === assigneeId);
    },

    /**
     * Get tasks by status
     */
    getTasksByStatus(status) {
        const tasks = this.getAllTasks();
        return tasks.filter(t => t.status === status);
    },

    /**
     * Create new task
     */
    createTask(taskData) {
        const tasks = this.getAllTasks();
        
        const newTask = {
            id: this.generateId(),
            title: taskData.title,
            description: taskData.description || '',
            projectId: taskData.projectId,
            sprintId: taskData.sprintId || null,
            assigneeId: taskData.assigneeId || null,
            status: taskData.status || 'To Do',
            priority: taskData.priority || 'Medium',
            storyPoints: parseInt(taskData.storyPoints) || 0,
            tags: taskData.tags || [],
            dueDate: taskData.dueDate || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        tasks.push(newTask);
        StorageService.set(STORAGE_KEYS.TASKS, tasks);

        return { success: true, message: 'Task created successfully', task: newTask };
    },

    /**
     * Update task
     */
    updateTask(taskId, updates) {
        const tasks = this.getAllTasks();
        const taskIndex = tasks.findIndex(t => t.id === taskId);

        if (taskIndex !== -1) {
            tasks[taskIndex] = {
                ...tasks[taskIndex],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            StorageService.set(STORAGE_KEYS.TASKS, tasks);
            return { success: true, message: 'Task updated successfully', task: tasks[taskIndex] };
        }

        return { success: false, message: 'Task not found' };
    },

    /**
     * Update task status (for Kanban drag-drop)
     */
    updateTaskStatus(taskId, newStatus) {
        return this.updateTask(taskId, { status: newStatus });
    },

    /**
     * Delete task
     */
    deleteTask(taskId) {
        const tasks = this.getAllTasks();
        const filteredTasks = tasks.filter(t => t.id !== taskId);
        
        StorageService.set(STORAGE_KEYS.TASKS, filteredTasks);
        return { success: true, message: 'Task deleted successfully' };
    },

    /**
     * Get overdue tasks
     */
    getOverdueTasks(userId = null) {
        const tasks = this.getAllTasks();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let overdueTasks = tasks.filter(t => {
            if (!t.dueDate || t.status === 'Done') return false;
            const dueDate = new Date(t.dueDate);
            return dueDate < today;
        });

        if (userId) {
            overdueTasks = overdueTasks.filter(t => t.assigneeId === userId);
        }

        return overdueTasks;
    },

    /**
     * Get tasks due soon (within 3 days)
     */
    getTasksDueSoon(userId = null) {
        const tasks = this.getAllTasks();
        const today = new Date();
        const threeDaysFromNow = new Date();
        threeDaysFromNow.setDate(today.getDate() + 3);

        let dueSoonTasks = tasks.filter(t => {
            if (!t.dueDate || t.status === 'Done') return false;
            const dueDate = new Date(t.dueDate);
            return dueDate >= today && dueDate <= threeDaysFromNow;
        });

        if (userId) {
            dueSoonTasks = dueSoonTasks.filter(t => t.assigneeId === userId);
        }

        return dueSoonTasks;
    },

    /**
     * Get task statistics
     */
    getTaskStats(userId = null) {
        let tasks = this.getAllTasks();
        
        if (userId) {
            tasks = tasks.filter(t => t.assigneeId === userId);
        }

        return {
            total: tasks.length,
            todo: tasks.filter(t => t.status === 'To Do').length,
            inProgress: tasks.filter(t => t.status === 'In Progress').length,
            done: tasks.filter(t => t.status === 'Done').length,
            highPriority: tasks.filter(t => t.priority === 'High').length,
            overdue: this.getOverdueTasks(userId).length
        };
    },

    /**
     * Search tasks
     */
    searchTasks(query) {
        const tasks = this.getAllTasks();
        const lowerQuery = query.toLowerCase();
        
        return tasks.filter(t => 
            t.title.toLowerCase().includes(lowerQuery) ||
            t.description.toLowerCase().includes(lowerQuery) ||
            (t.tags && t.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
        );
    },

    /**
     * Get Kanban board data organized by status
     */
    getKanbanBoard(projectId = null, sprintId = null) {
        let tasks = this.getAllTasks();

        if (projectId) {
            tasks = tasks.filter(t => t.projectId === projectId);
        }

        if (sprintId) {
            tasks = tasks.filter(t => t.sprintId === sprintId);
        }

        return {
            'To Do': tasks.filter(t => t.status === 'To Do'),
            'In Progress': tasks.filter(t => t.status === 'In Progress'),
            'Done': tasks.filter(t => t.status === 'Done')
        };
    },

    /**
     * Get task completion percentage
     */
    getCompletionPercentage(tasks) {
        if (tasks.length === 0) return 0;
        const completed = tasks.filter(t => t.status === 'Done').length;
        return Math.round((completed / tasks.length) * 100);
    }
};

// Initialize task service
TaskService.init();

// Make available globally
window.TaskService = TaskService;
