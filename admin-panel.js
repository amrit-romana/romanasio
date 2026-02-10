// Admin Panel JavaScript

class AdminPanel {
    constructor() {
        this.projects = [];
        this.init();
    }

    init() {
        this.setupTabNavigation();
        this.setupFormListeners();
        this.setupModalListeners();
        this.loadProjects();
        this.displayProjects();
    }

    setupTabNavigation() {
        const menuItems = document.querySelectorAll('.admin-menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                if (item.dataset.tab) {
                    e.preventDefault();
                    this.switchTab(item.dataset.tab);
                }
            });
        });

        const switchTabLinks = document.querySelectorAll('.switch-tab');
        switchTabLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = link.dataset.tab;
                this.switchTab(tab);
                this.highlightMenuItem(tab);
            });
        });
    }

    switchTab(tabName) {
        const tabs = document.querySelectorAll('.admin-tab');
        const menuItems = document.querySelectorAll('.admin-menu-item');

        tabs.forEach(tab => tab.classList.remove('active'));
        menuItems.forEach(item => item.classList.remove('active'));

        const activeTab = document.getElementById(tabName + '-tab');
        if (activeTab) {
            activeTab.classList.add('active');
        }

        const activeMenu = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeMenu) {
            activeMenu.classList.add('active');
        }
    }

    highlightMenuItem(tabName) {
        const menuItems = document.querySelectorAll('.admin-menu-item');
        menuItems.forEach(item => item.classList.remove('active'));
        const targetMenu = document.querySelector(`[data-tab="${tabName}"]`);
        if (targetMenu) {
            targetMenu.classList.add('active');
        }
    }

    setupFormListeners() {
        const addForm = document.getElementById('add-project-form');
        if (addForm) {
            addForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addProject();
            });
        }

        const editForm = document.getElementById('edit-project-form');
        if (editForm) {
            editForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateProject();
            });
        }
    }

    setupModalListeners() {
        const modal = document.getElementById('edit-modal');
        const closeButtons = document.querySelectorAll('.modal-close, .modal-close-btn');

        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    addProject() {
        const title = document.getElementById('project-title').value;
        const description = document.getElementById('project-description').value;
        const image = document.getElementById('project-image').value;
        const gradient = document.getElementById('project-gradient').value;
        const link = document.getElementById('project-link').value;
        const category = document.getElementById('project-category').value;
        const tagsStr = document.getElementById('project-tags').value;
        const tags = tagsStr.split(',').map(t => t.trim()).filter(t => t);

        if (!title || !description) {
            this.showNotification('Please fill in required fields', 'error');
            return;
        }

        const project = {
            id: Date.now(),
            title,
            description,
            image,
            gradient: gradient || 'linear-gradient(135deg, #ff6600 0%, #ff9933 100%)',
            link,
            category,
            tags
        };

        this.projects.push(project);
        this.saveProjects();
        this.displayProjects();
        this.resetAddForm();
        this.showNotification('Project added successfully!', 'success');
        this.switchTab('projects');
    }

    updateProject() {
        const id = parseInt(document.getElementById('edit-project-id').value);
        const title = document.getElementById('edit-project-title').value;
        const description = document.getElementById('edit-project-description').value;
        const image = document.getElementById('edit-project-image').value;
        const gradient = document.getElementById('edit-project-gradient').value;
        const link = document.getElementById('edit-project-link').value;
        const category = document.getElementById('edit-project-category').value;
        const tagsStr = document.getElementById('edit-project-tags').value;
        const tags = tagsStr.split(',').map(t => t.trim()).filter(t => t);

        const projectIndex = this.projects.findIndex(p => p.id === id);
        if (projectIndex !== -1) {
            this.projects[projectIndex] = {
                id,
                title,
                description,
                image,
                gradient: gradient || 'linear-gradient(135deg, #ff6600 0%, #ff9933 100%)',
                link,
                category,
                tags
            };
            this.saveProjects();
            this.displayProjects();
            this.closeModal();
            this.showNotification('Project updated successfully!', 'success');
        }
    }

    deleteProject(id) {
        if (confirm('Are you sure you want to delete this project?')) {
            this.projects = this.projects.filter(p => p.id !== id);
            this.saveProjects();
            this.displayProjects();
            this.showNotification('Project deleted', 'info');
        }
    }

    editProject(id) {
        const project = this.projects.find(p => p.id === id);
        if (!project) return;

        document.getElementById('edit-project-id').value = id;
        document.getElementById('edit-project-title').value = project.title;
        document.getElementById('edit-project-description').value = project.description;
        document.getElementById('edit-project-image').value = project.image || '';
        document.getElementById('edit-project-gradient').value = project.gradient;
        document.getElementById('edit-project-link').value = project.link || '';
        document.getElementById('edit-project-category').value = project.category;
        document.getElementById('edit-project-tags').value = project.tags.join(', ');

        this.openModal();
    }

    openModal() {
        const modal = document.getElementById('edit-modal');
        modal.classList.add('show');
    }

    closeModal() {
        const modal = document.getElementById('edit-modal');
        modal.classList.remove('show');
    }

    displayProjects() {
        const list = document.getElementById('projects-list');
        list.innerHTML = '';

        if (this.projects.length === 0) {
            list.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <p>No projects yet. <a href="#" class="switch-tab" data-tab="add">Create your first project</a></p>
                </div>
            `;
            this.setupFormListeners();
            return;
        }

        this.projects.forEach(project => {
            const item = this.createProjectItem(project);
            list.appendChild(item);
        });
    }

    createProjectItem(project) {
        const item = document.createElement('div');
        item.className = 'project-item';
        item.innerHTML = `
            <div class="project-item-image" style="background: ${project.gradient};">
                ${project.image ? `<img src="${project.image}" alt="${project.title}">` : ''}
            </div>
            <div class="project-item-info">
                <h3>${project.title}</h3>
                <p>${project.description.substring(0, 100)}...</p>
                <div class="project-item-tags">
                    ${project.tags.map(tag => `<span class="project-item-tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="project-item-actions">
                <button class="btn-edit" onclick="adminPanel.editProject(${project.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-delete" onclick="adminPanel.deleteProject(${project.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        return item;
    }

    resetAddForm() {
        const form = document.getElementById('add-project-form');
        if (form) form.reset();
    }

    loadProjects() {
        const stored = localStorage.getItem('portfolio-projects');
        this.projects = stored ? JSON.parse(stored) : [];
    }

    saveProjects() {
        localStorage.setItem('portfolio-projects', JSON.stringify(this.projects));
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize admin panel
let adminPanel;
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('add-project-form')) {
        adminPanel = new AdminPanel();
    }
});
