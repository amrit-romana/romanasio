// Projects Manager - Display Projects on Projects Page

class ProjectsManager {
    constructor() {
        this.projects = [];
        this.filteredProjects = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.loadProjects();
        this.setupFilterButtons();
        this.displayProjects();
    }

    loadProjects() {
        const stored = localStorage.getItem('portfolio-projects');
        this.projects = stored ? JSON.parse(stored) : [];
    }

    setupFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.filterProjects();
                this.displayProjects();
            });
        });
    }

    filterProjects() {
        if (this.currentFilter === 'all') {
            this.filteredProjects = this.projects;
        } else {
            this.filteredProjects = this.projects.filter(p => p.category === this.currentFilter);
        }
    }

    displayProjects() {
        const container = document.getElementById('projects-container');
        const noProjectsMsg = document.getElementById('no-projects-msg');

        this.filterProjects();

        if (this.filteredProjects.length === 0) {
            container.innerHTML = '';
            if (this.currentFilter === 'all' && this.projects.length === 0) {
                noProjectsMsg.style.display = 'block';
            } else {
                const empty = document.createElement('div');
                empty.className = 'empty-state';
                empty.innerHTML = '<p>No projects in this category yet.</p>';
                container.appendChild(empty);
            }
            return;
        }

        noProjectsMsg.style.display = 'none';
        container.innerHTML = '';

        this.filteredProjects.forEach(project => {
            const card = this.createProjectCard(project);
            container.appendChild(card);
        });
    }

    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-image" ${project.gradient ? `style="background: ${project.gradient};"` : ''}>
                ${project.image ? `<img src="${project.image}" alt="${project.title}">` : ''}
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                ${project.link ? `<a href="${project.link}" target="_blank" class="project-link">View Project →</a>` : ''}
            </div>
        `;
        return card;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('projects-container')) {
        new ProjectsManager();
    }
});
