# 🚀 Améliorations du Projet Portfolio IA

## Vue d'ensemble des améliorations

Ce document décrit les améliorations apportées au projet fil rouge du cours pour le rendre plus professionnel et moderne.

---

## 📋 **Semaine 1 - Améliorations HTML/CSS**

### Nouvelles fonctionnalités ajoutées :

#### 1. **Animations CSS avancées**
```css
/* Animation d'apparition au scroll */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in-up {
    animation: fadeInUp 0.6s ease-out;
}

/* Animation des cartes au hover */
.project-card {
    position: relative;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
    opacity: 0;
    transition: opacity 0.3s;
}

.project-card:hover::before {
    opacity: 1;
}

.project-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0,0,0,0.2);
}
```

#### 2. **Hero Section améliorée**
```html
<section id="hero" class="hero-enhanced">
    <div class="hero-background">
        <div class="gradient-overlay"></div>
        <div class="particles"></div>
    </div>
    <div class="hero-content">
        <span class="hero-label">Portfolio 2024</span>
        <h1 class="hero-title">
            <span class="text-gradient">Intelligence Artificielle</span>
            <br>& Machine Learning
        </h1>
        <p class="hero-description">
            Découvrez mes projets innovants en IA, du traitement du langage naturel 
            à la vision par ordinateur
        </p>
        <div class="hero-buttons">
            <a href="#projets" class="btn btn-primary btn-lg">
                <span>Voir mes projets</span>
                <svg><!-- Icône flèche --></svg>
            </a>
            <a href="#contact" class="btn btn-outline btn-lg">
                Me contacter
            </a>
        </div>
        <div class="hero-stats">
            <div class="stat-item">
                <span class="stat-number">15+</span>
                <span class="stat-label">Projets IA</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">5+</span>
                <span class="stat-label">Technologies</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">100%</span>
                <span class="stat-label">Open Source</span>
            </div>
        </div>
    </div>
</section>
```

#### 3. **Système de grille avancé**
```css
/* Grid avec zones nommées pour layouts complexes */
.portfolio-layout {
    display: grid;
    grid-template-areas:
        "featured featured featured"
        "project1 project2 project3"
        "project4 project5 project6";
    gap: 2rem;
}

.featured-project {
    grid-area: featured;
    min-height: 400px;
}

/* Responsive grid avec auto-placement intelligent */
@media (max-width: 1024px) {
    .portfolio-layout {
        grid-template-areas:
            "featured featured"
            "project1 project2"
            "project3 project4"
            "project5 project6";
    }
}

@media (max-width: 768px) {
    .portfolio-layout {
        grid-template-areas:
            "featured"
            "project1"
            "project2"
            "project3"
            "project4"
            "project5"
            "project6";
    }
}
```

#### 4. **Formulaire moderne avec validation visuelle**
```html
<form class="contact-form-enhanced">
    <div class="form-row">
        <div class="form-group">
            <label for="name">Nom complet</label>
            <div class="input-wrapper">
                <input type="text" id="name" name="name" required>
                <span class="input-icon">👤</span>
                <span class="validation-icon"></span>
            </div>
            <span class="error-message"></span>
        </div>
        
        <div class="form-group">
            <label for="email">Email</label>
            <div class="input-wrapper">
                <input type="email" id="email" name="email" required>
                <span class="input-icon">📧</span>
                <span class="validation-icon"></span>
            </div>
            <span class="error-message"></span>
        </div>
    </div>
    
    <div class="form-group">
        <label for="subject">Sujet</label>
        <select id="subject" name="subject" required>
            <option value="">Choisissez un sujet...</option>
            <option value="collaboration">Collaboration</option>
            <option value="question">Question technique</option>
            <option value="autre">Autre</option>
        </select>
    </div>
    
    <div class="form-group">
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="6" required></textarea>
        <span class="char-counter">0 / 500</span>
    </div>
    
    <button type="submit" class="btn btn-primary btn-submit">
        <span class="btn-text">Envoyer le message</span>
        <span class="btn-loading" style="display: none;">
            <span class="spinner"></span> Envoi en cours...
        </span>
    </button>
</form>
```

---

## 🎯 **Semaine 2 - Améliorations JavaScript**

### Nouvelles fonctionnalités :

