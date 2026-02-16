/**
 * AgileFlow Project Service
 * Handles all project-related operations
 */

const ProjectService = {
    /**
     * Initialize with seed data
     */
    init() {
        if (!StorageService.exists(STORAGE_KEYS.PROJECTS)) {
            const users = AuthService.getAllUsers();
            const manager = users.find(u => u.role === 'Project Manager');
            
            const seedProjects = [
                {
                    id: this.generateId(),
                    name: 'E-Commerce Platform Redesign',
                    description: 'Complete overhaul of the customer-facing e-commerce platform with modern UI/UX',
                    status: 'In Progress',
                    startDate: '2025-01-15',
                    endDate: '2025-06-30',
                    budget: 150000,
                    managerId: manager?.id || null,
                    teamMembers: [],
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    name: 'Mobile App Development',
                    description: 'Native iOS and Android mobile applications for customer engagement',
                    status: 'Planning',
                    startDate: '2025-03-01',
                    endDate: '2025-12-31',
                    budget: 250000,
                    managerId: manager?.id || null,
                    teamMembers: [],
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                },
                {
                    id: this.generateId(),
                    name: 'API Gateway Migration',
                    description: 'Migrate legacy API gateway to cloud-native microservices architecture',
                    status: 'Completed',
                    startDate: '2024-09-01',
                    endDate: '2024-12-31',
                    budget: 80000,
                    managerId: manager?.id || null,
                    teamMembers: [],
                    createdAt: new Date('2024-09-01').toISOString(),
                    updatedAt: new Date().toISOString()
                }
            ];
            
            StorageService.set(STORAGE_KEYS.PROJECTS, seedProjects);
        }
    },

    /**
     * Generate unique project ID
     */
    generateId() {
        return 'prj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Get all projects
     */
    getAllProjects() {
        return StorageService.get(STORAGE_KEYS.PROJECTS) || [];
    },

    /**
     * Get project by ID
     */
    getProjectById(projectId) {
        const projects = this.getAllProjects();
        return projects.find(p => p.id === projectId);
    },

    /**
     * Get projects by manager ID
     */
    getProjectsByManager(managerId) {
        const projects = this.getAllProjects();
        return projects.filter(p => p.managerId === managerId);
    },

    /**
     * Get projects by team member
     */
    getProjectsByTeamMember(memberId) {
        const projects = this.getAllProjects();
        return projects.filter(p => p.teamMembers && p.teamMembers.includes(memberId));
    },

    /**
     * Create new project
     */
    createProject(projectData) {
        const projects = this.getAllProjects();
        
        const newProject = {
            id: this.generateId(),
            name: projectData.name,
            description: projectData.description,
            status: projectData.status || 'Planning',
            startDate: projectData.startDate,
            endDate: projectData.endDate,
            budget: parseFloat(projectData.budget) || 0,
            managerId: projectData.managerId || null,
            teamMembers: projectData.teamMembers || [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        projects.push(newProject);
        StorageService.set(STORAGE_KEYS.PROJECTS, projects);

        return { success: true, message: 'Project created successfully', project: newProject };
    },

    /**
     * Update project
     */
    updateProject(projectId, updates) {
        const projects = this.getAllProjects();
        const projectIndex = projects.findIndex(p => p.id === projectId);

        if (projectIndex !== -1) {
            projects[projectIndex] = {
                ...projects[projectIndex],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            StorageService.set(STORAGE_KEYS.PROJECTS, projects);
            return { success: true, message: 'Project updated successfully', project: projects[projectIndex] };
        }

        return { success: false, message: 'Project not found' };
    },

    /**
     * Delete project
     */
    deleteProject(projectId) {
        const projects = this.getAllProjects();
        const filteredProjects = projects.filter(p => p.id !== projectId);
        
        // Also delete associated sprints and tasks
        const sprints = SprintService.getAllSprints();
        const filteredSprints = sprints.filter(s => s.projectId !== projectId);
        StorageService.set(STORAGE_KEYS.SPRINTS, filteredSprints);

        const tasks = TaskService.getAllTasks();
        const filteredTasks = tasks.filter(t => t.projectId !== projectId);
        StorageService.set(STORAGE_KEYS.TASKS, filteredTasks);

        StorageService.set(STORAGE_KEYS.PROJECTS, filteredProjects);
        return { success: true, message: 'Project deleted successfully' };
    },

    /**
     * Calculate project progress based on tasks
     */
    calculateProgress(projectId) {
        const tasks = TaskService.getTasksByProject(projectId);
        
        if (tasks.length === 0) return 0;

        const completedTasks = tasks.filter(t => t.status === 'Done').length;
        return Math.round((completedTasks / tasks.length) * 100);
    },

    /**
     * Get project statistics
     */
    getProjectStats(projectId) {
        const tasks = TaskService.getTasksByProject(projectId);
        const sprints = SprintService.getSprintsByProject(projectId);

        return {
            totalTasks: tasks.length,
            completedTasks: tasks.filter(t => t.status === 'Done').length,
            inProgressTasks: tasks.filter(t => t.status === 'In Progress').length,
            todoTasks: tasks.filter(t => t.status === 'To Do').length,
            totalSprints: sprints.length,
            activeSprints: sprints.filter(s => s.status === 'Active').length,
            progress: this.calculateProgress(projectId)
        };
    },

    /**
     * Get projects by status
     */
    getProjectsByStatus(status) {
        const projects = this.getAllProjects();
        return projects.filter(p => p.status === status);
    },

    /**
     * Search projects
     */
    searchProjects(query) {
        const projects = this.getAllProjects();
        const lowerQuery = query.toLowerCase();
        
        return projects.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery)
        );
    },

    /**
     * Get projects summary for dashboard
     */
    getProjectsSummary() {
        const projects = this.getAllProjects();
        
        return {
            total: projects.length,
            planning: projects.filter(p => p.status === 'Planning').length,
            inProgress: projects.filter(p => p.status === 'In Progress').length,
            completed: projects.filter(p => p.status === 'Completed').length
        };
    }
};

// Initialize project service
ProjectService.init();

// Make available globally
window.ProjectService = ProjectService;
