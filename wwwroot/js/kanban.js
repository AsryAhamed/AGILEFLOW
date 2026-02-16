/**
 * AgileFlow Kanban Board
 * Drag-and-drop task management
 */

const KanbanBoard = {
    currentProjectId: null,
    currentSprintId: null,
    draggedTask: null,

    /**
     * Initialize Kanban board
     */
    init(projectId = null, sprintId = null) {
        this.currentProjectId = projectId;
        this.currentSprintId = sprintId;
        this.loadBoard();
        this.setupDragAndDrop();
    },

    /**
     * Load and render Kanban board
     */
    loadBoard() {
        const board = TaskService.getKanbanBoard(this.currentProjectId, this.currentSprintId);
        
        // Render each column
        this.renderColumn('To Do', board['To Do']);
        this.renderColumn('In Progress', board['In Progress']);
        this.renderColumn('Done', board['Done']);
    },

    /**
     * Render a Kanban column
     */
    renderColumn(status, tasks) {
        const columnId = status.replace(' ', '');
        const container = document.getElementById(`kanban${columnId}`);
        
        if (!container) return;

        // Update task count
        const countEl = container.closest('.kanban-column').querySelector('.kanban-count');
        if (countEl) {
            countEl.textContent = tasks.length;
        }

        // Render tasks
        container.innerHTML = tasks.length === 0 
            ? '<div class="empty-state"><p>No tasks</p></div>'
            : tasks.map(task => this.createTaskCard(task)).join('');

        // Re-attach drag listeners
        this.attachDragListeners(container);
    },

    /**
     * Create task card HTML
     */
    createTaskCard(task) {
        const assignee = task.assigneeId ? AuthService.getUserById(task.assigneeId) : null;
        const project = ProjectService.getProjectById(task.projectId);
        
        const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done';
        
        return `
            <div class="task-card priority-${task.priority.toLowerCase()}" 
                 draggable="true" 
                 data-task-id="${task.id}">
                <div class="task-header">
                    <div class="task-title">${task.title}</div>
                    <div class="task-actions">
                        <span class="task-action" onclick="KanbanBoard.editTask('${task.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </span>
                        <span class="task-action" onclick="KanbanBoard.deleteTask('${task.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </span>
                    </div>
                </div>
                
                ${task.description ? `<div class="task-description">${task.description.substring(0, 100)}${task.description.length > 100 ? '...' : ''}</div>` : ''}
                
                <div class="task-meta">
                    <span class="badge priority-${task.priority.toLowerCase()}">${task.priority}</span>
                    
                    ${task.storyPoints ? `<span class="badge badge-secondary">${task.storyPoints} pts</span>` : ''}
                    
                    ${task.dueDate ? `
                        <span class="task-due-date ${isOverdue ? 'overdue' : ''}">
                            <i class="fas fa-calendar"></i>
                            ${new Date(task.dueDate).toLocaleDateString()}
                        </span>
                    ` : ''}
                    
                    ${assignee ? `
                        <div class="task-assignee">
                            <img src="${assignee.avatar}" alt="${assignee.firstName}">
                            <span>${assignee.firstName}</span>
                        </div>
                    ` : ''}
                </div>
                
                ${task.tags && task.tags.length > 0 ? `
                    <div class="task-tags" style="margin-top: 0.75rem;">
                        ${task.tags.map(tag => `<span class="task-tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    },

    /**
     * Setup drag and drop functionality
     */
    setupDragAndDrop() {
        const columns = document.querySelectorAll('.kanban-tasks');
        
        columns.forEach(column => {
            column.addEventListener('dragover', (e) => {
                e.preventDefault();
                column.style.background = '#e0e7ff';
            });

            column.addEventListener('dragleave', (e) => {
                column.style.background = '';
            });

            column.addEventListener('drop', (e) => {
                e.preventDefault();
                column.style.background = '';
                
                if (this.draggedTask) {
                    const newStatus = column.dataset.status;
                    this.moveTask(this.draggedTask, newStatus);
                }
            });
        });
    },

    /**
     * Attach drag listeners to task cards
     */
    attachDragListeners(container) {
        const cards = container.querySelectorAll('.task-card');
        
        cards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                this.draggedTask = card.dataset.taskId;
                card.classList.add('dragging');
            });

            card.addEventListener('dragend', (e) => {
                card.classList.remove('dragging');
                this.draggedTask = null;
            });
        });
    },

    /**
     * Move task to new status
     */
    moveTask(taskId, newStatus) {
        const result = TaskService.updateTaskStatus(taskId, newStatus);
        
        if (result.success) {
            this.loadBoard();
            this.showNotification('Task moved successfully', 'success');
        } else {
            this.showNotification('Failed to move task', 'error');
        }
    },

    /**
     * Edit task
     */
    editTask(taskId) {
        window.location.href = `/Task/Edit?id=${taskId}`;
    },

    /**
     * Delete task
     */
    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            const result = TaskService.deleteTask(taskId);
            
            if (result.success) {
                this.loadBoard();
                this.showNotification('Task deleted successfully', 'success');
            } else {
                this.showNotification('Failed to delete task', 'error');
            }
        }
    },

    /**
     * Filter board by project
     */
    filterByProject(projectId) {
        this.currentProjectId = projectId || null;
        this.loadBoard();
    },

    /**
     * Filter board by sprint
     */
    filterBySprint(sprintId) {
        this.currentSprintId = sprintId || null;
        this.loadBoard();
    },

    /**
     * Search tasks
     */
    searchTasks(query) {
        if (!query) {
            this.loadBoard();
            return;
        }

        const tasks = TaskService.searchTasks(query);
        const board = {
            'To Do': tasks.filter(t => t.status === 'To Do'),
            'In Progress': tasks.filter(t => t.status === 'In Progress'),
            'Done': tasks.filter(t => t.status === 'Done')
        };

        this.renderColumn('To Do', board['To Do']);
        this.renderColumn('In Progress', board['In Progress']);
        this.renderColumn('Done', board['Done']);
    },

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        // Simple notification - can be enhanced with a toast library
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 9999;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
};

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Make available globally
window.KanbanBoard = KanbanBoard;