#### 1. **Système de filtres avancé avec animations**
```javascript
class ProjectFilter {
    constructor() {
        this.projects = [];
        this.activeFilters = new Set(['all']);
        this.init();
    }

    init() {
        this.loadProjects();
        this.setupFilters();
        this.setupSearch();
        this.setupSort();
    }

    async loadProjects() {
        try {
            const response = await fetch('data/projects.json');
            this.projects = await response.json();
            this.displayProjects(this.projects);
        } catch (error) {
            this.showError('Erreur de chargement des projets');
        }
    }

    setupFilters() {
        const filterBtns = document.querySelectorAll('[data-filter]');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.toggleFilter(filter);
                this.applyFilters();
            });
        });
    }

    toggleFilter(filter) {
        if (filter === 'all') {
            this.activeFilters.clear();
            this.activeFilters.add('all');
        } else {
            this.activeFilters.delete('all');
            if (this.activeFilters.has(filter)) {
                this.activeFilters.delete(filter);
            } else {
                this.activeFilters.add(filter);
            }
            
            if (this.activeFilters.size === 0) {
                this.activeFilters.add('all');
            }
        }
        this.updateFilterUI();
    }

    applyFilters() {
        let filtered = this.projects;

        // Appliquer les filtres de catégorie
        if (!this.activeFilters.has('all')) {
            filtered = filtered.filter(project => 
                this.activeFilters.has(project.category.toLowerCase())
            );
        }

        // Appliquer la recherche
        const searchTerm = document.querySelector('#search')?.value.toLowerCase();
        if (searchTerm) {
            filtered = filtered.filter(project =>
                project.title.toLowerCase().includes(searchTerm) ||
                project.description.toLowerCase().includes(searchTerm) ||
                project.technologies.some(tech => 
                    tech.toLowerCase().includes(searchTerm)
                )
            );
        }

        // Appliquer le tri
        const sortBy = document.querySelector('#sort-select')?.value;
        if (sortBy) {
            filtered = this.sortProjects(filtered, sortBy);
        }

        this.displayProjects(filtered);
    }

    sortProjects(projects, sortBy) {
        const sorted = [...projects];
        
        switch(sortBy) {
            case 'date-desc':
                return sorted.sort((a, b) => 
                    new Date(b.date) - new Date(a.date)
                );
            case 'date-asc':
                return sorted.sort((a, b) => 
                    new Date(a.date) - new Date(b.date)
                );
            case 'title-asc':
                return sorted.sort((a, b) => 
                    a.title.localeCompare(b.title)
                );
            case 'title-desc':
                return sorted.sort((a, b) => 
                    b.title.localeCompare(a.title)
                );
            default:
                return sorted;
        }
    }

    displayProjects(projects) {
        const grid = document.querySelector('.projects-grid');
        
        // Animation de sortie
        grid.style.opacity = '0';
        
        setTimeout(() => {
            if (projects.length === 0) {
                grid.innerHTML = `
                    <div class="no-results">
                        <svg><!-- Icône recherche vide --></svg>
                        <h3>Aucun projet trouvé</h3>
                        <p>Essayez d'autres filtres ou termes de recherche</p>
                    </div>
                `;
            } else {
                grid.innerHTML = projects.map((project, index) => `
                    <div class="project-card" 
                         style="animation-delay: ${index * 0.1}s"
                         data-aos="fade-up">
                        <div class="project-image-wrapper">
                            <img src="${project.image}" 
                                 alt="${project.title}"
                                 loading="lazy">
                            <div class="project-overlay">
                                <button class="btn-icon" onclick="projectFilter.openModal(${project.id})">
                                    <svg><!-- Icône œil --></svg>
                                </button>
                                <a href="${project.github}" class="btn-icon" target="_blank">
                                    <svg><!-- Icône GitHub --></svg>
                                </a>
                            </div>
                        </div>
                        <div class="project-card-content">
                            <div class="project-header">
                                <span class="category-badge ${project.category.toLowerCase()}">
                                    ${project.category}
                                </span>
                                <span class="project-date">${this.formatDate(project.date)}</span>
                            </div>
                            <h3>${project.title}</h3>
                            <p>${project.description}</p>
                            <div class="project-footer">
                                <div class="project-tags">
                                    ${project.technologies.map(tech => `
                                        <span class="tag">${tech}</span>
                                    `).join('')}
                                </div>
                                <button class="btn-details" onclick="projectFilter.openModal(${project.id})">
                                    Détails →
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
            
            // Animation d'entrée
            grid.style.opacity = '1';
        }, 300);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', { 
            year: 'numeric', 
            month: 'short' 
        });
    }

    openModal(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;

        const modal = new ProjectModal(project);
        modal.show();
    }
}

// Initialiser
const projectFilter = new ProjectFilter();
```

#### 2. **Modal moderne avec navigation**
```javascript
class ProjectModal {
    constructor(project) {
        this.project = project;
        this.modal = this.createModal();
    }

