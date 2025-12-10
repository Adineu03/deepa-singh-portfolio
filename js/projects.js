// Projects data
const projectsData = [
    {
        id: 1,
        title: 'SSIB Automation Platform',
        company: 'Maersk',
        description: 'Built comprehensive test automation framework for shipping platform, improving test coverage by 80% and reducing manual testing effort.',
        technologies: ['Java', 'Selenium', 'REST Assured', 'Jenkins', 'Docker'],
        icon: 'fa-ship',
        highlights: [
            'Automated 500+ test scenarios',
            'Integrated with CI/CD pipeline',
            'Reduced regression testing time by 70%'
        ]
    },
    {
        id: 2,
        title: 'AI-Driven Fintech Application',
        company: 'HighRadius',
        description: 'Developed and tested B2B cloud application with AI chatbot integration, focusing on performance optimization and deployment automation.',
        technologies: ['Python', 'Machine Learning', 'API Testing', 'Cloud Deployment'],
        icon: 'fa-robot',
        highlights: [
            'Implemented AI chatbot functionality',
            'Optimized application performance',
            'Automated deployment workflows'
        ]
    },
    {
        id: 3,
        title: 'Scenario Stability Intelligence Dashboard',
        company: 'Maersk',
        description: 'Created ML model for predicting test scenario stability with real-time monitoring dashboard for predictive and prescriptive analysis.',
        technologies: ['Python', 'ML', 'Grafana', 'DataDog', 'REST APIs'],
        icon: 'fa-chart-line',
        highlights: [
            'Built ML prediction model',
            'Real-time stability monitoring',
            'Reduced test failures by 40%'
        ]
    },
    {
        id: 4,
        title: 'Telikos Platform Optimization',
        company: 'Maersk',
        description: 'Streamlined logistics operations through comprehensive testing strategy, improved UI/UX testing, and built robust automation frameworks.',
        technologies: ['Cucumber', 'Selenium', 'Cypress', 'Performance Testing'],
        icon: 'fa-cogs',
        highlights: [
            'Enhanced logistics efficiency',
            'Improved UI/UX test coverage',
            'Built scalable test frameworks'
        ]
    }
];

// Render projects
function renderProjects() {
    const container = document.getElementById('projects-container');
    
    projectsData.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.setAttribute('data-aos', 'fade-up');
        projectCard.setAttribute('data-aos-delay', index * 100);
        
        projectCard.innerHTML = `
            <div class="project-image">
                <i class="fas ${project.icon}"></i>
                <div class="project-overlay">
                    <div class="project-links">
                        <a href="#" class="view-details" data-project="${project.id}">View Details</a>
                    </div>
                </div>
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p class="project-company">${project.company}</p>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        `;
        
        container.appendChild(projectCard);
    });
    
    // Add click handlers for project details
    document.querySelectorAll('.view-details').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-project');
            showProjectModal(projectId);
        });
    });
}

// Create and show project modal
function showProjectModal(projectId) {
    const project = projectsData.find(p => p.id == projectId);
    if (!project) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <div class="modal-header">
                <i class="fas ${project.icon}"></i>
                <h2>${project.title}</h2>
                <p class="modal-company">${project.company}</p>
            </div>
            <div class="modal-body">
                <p class="modal-description">${project.description}</p>
                <h3>Key Highlights</h3>
                <ul class="modal-highlights">
                    ${project.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                </ul>
                <h3>Technologies Used</h3>
                <div class="modal-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        closeModal(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
}

function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.remove();
    }, 300);
}

// Initialize projects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderProjects();
});

// Add modal styles dynamically
const modalStyles = `
    <style>
    .project-modal {
        display: flex;
        position: fixed;
        z-index: 2000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
    }
    
    .project-modal.show {
        opacity: 1;
        visibility: visible;
    }
    
    .modal-content {
        background-color: white;
        padding: 2.5rem;
        border-radius: var(--border-radius);
        box-shadow: 0 5px 30px rgba(0, 0, 0, 0.3);
        max-width: 600px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    }
    
    .project-modal.show .modal-content {
        transform: scale(1);
    }
    
    .modal-close {
        position: absolute;
        right: 1.5rem;
        top: 1.5rem;
        font-size: 2rem;
        cursor: pointer;
        color: var(--text-light);
        transition: color 0.3s ease;
    }
    
    .modal-close:hover {
        color: var(--text-color);
    }
    
    .modal-header {
        text-align: center;
        margin-bottom: 2rem;
    }
    
    .modal-header i {
        font-size: 3rem;
        color: var(--secondary-color);
        margin-bottom: 1rem;
    }
    
    .modal-header h2 {
        color: var(--primary-color);
        margin-bottom: 0.5rem;
    }
    
    .modal-company {
        color: var(--text-light);
        font-size: 1.125rem;
    }
    
    .modal-body h3 {
        color: var(--primary-color);
        margin: 2rem 0 1rem;
        font-size: 1.25rem;
    }
    
    .modal-description {
        color: var(--text-color);
        line-height: 1.8;
        margin-bottom: 2rem;
    }
    
    .modal-highlights {
        list-style: none;
        padding: 0;
    }
    
    .modal-highlights li {
        position: relative;
        padding-left: 1.5rem;
        margin-bottom: 0.75rem;
        color: var(--text-color);
    }
    
    .modal-highlights li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--secondary-color);
        font-weight: bold;
    }
    
    .modal-tech {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .project-company {
        color: var(--text-light);
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
    }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', modalStyles);