/**
 * AgileFlow Dashboard Service
 * Handles dashboard data and Chart.js visualizations
 */

const DashboardService = {
    /**
     * Initialize dashboard based on user role
     */
    init() {
        const user = AuthService.getCurrentUser();
        if (!user) {
            window.location.href = '/Auth/Login';
            return;
        }

        // Load appropriate dashboard based on role
        switch (user.role) {
            case 'Admin':
                this.loadAdminDashboard();
                break;
            case 'Project Manager':
                this.loadManagerDashboard();
                break;
            case 'Team Member':
                this.loadTeamMemberDashboard();
                break;
        }
    },

    /**
     * Load Admin Dashboard
     */
    loadAdminDashboard() {
        // Get statistics
        const projects = ProjectService.getAllProjects();
        const users = AuthService.getAllUsers();
        const tasks = TaskService.getAllTasks();
        const sprints = SprintService.getAllSprints();

        // Update stat cards
        document.getElementById('totalProjects').textContent = projects.length;
        document.getElementById('totalUsers').textContent = users.length;
        document.getElementById('totalTasks').textContent = tasks.length;
        document.getElementById('activeSprints').textContent = 
            sprints.filter(s => s.status === 'Active').length;

        // Projects by Status Chart
        this.createProjectStatusChart();

        // Task Distribution Chart
        this.createTaskDistributionChart();

        // Recent Projects Table
        this.loadRecentProjects();
    },

    /**
     * Load Project Manager Dashboard
     */
    loadManagerDashboard() {
        const user = AuthService.getCurrentUser();
        const myProjects = ProjectService.getProjectsByManager(user.id);
        const allSprints = SprintService.getAllSprints();
        const mySprints = allSprints.filter(s => 
            myProjects.some(p => p.id === s.projectId)
        );

        // Update stat cards
        document.getElementById('myProjects').textContent = myProjects.length;
        document.getElementById('activeSprints').textContent = 
            mySprints.filter(s => s.status === 'Active').length;

        // Calculate total tasks in my projects
        const myTasks = myProjects.reduce((total, project) => {
            return total + TaskService.getTasksByProject(project.id).length;
        }, 0);
        document.getElementById('totalTasks').textContent = myTasks;

        // Calculate completion rate
        const allMyTasks = myProjects.flatMap(p => TaskService.getTasksByProject(p.id));
        const completedTasks = allMyTasks.filter(t => t.status === 'Done').length;
        const completionRate = allMyTasks.length > 0 
            ? Math.round((completedTasks / allMyTasks.length) * 100) 
            : 0;
        document.getElementById('completionRate').textContent = completionRate + '%';

        // Sprint Progress Chart
        this.createSprintProgressChart(mySprints);

        // Project Timeline Chart
        this.createProjectTimelineChart(myProjects);
    },

    /**
     * Load Team Member Dashboard
     */
    loadTeamMemberDashboard() {
        const user = AuthService.getCurrentUser();
        const myTasks = TaskService.getTasksByAssignee(user.id);
        const overdueTasks = TaskService.getOverdueTasks(user.id);

        // Update stat cards
        document.getElementById('myTasks').textContent = myTasks.length;
        document.getElementById('todoTasks').textContent = 
            myTasks.filter(t => t.status === 'To Do').length;
        document.getElementById('inProgressTasks').textContent = 
            myTasks.filter(t => t.status === 'In Progress').length;
        document.getElementById('overdueTasks').textContent = overdueTasks.length;

        // Task Status Chart
        this.createMyTaskStatusChart(myTasks);

        // Priority Distribution Chart
        this.createPriorityChart(myTasks);

        // Recent Tasks List
        this.loadMyRecentTasks(myTasks);
    },

    /**
     * Create Projects by Status Chart
     */
    createProjectStatusChart() {
        const projects = ProjectService.getAllProjects();
        const statusCounts = {
            'Planning': projects.filter(p => p.status === 'Planning').length,
            'In Progress': projects.filter(p => p.status === 'In Progress').length,
            'Completed': projects.filter(p => p.status === 'Completed').length
        };

        const ctx = document.getElementById('projectStatusChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(statusCounts),
                datasets: [{
                    data: Object.values(statusCounts),
                    backgroundColor: [
                        '#3b82f6',
                        '#f59e0b',
                        '#10b981'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                }
            }
        });
    },

    /**
     * Create Task Distribution Chart
     */
    createTaskDistributionChart() {
        const tasks = TaskService.getAllTasks();
        const statusCounts = {
            'To Do': tasks.filter(t => t.status === 'To Do').length,
            'In Progress': tasks.filter(t => t.status === 'In Progress').length,
            'Done': tasks.filter(t => t.status === 'Done').length
        };

        const ctx = document.getElementById('taskDistributionChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(statusCounts),
                datasets: [{
                    label: 'Tasks',
                    data: Object.values(statusCounts),
                    backgroundColor: [
                        '#3b82f6',
                        '#f59e0b',
                        '#10b981'
                    ],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    },

    /**
     * Create Sprint Progress Chart
     */
    createSprintProgressChart(sprints) {
        const sprintNames = sprints.map(s => s.name);
        const sprintProgress = sprints.map(s => SprintService.calculateProgress(s.id));

        const ctx = document.getElementById('sprintProgressChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: sprintNames,
                datasets: [{
                    label: 'Progress %',
                    data: sprintProgress,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    },

    /**
     * Create Project Timeline Chart
     */
    createProjectTimelineChart(projects) {
        const projectNames = projects.slice(0, 5).map(p => p.name);
        const projectProgress = projects.slice(0, 5).map(p => 
            ProjectService.calculateProgress(p.id)
        );

        const ctx = document.getElementById('projectTimelineChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'horizontalBar',
            data: {
                labels: projectNames,
                datasets: [{
                    label: 'Progress',
                    data: projectProgress,
                    backgroundColor: '#6366f1',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    },

    /**
     * Create My Task Status Chart
     */
    createMyTaskStatusChart(tasks) {
        const statusCounts = {
            'To Do': tasks.filter(t => t.status === 'To Do').length,
            'In Progress': tasks.filter(t => t.status === 'In Progress').length,
            'Done': tasks.filter(t => t.status === 'Done').length
        };

        const ctx = document.getElementById('taskStatusChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(statusCounts),
                datasets: [{
                    data: Object.values(statusCounts),
                    backgroundColor: [
                        '#3b82f6',
                        '#f59e0b',
                        '#10b981'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                }
            }
        });
    },

    /**
     * Create Priority Distribution Chart
     */
    createPriorityChart(tasks) {
        const priorityCounts = {
            'High': tasks.filter(t => t.priority === 'High').length,
            'Medium': tasks.filter(t => t.priority === 'Medium').length,
            'Low': tasks.filter(t => t.priority === 'Low').length
        };

        const ctx = document.getElementById('priorityChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(priorityCounts),
                datasets: [{
                    data: Object.values(priorityCounts),
                    backgroundColor: [
                        '#ef4444',
                        '#f59e0b',
                        '#3b82f6'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 12,
                                family: 'Inter'
                            }
                        }
                    }
                }
            }
        });
    },

    /**
     * Load Recent Projects
     */
    loadRecentProjects() {
        const projects = ProjectService.getAllProjects()
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        const tbody = document.getElementById('recentProjectsBody');
        if (!tbody) return;

        tbody.innerHTML = projects.map(project => {
            const progress = ProjectService.calculateProgress(project.id);
            return `
                <tr>
                    <td><strong>${project.name}</strong></td>
                    <td><span class="badge badge-${this.getStatusClass(project.status)}">${project.status}</span></td>
                    <td>
                        <div class="d-flex align-items-center gap-2">
                            <div style="flex: 1; background: #e2e8f0; border-radius: 4px; height: 8px;">
                                <div style="width: ${progress}%; background: #6366f1; border-radius: 4px; height: 100%;"></div>
                            </div>
                            <span style="font-size: 0.875rem; font-weight: 600;">${progress}%</span>
                        </div>
                    </td>
                    <td>${new Date(project.startDate).toLocaleDateString()}</td>
                </tr>
            `;
        }).join('');
    },

    /**
     * Load My Recent Tasks
     */
    loadMyRecentTasks(tasks) {
        const recentTasks = tasks
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        const container = document.getElementById('recentTasksList');
        if (!container) return;

        container.innerHTML = recentTasks.map(task => `
            <div class="task-item" style="padding: 1rem; border-bottom: 1px solid #e2e8f0;">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <strong>${task.title}</strong>
                        <div style="font-size: 0.875rem; color: #64748b; margin-top: 0.25rem;">
                            ${task.description.substring(0, 80)}${task.description.length > 80 ? '...' : ''}
                        </div>
                    </div>
                    <span class="badge priority-${task.priority.toLowerCase()}">${task.priority}</span>
                </div>
            </div>
        `).join('');
    },

    /**
     * Helper: Get status badge class
     */
    getStatusClass(status) {
        const statusMap = {
            'Planning': 'info',
            'In Progress': 'warning',
            'Completed': 'success',
            'To Do': 'info',
            'Done': 'success',
            'Active': 'success',
            'Planned': 'info'
        };
        return statusMap[status] || 'secondary';
    }
};

// Make available globally
window.DashboardService = DashboardService;