    createModal() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-container">
                <button class="modal-close" aria-label="Fermer">
                    <svg><!-- Icône X --></svg>
                </button>
                
                <div class="modal-content">
                    <div class="modal-image">
                        <img src="${this.project.image}" alt="${this.project.title}">
                    </div>
                    
                    <div class="modal-body">
                        <div class="modal-header">
                            <span class="category-badge ${this.project.category.toLowerCase()}">
                                ${this.project.category}
                            </span>
                            <span class="modal-date">${this.formatDate(this.project.date)}</span>
                        </div>
                        
                        <h2>${this.project.title}</h2>
                        
                        <div class="modal-description">
                            ${this.project.fullDescription || this.project.description}
                        </div>
                        
                        <div class="modal-section">
                            <h3>🛠 Technologies utilisées</h3>
                            <div class="tech-grid">
                                ${this.project.technologies.map(tech => `
                                    <div class="tech-item">
                                        <span class="tech-icon">${this.getTechIcon(tech)}</span>
                                        <span class="tech-name">${tech}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        ${this.project.features ? `
                            <div class="modal-section">
                                <h3>✨ Fonctionnalités principales</h3>
                                <ul class="features-list">
                                    ${this.project.features.map(feature => `
                                        <li>${feature}</li>
                                    `).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        
                        ${this.project.challenges ? `
                            <div class="modal-section">
                                <h3>🎯 Défis relevés</h3>
                                <p>${this.project.challenges}</p>
                            </div>
                        ` : ''}
                        
                        <div class="modal-actions">
                            ${this.project.github ? `
                                <a href="${this.project.github}" 
                                   class="btn btn-primary" 
                                   target="_blank">
                                    <svg><!-- Icône GitHub --></svg>
                                    Voir le code
                                </a>
                            ` : ''}
                            ${this.project.demo ? `
                                <a href="${this.project.demo}" 
                                   class="btn btn-outline" 
                                   target="_blank">
                                    <svg><!-- Icône lien externe --></svg>
                                    Voir la démo
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.setupEvents(modal);
        return modal;
    }

    setupEvents(modal) {
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        closeBtn.addEventListener('click', () => this.close());
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) this.close();
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    show() {
        document.body.appendChild(this.modal);
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            this.modal.classList.add('active');
        }, 10);
    }

    close() {
        this.modal.classList.remove('active');
        
        setTimeout(() => {
            document.body.removeChild(this.modal);
            document.body.style.overflow = '';
        }, 300);
    }

    getTechIcon(tech) {
        const icons = {
            'Python': '🐍',
            'JavaScript': '⚡',
            'TensorFlow': '🧠',
            'PyTorch': '🔥',
            'React': '⚛️',
            'Node.js': '💚',
            'Flask': '🌶️',
            'Django': '🎸'
        };
        return icons[tech] || '🔧';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', { 
            year: 'numeric', 
            month: 'long' 
        });
    }
}
```

#### 3. **Thème sombre amélioré avec préférence système**
```javascript
class ThemeManager {
    constructor() {
        this.theme = this.getInitialTheme();
        this.init();
    }

    getInitialTheme() {
        // Vérifier le localStorage
        const saved = localStorage.getItem('theme');
        if (saved) return saved;

        // Vérifier la préférence système
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }

        return 'light';
    }

    init() {
        this.applyTheme(this.theme);
        this.setupToggle();
        this.watchSystemPreference();
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.theme = theme;
        localStorage.setItem('theme', theme);
        this.updateToggleIcon();
    }

    toggle() {
        const newTheme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        
        // Animation de transition
        document.documentElement.classList.add('theme-transition');
        setTimeout(() => {
            document.documentElement.classList.remove('theme-transition');
        }, 300);
    }

    setupToggle() {
        const toggle = document.querySelector('#theme-toggle');
        if (toggle) {
            toggle.addEventListener('click', () => this.toggle());
        }
    }

    updateToggleIcon() {
        const toggle = document.querySelector('#theme-toggle');
        if (!toggle) return;

        const icon = this.theme === 'light' ? '🌙' : '☀️';
        toggle.textContent = icon;
    }

    watchSystemPreference() {
        if (!window.matchMedia) return;

        const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        darkModeQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                this.applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
}

// CSS Variables pour les thèmes
/*
:root[data-theme="light"] {
    --bg-primary: #ffffff;
    --bg-secondary: #f8f9fa;
    --text-primary: #1a1a1a;
    --text-secondary: #6c757d;
    --border-color: #dee2e6;
    --shadow: rgba(0, 0, 0, 0.1);
}

:root[data-theme="dark"] {
    --bg-primary: #1a1a1a;
    --bg-secondary: #2d2d2d;
    --text-primary: #ffffff;
    --text-secondary: #a0a0a0;
    --border-color: #404040;
    --shadow: rgba(0, 0, 0, 0.3);
}

.theme-transition {
    transition: background-color 0.3s ease, color 0.3s ease;
}
*/

// Initialiser
const themeManager = new ThemeManager();
```

#### 4. **Animation d'apparition au scroll (Intersection Observer)**
```javascript
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        this.observe();
    }

    observe() {
        const elements = document.querySelectorAll('[data-aos]');
        elements.forEach(el => this.observer.observe(el));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animation = entry.target.dataset.aos;
                entry.target.classList.add('aos-animate', `aos-${animation}`);
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// CSS pour les animations
/*
[data-aos] {
    opacity: 0;
    transition: opacity 0.6s ease, transform 0.6s ease;
}

[data-aos].aos-animate {
    opacity: 1;
}

[data-aos="fade-up"].aos-animate {
    animation: fadeInUp 0.6s ease forwards;
}

[data-aos="fade-in"].aos-animate {
    animation: fadeIn 0.6s ease forwards;
}

[data-aos="slide-left"].aos-animate {
    animation: slideInLeft 0.6s ease forwards;
}

[data-aos="slide-right"].aos-animate {
    animation: slideInRight 0.6s ease forwards;
}

[data-aos="zoom-in"].aos-animate {
    animation: zoomIn 0.6s ease forwards;
}
*/

// Initialiser
const scrollAnimations = new ScrollAnimations();
```

---

## 🗄️ **Semaine 3 - Améliorations PHP/MySQL**

### Nouvelles fonctionnalités :

#### 1. **Architecture MVC simplifiée**
```
project/
├── config/
│   ├── database.php
│   └── config.php
├── includes/
│   ├── header.php
│   ├── footer.php
│   └── functions.php
├── models/
│   ├── Project.php
│   └── Contact.php
├── controllers/
│   ├── ProjectController.php
│   └── ContactController.php
├── views/
│   ├── home.php
│   ├── projects.php
│   ├── project-detail.php
│   └── contact.php
├── admin/
│   ├── login.php
│   ├── dashboard.php
│   └── projects.php
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
└── index.php
```

#### 2. **Classe Project (Model)**
```php
<?php
// models/Project.php

class Project {
    private $pdo;
    
    public function __construct($pdo) {
        $this->pdo = $pdo;
    }
    
    /**
     * Récupérer tous les projets avec pagination
     */
    public function getAll($page = 1, $perPage = 9, $category = null) {
        $offset = ($page - 1) * $perPage;
        
        $sql = "SELECT * FROM projects";
        $params = [];
        
        if ($category) {
            $sql .= " WHERE category = ?";
            $params[] = $category;
        }
        
        $sql .= " ORDER BY created_at DESC LIMIT ? OFFSET ?";
        $params[] = $perPage;
        $params[] = $offset;
        
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Récupérer un projet par son ID
     */
    public function getById($id) {
        $stmt = $this->pdo->prepare("SELECT * FROM projects WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    /**
     * Rechercher des projets
     */
    public function search($query) {
        $searchTerm = "%{$query}%";
        
        $sql = "SELECT * FROM projects 
                WHERE title LIKE ? 
                OR description LIKE ? 
                OR technologies LIKE ?
                ORDER BY created_at DESC";
        
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$searchTerm, $searchTerm, $searchTerm]);
        
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Créer un nouveau projet
     */
    public function create($data) {
        $sql = "INSERT INTO projects 
                (title, description, full_description, image, category, 
                 technologies, github_url, demo_url, featured) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        $stmt = $this->pdo->prepare($sql);
        
        return $stmt->execute([
            $data['title'],
            $data['description'],
            $data['full_description'] ?? null,
            $data['image'] ?? null,
            $data['category'],
            $data['technologies'],
            $data['github_url'] ?? null,
            $data['demo_url'] ?? null,
            $data['featured'] ?? 0
        ]);
    }
    
    /**
     * Mettre à jour un projet
     */
    public function update($id, $data) {
        $sql = "UPDATE projects SET
                title = ?,
                description = ?,
                full_description = ?,
                image = ?,
                category = ?,
                technologies = ?,
                github_url = ?,
                demo_url = ?,
                featured = ?
                WHERE id = ?";
        
        $stmt = $this->pdo->prepare($sql);
        
        return $stmt->execute([
            $data['title'],
            $data['description'],
            $data['full_description'] ?? null,
            $data['image'] ?? null,
            $data['category'],
            $data['technologies'],
            $data['github_url'] ?? null,
            $data['demo_url'] ?? null,
            $data['featured'] ?? 0,
            $id
        ]);
    }
    
    /**
     * Supprimer un projet
     */
    public function delete($id) {
        // Récupérer l'image pour la supprimer
        $project = $this->getById($id);
        
        // Supprimer de la base
        $stmt = $this->pdo->prepare("DELETE FROM projects WHERE id = ?");
        $result = $stmt->execute([$id]);
        
        // Supprimer l'image physique
        if ($result && $project && !empty($project['image'])) {
            $imagePath = "../" . $project['image'];
            if (file_exists($imagePath)) {
                unlink($imagePath);
            }
        }
        
        return $result;
    }
    
    /**
     * Compter les projets
     */
    public function count($category = null) {
        $sql = "SELECT COUNT(*) FROM projects";
        $params = [];
        
        if ($category) {
            $sql .= " WHERE category = ?";
            $params[] = $category;
        }
        
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        
        return $stmt->fetchColumn();
    }
    
    /**
     * Récupérer les projets mis en avant
     */
    public function getFeatured($limit = 3) {
        $sql = "SELECT * FROM projects 
                WHERE featured = 1 
                ORDER BY created_at DESC 
                LIMIT ?";
        
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$limit]);
        
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Récupérer les statistiques
     */
    public function getStats() {
        $stats = [];
        
        // Total des projets
        $stats['total'] = $this->count();
        
        // Par catégorie
        $stmt = $this->pdo->query(
            "SELECT category, COUNT(*) as count 
             FROM projects 
             GROUP BY category"
        );
        $stats['by_category'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Projet le plus récent
        $stmt = $this->pdo->query(
            "SELECT * FROM projects 
             ORDER BY created_at DESC 
             LIMIT 1"
        );
        $stats['latest'] = $stmt->fetch(PDO::FETCH_ASSOC);
        
        return $stats;
    }
}
```

#### 3. **Système de gestion d'erreurs centralisé**
```php
<?php
// includes/functions.php

/**
 * Afficher un message flash
 */
function setFlash($type, $message) {
    $_SESSION['flash'] = [
        'type' => $type,
        'message' => $message
    ];
}

/**
 * Récupérer et supprimer le message flash
 */
function getFlash() {
    if (isset($_SESSION['flash'])) {
        $flash = $_SESSION['flash'];
        unset($_SESSION['flash']);
        return $flash;
    }
    return null;
}

/**
 * Afficher le HTML du message flash
 */
function displayFlash() {
    $flash = getFlash();
    if ($flash) {
        $type = htmlspecialchars($flash['type']);
        $message = htmlspecialchars($flash['message']);
        echo "<div class='alert alert-{$type}'>{$message}</div>";
    }
}

/**
 * Valider et nettoyer une entrée
 */
function sanitize($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

/**
 * Valider un email
 */
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

/**
 * Valider une URL
 */
function validateUrl($url) {
    return filter_var($url, FILTER_VALIDATE_URL);
}

/**
 * Uploader une image avec validation
 */
function uploadImage($file, $directory = 'uploads/') {
    $errors = [];
    
    // Vérifications
    $allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
    $maxSize = 5 * 1024 * 1024; // 5MB
    
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errors[] = "Erreur lors de l'upload";
        return ['success' => false, 'errors' => $errors];
    }
    
    if (!in_array($file['type'], $allowedTypes)) {
        $errors[] = "Type de fichier non autorisé (JPG, PNG, GIF, WebP uniquement)";
    }
    
    if ($file['size'] > $maxSize) {
        $errors[] = "Fichier trop volumineux (max 5MB)";
    }
    
    // Vérifier si c'est vraiment une image
    $imageInfo = getimagesize($file['tmp_name']);
    if ($imageInfo === false) {
        $errors[] = "Le fichier n'est pas une image valide";
    }
    
    if (!empty($errors)) {
        return ['success' => false, 'errors' => $errors];
    }
    
    // Créer le dossier si nécessaire
    if (!is_dir($directory)) {
        mkdir($directory, 0755, true);
    }
    
    // Générer un nom unique et sécurisé
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid('img_', true) . '.' . strtolower($extension);
    $destination = $directory . $filename;
    
    // Déplacer le fichier
    if (move_uploaded_file($file['tmp_name'], $destination)) {
        // Optimiser l'image (optionnel)
        optimizeImage($destination, $imageInfo[2]);
        
        return ['success' => true, 'filename' => $destination];
    }
    
    return ['success' => false, 'errors' => ['Erreur lors de la sauvegarde']];
}

/**
 * Optimiser une image
 */
function optimizeImage($filepath, $imageType) {
    $maxWidth = 1200;
    $maxHeight = 800;
    $quality = 85;
    
    list($width, $height) = getimagesize($filepath);
    
    // Calculer les nouvelles dimensions
    $ratio = min($maxWidth / $width, $maxHeight / $height);
    if ($ratio < 1) {
        $newWidth = $width * $ratio;
        $newHeight = $height * $ratio;
        
        // Créer une nouvelle image
        $newImage = imagecreatetruecolor($newWidth, $newHeight);
        
        // Charger l'image source
        switch ($imageType) {
            case IMAGETYPE_JPEG:
                $source = imagecreatefromjpeg($filepath);
                break;
            case IMAGETYPE_PNG:
                $source = imagecreatefrompng($filepath);
                imagealphablending($newImage, false);
                imagesavealpha($newImage, true);
                break;
            case IMAGETYPE_GIF:
                $source = imagecreatefromgif($filepath);
                break;
            default:
                return;
        }
        
        // Redimensionner
        imagecopyresampled($newImage, $source, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);
        
        // Sauvegarder
        switch ($imageType) {
            case IMAGETYPE_JPEG:
                imagejpeg($newImage, $filepath, $quality);
                break;
            case IMAGETYPE_PNG:
                imagepng($newImage, $filepath, 9);
                break;
            case IMAGETYPE_GIF:
                imagegif($newImage, $filepath);
                break;
        }
        
        imagedestroy($source);
        imagedestroy($newImage);
    }
}

/**
 * Générer une pagination
 */
function pagination($currentPage, $totalPages, $url) {
    if ($totalPages <= 1) return '';
    
    $html = '<nav class="pagination">';
    $html .= '<ul>';
    
    // Bouton précédent
    if ($currentPage > 1) {
        $html .= "<li><a href='{$url}?page=" . ($currentPage - 1) . "'>&laquo; Précédent</a></li>";
    }
    
    // Numéros de page
    for ($i = 1; $i <= $totalPages; $i++) {
        $active = ($i == $currentPage) ? 'class="active"' : '';
        $html .= "<li {$active}><a href='{$url}?page={$i}'>{$i}</a></li>";
    }
    
    // Bouton suivant
    if ($currentPage < $totalPages) {
        $html .= "<li><a href='{$url}?page=" . ($currentPage + 1) . "'>Suivant &raquo;</a></li>";
    }
    
    $html .= '</ul>';
    $html .= '</nav>';
    
    return $html;
}

/**
 * Protéger contre les attaques CSRF
 */
function generateCsrfToken() {
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function validateCsrfToken($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

/**
 * Vérifier si l'utilisateur est admin
 */
function isAdmin() {
    return isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;
}

/**
 * Rediriger si non admin
 */
function requireAdmin() {
    if (!isAdmin()) {
        header('Location: /admin/login.php');
        exit;
    }
}
```

---

## 🔐 **Semaine 4 - Améliorations Admin**

### Nouvelles fonctionnalités :

#### 1. **Dashboard avec analytics**
```php
<?php
// admin/dashboard.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';
require_once '../models/Project.php';
require_once '../models/Contact.php';

$projectModel = new Project($pdo);
$contactModel = new Contact($pdo);

// Statistiques
$stats = [
    'projects' => $projectModel->getStats(),
    'contacts' => $contactModel->getStats(),
    'recent_messages' => $contactModel->getRecent(5),
    'recent_projects' => $projectModel->getAll(1, 5)
];

include 'includes/header.php';
?>

<div class="admin-dashboard">
    <h1>Dashboard</h1>
    
    <!-- Cartes de statistiques -->
    <div class="stats-grid">
        <div class="stat-card primary">
            <div class="stat-icon">📊</div>
            <div class="stat-content">
                <h3><?php echo $stats['projects']['total']; ?></h3>
                <p>Total Projets</p>
            </div>
            <div class="stat-trend">
                <span class="trend-up">↑ 12%</span>
            </div>
        </div>
        
        <div class="stat-card success">
            <div class="stat-icon">📧</div>
            <div class="stat-content">
                <h3><?php echo $stats['contacts']['total']; ?></h3>
                <p>Messages</p>
            </div>
            <div class="stat-trend">
                <span class="trend-up">↑ 8%</span>
            </div>
        </div>
        
        <div class="stat-card info">
            <div class="stat-icon">👁️</div>
            <div class="stat-content">
                <h3><?php echo number_format($stats['projects']['total_views'] ?? 0); ?></h3>
                <p>Vues totales</p>
            </div>
            <div class="stat-trend">
                <span class="trend-up">↑ 25%</span>
            </div>
        </div>
        
        <div class="stat-card warning">
            <div class="stat-icon">⭐</div>
            <div class="stat-content">
                <h3><?php echo count($stats['recent_projects']); ?></h3>
                <p>Projets récents</p>
            </div>
        </div>
    </div>
    
    <!-- Graphiques -->
    <div class="dashboard-row">
        <div class="dashboard-col-8">
            <div class="card">
                <div class="card-header">
                    <h3>Projets par catégorie</h3>
                </div>
                <div class="card-body">
                    <canvas id="categoryChart"></canvas>
                </div>
            </div>
        </div>
        
        <div class="dashboard-col-4">
            <div class="card">
                <div class="card-header">
                    <h3>Activité récente</h3>
                </div>
                <div class="card-body">
                    <div class="activity-feed">
                        <?php foreach ($stats['recent_messages'] as $msg): ?>
                            <div class="activity-item">
                                <div class="activity-icon">📧</div>
                                <div class="activity-content">
                                    <p><strong><?php echo htmlspecialchars($msg['name']); ?></strong> a envoyé un message</p>
                                    <span class="activity-time"><?php echo timeAgo($msg['created_at']); ?></span>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Actions rapides -->
    <div class="quick-actions">
        <h2>Actions rapides</h2>
        <div class="action-grid">
            <a href="project-add.php" class="action-card">
                <div class="action-icon">➕</div>
                <h3>Nouveau projet</h3>
                <p>Ajouter un projet au portfolio</p>
            </a>
            
            <a href="contacts.php" class="action-card">
                <div class="action-icon">📬</div>
                <h3>Messages</h3>
                <p>Voir les messages reçus</p>
            </a>
            
            <a href="../index.php" target="_blank" class="action-card">
                <div class="action-icon">🌐</div>
                <h3>Voir le site</h3>
                <p>Prévisualiser le portfolio</p>
            </a>
            
            <a href="settings.php" class="action-card">
                <div class="action-icon">⚙️</div>
                <h3>Paramètres</h3>
                <p>Configurer le site</p>
            </a>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
// Graphique des catégories
const ctx = document.getElementById('categoryChart');
new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: <?php echo json_encode(array_column($stats['projects']['by_category'], 'category')); ?>,
        datasets: [{
            data: <?php echo json_encode(array_column($stats['projects']['by_category'], 'count')); ?>,
            backgroundColor: [
                'rgba(102, 126, 234, 0.8)',
                'rgba(118, 75, 162, 0.8)',
                'rgba(237, 100, 166, 0.8)',
                'rgba(255, 154, 158, 0.8)'
            ]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});
</script>

<?php include 'includes/footer.php'; ?>
```

#### 2. **Système de tags dynamiques**
```php
<?php
// Ajout dans la table projects
/*
ALTER TABLE projects ADD COLUMN tags TEXT;
*/

// Dans le formulaire d'ajout/modification
?>
<div class="form-group">
    <label for="tags">Tags</label>
    <div class="tags-input-wrapper">
        <div class="tags-container" id="tags-container"></div>
        <input type="text" 
               id="tags-input" 
               placeholder="Ajouter un tag..."
               autocomplete="off">
    </div>
    <input type="hidden" id="tags" name="tags" value="">
    <div class="tags-suggestions" id="tags-suggestions"></div>
</div>

<script>
class TagsManager {
    constructor(inputId, containerId, hiddenInputId) {
        this.input = document.getElementById(inputId);
        this.container = document.getElementById(containerId);
        this.hiddenInput = document.getElementById(hiddenInputId);
        this.tags = [];
        this.init();
    }

    init() {
        // Charger les tags existants
        const existingTags = this.hiddenInput.value;
        if (existingTags) {
            this.tags = existingTags.split(',').map(tag => tag.trim());
            this.render();
        }

        // Événements
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                this.addTag(this.input.value.trim());
                this.input.value = '';
            }
        });

        this.input.addEventListener('input', () => {
            this.showSuggestions();
        });
    }

    addTag(tag) {
        if (tag && !this.tags.includes(tag)) {
            this.tags.push(tag);
            this.render();
            this.updateHiddenInput();
        }
    }

    removeTag(tag) {
        this.tags = this.tags.filter(t => t !== tag);
        this.render();
        this.updateHiddenInput();
    }

    render() {
        this.container.innerHTML = this.tags.map(tag => `
            <span class="tag-item">
                ${tag}
                <button type="button" 
                        class="tag-remove" 
                        onclick="tagsManager.removeTag('${tag}')">
                    ×
                </button>
            </span>
        `).join('');
    }

    updateHiddenInput() {
        this.hiddenInput.value = this.tags.join(',');
    }

    async showSuggestions() {
        const query = this.input.value.trim();
        if (query.length < 2) return;

        try {
            const response = await fetch(`api/tags-suggestions.php?q=${encodeURIComponent(query)}`);
            const suggestions = await response.json();
            
            // Afficher les suggestions
            const suggestionsEl = document.getElementById('tags-suggestions');
            suggestionsEl.innerHTML = suggestions
                .filter(s => !this.tags.includes(s))
                .map(s => `
                    <div class="tag-suggestion" onclick="tagsManager.addTag('${s}'); tagsManager.input.value = '';">
                        ${s}
                    </div>
                `).join('');
        } catch (error) {
            console.error('Erreur suggestions:', error);
        }
    }
}

const tagsManager = new TagsManager('tags-input', 'tags-container', 'tags');
</script>
```

---

## 📦 **Fonctionnalités Bonus**

### 1. **Export/Import de projets (JSON)**
```php
<?php
// admin/export-projects.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';
require_once '../models/Project.php';

$projectModel = new Project($pdo);
$projects = $projectModel->getAll(1, 1000); // Tous les projets

// Préparer les données
$export = array_map(function($project) {
    // Retirer l'ID pour l'import
    unset($project['id']);
    return $project;
}, $projects);

// Générer le JSON
header('Content-Type: application/json');
header('Content-Disposition: attachment; filename="projects-export-' . date('Y-m-d') . '.json"');
echo json_encode($export, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
```

### 2. **Mode Maintenance**
```php
<?php
// config/config.php
define('MAINTENANCE_MODE', false); // Passer à true pour activer

// includes/header.php - Ajouter au début
if (MAINTENANCE_MODE && !isAdmin()) {
    include 'views/maintenance.php';
    exit;
}
```

### 3. **Système de cache simple**
```php
<?php
// includes/cache.php

class SimpleCache {
    private $cacheDir = '../cache/';
    private $cacheTime = 3600; // 1 heure

    public function get($key) {
        $filename = $this->cacheDir . md5($key) . '.cache';
        
        if (file_exists($filename)) {
            $cache = unserialize(file_get_contents($filename));
            
            if (time() - $cache['time'] < $this->cacheTime) {
                return $cache['data'];
            }
            
            unlink($filename);
        }
        
        return null;
    }

    public function set($key, $data) {
        if (!is_dir($this->cacheDir)) {
            mkdir($this->cacheDir, 0755, true);
        }
        
        $filename = $this->cacheDir . md5($key) . '.cache';
        $cache = [
            'time' => time(),
            'data' => $data
        ];
        
        file_put_contents($filename, serialize($cache));
    }

    public function delete($key) {
        $filename = $this->cacheDir . md5($key) . '.cache';
        if (file_exists($filename)) {
            unlink($filename);
        }
    }

    public function clear() {
        $files = glob($this->cacheDir . '*.cache');
        foreach ($files as $file) {
            unlink($file);
        }
    }
}
```

---

## 🎓 **Ressources Complémentaires**

### Documentation recommandée :
- [MDN Web Docs](https://developer.mozilla.org/)
- [PHP.net Documentation](https://www.php.net/docs.php)
- [W3Schools](https://www.w3schools.com/)
- [CSS Tricks](https://css-tricks.com/)

### Outils utiles :
- **VS Code Extensions** : Live Server, PHP Intelephense, ESLint
- **Design** : Figma, Adobe XD
- **Icons** : Font Awesome, Lucide, Heroicons
- **Fonts** : Google Fonts
- **Colors** : Coolors.co, Adobe Color

### Extensions possibles du projet :
1. Blog intégré
2. Système de commentaires
3. Newsletter
4. Multilingue (FR/EN)
5. PWA (Progressive Web App)
6. API REST
7. Intégration GitHub API
8. Analytics personnalisés
9. Système de likes
10. Mode présentationPourquoi ces améliorations ?

### 🎯 **Pourquoi ces améliorations ?**

1. **Plus professionnel** : Design moderne, animations fluides
2. **Meilleures pratiques** : Architecture MVC, sécurité renforcée
3. **Expérience utilisateur** : Interactions fluides, feedbacks visuels
4. **Maintenabilité** : Code organisé, réutilisable
5. **Performance** : Cache, optimisation images, lazy loading
6. **Accessibilité** : ARIA labels, navigation clavier
7. **SEO** : Structure sémantique, meta tags

---

**Prochaines étapes** : Intégrer ces améliorations progressivement dans le curriculum en fonction du niveau des étudiants.
