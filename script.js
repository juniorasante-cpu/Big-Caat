// Task Manager Application
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.currentCategory = 'all';
        this.searchTerm = '';
        this.sortBy = 'date-added';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.render();
        this.checkDarkMode();
    }

    setupEventListeners() {
        // Form
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.render();
            });
        });

        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentCategory = e.target.dataset.category;
                this.render();
            });
        });

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.render();
        });

        // Sort
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.sortBy = e.target.value;
            this.render();
        });

        // Action buttons
        document.getElementById('clearCompletedBtn').addEventListener('click', () => {
            this.clearCompleted();
        });

        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportTasks();
        });

        document.getElementById('deleteAllBtn').addEventListener('click', () => {
            if (confirm('Are you sure you want to delete all tasks?')) {
                this.deleteAll();
            }
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    addTask() {
        const taskInput = document.getElementById('taskInput');
        const priority = document.getElementById('prioritySelect').value;
        const category = document.getElementById('categorySelect').value;
        const dueDate = document.getElementById('dueDateInput').value;

        if (taskInput.value.trim() === '') {
            this.showToast('Please enter a task', 'error');
            return;
        }

        const task = {
            id: Date.now(),
            text: taskInput.value.trim(),
            priority: priority,
            category: category,
            dueDate: dueDate,
            completed: false,
            dateAdded: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveTasks();
        this.render();
        document.getElementById('taskForm').reset();
        this.showToast('Task added successfully!', 'success');
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
        this.showToast('Task deleted', 'success');
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    clearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasks();
        this.render();
        this.showToast(`${completedCount} completed task(s) cleared`, 'success');
    }

    deleteAll() {
        if (this.tasks.length === 0) {
            this.showToast('No tasks to delete', 'warning');
            return;
        }
        this.tasks = [];
        this.saveTasks();
        this.render();
        this.showToast('All tasks deleted', 'success');
    }

    getFilteredTasks() {
        let filtered = this.tasks.filter(task => {
            // Filter by status
            if (this.currentFilter === 'active' && task.completed) return false;
            if (this.currentFilter === 'completed' && !task.completed) return false;
            if (this.currentFilter === 'high' && task.priority !== 'high') return false;

            // Filter by category
            if (this.currentCategory !== 'all' && task.category !== this.currentCategory) return false;

            // Filter by search term
            if (this.searchTerm && !task.text.toLowerCase().includes(this.searchTerm)) return false;

            return true;
        });

        // Sort tasks
        filtered.sort((a, b) => {
            switch (this.sortBy) {
                case 'due-date':
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                case 'priority':
                    const priorityOrder = { high: 0, medium: 1, low: 2 };
                    return priorityOrder[a.priority] - priorityOrder[b.priority];
                case 'alphabetical':
                    return a.text.localeCompare(b.text);
                case 'date-added':
                default:
                    return new Date(b.dateAdded) - new Date(a.dateAdded);
            }
        });

        return filtered;
    }

    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString + 'T00:00:00');
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }

    isOverdue(dateString) {
        if (!dateString) return false;
        const date = new Date(dateString + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    }

    render() {
        this.updateStats();
        this.renderTasks();
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const active = total - completed;
        const highPriority = this.tasks.filter(t => t.priority === 'high').length;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('activeTasks').textContent = active;
        document.getElementById('highPriorityTasks').textContent = highPriority;
    }

    renderTasks() {
        const tasksList = document.getElementById('tasksList');
        const emptyMessage = document.getElementById('emptyMessage');
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            tasksList.innerHTML = '';
            emptyMessage.classList.remove('hidden');
            return;
        }

        emptyMessage.classList.add('hidden');
        tasksList.innerHTML = filteredTasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    onchange="taskManager.toggleTask(${task.id})"
                >
                <div class="task-content">
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <div class="task-meta">
                        <span class="task-badge priority-${task.priority}">
                            ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>
                        <span class="task-badge category-badge">
                            ${task.category}
                        </span>
                        ${task.dueDate ? `
                            <span class="task-badge due-date-badge ${this.isOverdue(task.dueDate) ? 'overdue' : ''}">
                                📅 ${this.formatDate(task.dueDate)}
                                ${this.isOverdue(task.dueDate) && !task.completed ? ' (Overdue)' : ''}
                            </span>
                        ` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn delete-btn" onclick="taskManager.deleteTask(${task.id})" title="Delete">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    exportTasks() {
        if (this.tasks.length === 0) {
            this.showToast('No tasks to export', 'warning');
            return;
        }

        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showToast('Tasks exported successfully!', 'success');
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        const stored = localStorage.getItem('tasks');
        return stored ? JSON.parse(stored) : [];
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        this.updateThemeToggle();
    }

    checkDarkMode() {
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        }
        this.updateThemeToggle();
    }

    updateThemeToggle() {
        const isDarkMode = document.body.classList.contains('dark-mode');
        document.getElementById('themeToggle').textContent = isDarkMode ? '☀️' : '🌙';
    }
}

// Initialize the app
const taskManager = new TaskManager();