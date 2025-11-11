import { Layout, Sparkles, Database, Shield } from 'lucide-react';

export const weeks = [
  {
    id: 1,
    title: 'Semaine 1',
    subtitle: 'HTML/CSS & Structure',
    duration: '6 heures',
    color: 'bg-blue-100 text-blue-600',
    icon: <Layout className="w-5 h-5" />,
    objectives: [
      'Maîtriser HTML5 sémantique et les bonnes pratiques',
      'Créer des layouts modernes avec Flexbox et CSS Grid',
      'Implémenter un design responsive mobile-first',
      'Ajouter des animations CSS et transitions fluides',
      'Structurer un portfolio professionnel de projets IA'
    ],
    days: [
      {
        title: 'Jour 1 - HTML5 & Démarrage (3h)',
        sections: [
          {
            title: 'Introduction au projet',
            duration: '30 min',
            content: [
              'Présentation du projet fil rouge : Portfolio de Projets IA',
              'Objectifs pédagogiques et livrables attendus',
              'Setup de l\'environnement de développement (VS Code, extensions)',
              'Structure des fichiers du projet'
            ]
          },
          {
            title: 'HTML5 Sémantique',
            duration: '1h',
            content: [
              'Structure d\'un document HTML5',
              'Balises sémantiques : header, nav, main, section, article, footer',
              'Importance de la sémantique pour le SEO et l\'accessibilité',
              'Balises de contenu : h1-h6, p, ul, ol, a, img'
            ],
            codeExample: {
              title: 'Structure HTML de base',
              code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mon Portfolio IA</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <nav>
            <div class="logo">Portfolio IA</div>
            <ul class="nav-links">
                <li><a href="#accueil">Accueil</a></li>
                <li><a href="#projets">Projets</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="hero">
            <h1>Bienvenue sur mon Portfolio</h1>
            <p>Découvrez mes projets en Intelligence Artificielle</p>
        </section>

        <section id="projets">
            <h2>Mes Projets</h2>
            <div class="projects-grid">
                <!-- Les projets seront ajoutés ici -->
            </div>
        </section>
    </main>

    <footer>
        <p>&copy; 2024 Mon Portfolio IA</p>
    </footer>
</body>
</html>`
            }
          },
          {
            title: 'Formulaires HTML',
            duration: '45 min',
            content: [
              'Balise form et attributs (action, method)',
              'Types d\'inputs : text, email, tel, textarea, submit',
              'Labels et accessibilité',
              'Attributs de validation : required, pattern, minlength'
            ],
            codeExample: {
              title: 'Formulaire de contact',
              code: `<section id="contact">
    <h2>Contactez-moi</h2>
    <form class="contact-form">
        <div class="form-group">
            <label for="name">Nom complet</label>
            <input
                type="text"
                id="name"
                name="name"
                required
                minlength="3"
            >
        </div>

        <div class="form-group">
            <label for="email">Email</label>
            <input
                type="email"
                id="email"
                name="email"
                required
            >
        </div>

        <div class="form-group">
            <label for="message">Message</label>
            <textarea
                id="message"
                name="message"
                rows="5"
                required
            ></textarea>
        </div>

        <button type="submit">Envoyer</button>
    </form>
</section>`
            }
          },
          {
            title: 'TP Pratique',
            duration: '45 min',
            content: [
              'Créer la structure HTML complète du portfolio',
              'Page d\'accueil avec hero section',
              'Section projets avec grille',
              'Page contact avec formulaire',
              'Footer avec liens sociaux'
            ],
            exercise: {
              title: 'Exercice : Structure du Portfolio',
              tasks: [
                'Créer un fichier index.html',
                'Ajouter un header avec navigation',
                'Créer une hero section avec titre et description',
                'Ajouter une section projets (vide pour l\'instant)',
                'Créer une section contact avec formulaire complet',
                'Ajouter un footer avec informations personnelles'
              ]
            }
          }
        ]
      },
      {
        title: 'Jour 2 - CSS & Design Responsive (3h)',
        sections: [
          {
            title: 'CSS Fondamentaux',
            duration: '45 min',
            content: [
              'Sélecteurs CSS (élément, classe, id, attribut)',
              'Box Model (margin, padding, border, content)',
              'Positionnement (static, relative, absolute, fixed, sticky)',
              'Display (block, inline, inline-block, none)'
            ],
            codeExample: {
              title: 'CSS de base',
              code: `/* Reset et styles globaux */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
}

/* Header et Navigation */
header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

nav {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 1.5rem;
    font-weight: bold;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-links a {
    color: white;
    text-decoration: none;
    transition: opacity 0.3s;
}

.nav-links a:hover {
    opacity: 0.8;
}`
            }
          },
          {
            title: 'Flexbox',
            duration: '45 min',
            content: [
              'Concept de flex container et flex items',
              'Propriétés du container : display, flex-direction, justify-content, align-items',
              'Propriétés des items : flex-grow, flex-shrink, flex-basis',
              'Cas pratiques : navigation, cards, footer'
            ],
            codeExample: {
              title: 'Layout Flexbox',
              code: `/* Hero Section avec Flexbox */
#hero {
    min-height: 500px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 2rem;
}

#hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

#hero p {
    font-size: 1.2rem;
    max-width: 600px;
}

/* Grille de projets avec Flexbox */
.projects-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    padding: 2rem;
}

.project-card {
    flex: 1 1 300px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    overflow: hidden;
    transition: transform 0.3s;
}

.project-card:hover {
    transform: translateY(-5px);
}`
            }
          },
          {
            title: 'CSS Grid',
            duration: '30 min',
            content: [
              'Concept de grid container et grid items',
              'Définir les colonnes et lignes : grid-template-columns/rows',
              'Gap et alignement',
              'Grid pour les layouts complexes'
            ],
            codeExample: {
              title: 'Layout Grid',
              code: `/* Grille de projets avec CSS Grid */
.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
}

.project-card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.project-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.project-card-content {
    padding: 1.5rem;
}

.project-card h3 {
    margin-bottom: 0.5rem;
    color: #667eea;
}

.project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
}

.tag {
    background: #f0f0f0;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.875rem;
}`
            }
          },
          {
            title: 'Responsive Design',
            duration: '30 min',
            content: [
              'Media queries : principe et syntaxe',
              'Breakpoints courants (mobile, tablet, desktop)',
              'Mobile-first approach',
              'Unités responsives : %, vw, vh, rem'
            ],
            codeExample: {
              title: 'Media Queries',
              code: `/* Mobile First - Base styles pour mobile */
.nav-links {
    display: none;
}

.menu-toggle {
    display: block;
}

.projects-grid {
    grid-template-columns: 1fr;
}

/* Tablet - à partir de 768px */
@media (min-width: 768px) {
    .projects-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    #hero h1 {
        font-size: 3rem;
    }
}

/* Desktop - à partir de 1024px */
@media (min-width: 1024px) {
    .nav-links {
        display: flex;
    }

    .menu-toggle {
        display: none;
    }

    .projects-grid {
        grid-template-columns: repeat(3, 1fr);
    }

    #hero h1 {
        font-size: 4rem;
    }
}

/* Large Desktop - à partir de 1440px */
@media (min-width: 1440px) {
    .container {
        max-width: 1400px;
    }
}`
            }
          },
          {
            title: 'TP Pratique',
            duration: '30 min',
            content: [
              'Styliser complètement le portfolio',
              'Créer un design moderne et épuré',
              'Rendre la navigation responsive',
              'Styliser la grille de projets',
              'Améliorer le formulaire de contact'
            ]
          }
        ]
      }
    ],
    deliverable: {
      title: 'Portfolio statique HTML/CSS responsive complet',
      criteria: [
        'Structure HTML sémantique et valide',
        'Design moderne avec dégradés et ombres',
        'Navigation sticky responsive',
        'Grille de projets avec hover effects',
        'Formulaire stylisé et accessible',
        'Responsive sur mobile, tablet et desktop'
      ]
    }
  },
  {
    id: 2,
    title: 'Semaine 2',
    subtitle: 'JavaScript & Interactivité',
    duration: '6 heures',
    color: 'bg-yellow-100 text-yellow-600',
    icon: <Sparkles className="w-5 h-5" />,
    objectives: [
      'Maîtriser les fondamentaux JavaScript ES6+',
      'Manipuler le DOM efficacement',
      'Créer des interactions dynamiques',
      'Gérer des données JSON et générer du contenu'
    ],
    days: [
      {
        title: 'Jour 1 - JavaScript Fondamentaux (3h)',
        sections: [
          {
            title: 'Syntaxe JavaScript de base',
            duration: '45 min',
            content: [
              'Variables : let, const vs var',
              'Types de données : string, number, boolean, array, object',
              'Opérateurs et conditions',
              'Fonctions : déclaration, expression, arrow functions'
            ],
            codeExample: {
              title: 'Bases JavaScript',
              code: `// Variables et constantes
const siteName = "Portfolio IA";
let currentTheme = "light";

// Fonction traditionnelle
function greetUser(name) {
    return "Bonjour " + name;
}

// Arrow function
const greetUserArrow = (name) => \`Bonjour \${name}\`;

// Objets
const project = {
    id: 1,
    title: "Chatbot ML",
    category: "NLP",
    technologies: ["Python", "TensorFlow", "Flask"],
    description: "Un chatbot intelligent utilisant le NLP"
};

// Array et méthodes
const projects = [project];
console.log(projects.length);

// Conditions
if (currentTheme === "dark") {
    console.log("Mode sombre activé");
} else {
    console.log("Mode clair activé");
}

// Boucles
for (let i = 0; i < projects.length; i++) {
    console.log(projects[i].title);
}`
            }
          },
          {
            title: 'DOM Manipulation',
            duration: '1h',
            content: [
              'Sélection d\'éléments : querySelector, querySelectorAll',
              'Modification de contenu : innerHTML, textContent',
              'Modification de styles : classList, style',
              'Événements : addEventListener, types d\'événements'
            ],
            codeExample: {
              title: 'Manipulation du DOM',
              code: `// Sélection d'éléments
const header = document.querySelector('header');
const allLinks = document.querySelectorAll('.nav-links a');
const hero = document.getElementById('hero');

// Modifier le contenu
const title = document.querySelector('h1');
title.textContent = "Nouveau Titre";
title.innerHTML = "<span>Nouveau</span> Titre";

// Modifier les classes
const card = document.querySelector('.project-card');
card.classList.add('active');
card.classList.remove('inactive');
card.classList.toggle('highlight');

// Modifier les styles
card.style.backgroundColor = '#f0f0f0';
card.style.transform = 'scale(1.05)';

// Événements
const button = document.querySelector('.submit-btn');
button.addEventListener('click', function() {
    alert('Bouton cliqué !');
});

// Événement avec arrow function
button.addEventListener('click', () => {
    console.log('Clic détecté');
});

// Événement avec paramètre
allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Lien cliqué:', e.target.textContent);
    });
});`
            }
          },
          {
            title: 'TP Pratique : Interactivité',
            duration: '1h 15min',
            content: [
              'Menu mobile toggle',
              'Thème sombre/clair avec LocalStorage',
              'Bouton scroll to top',
              'Validation formulaire côté client'
            ],
            codeExample: {
              title: 'Menu Toggle',
              code: `// HTML à ajouter
/*
<button class="menu-toggle" aria-label="Toggle menu">
    <span></span>
    <span></span>
    <span></span>
</button>
*/

// JavaScript
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
});

// Fermer le menu en cliquant sur un lien
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('open');
    });
});`
            },
            codeExample2: {
              title: 'Thème Sombre/Clair',
              code: `// HTML
/*
<button id="theme-toggle" aria-label="Toggle theme">
    <span class="sun-icon">☀️</span>
    <span class="moon-icon">🌙</span>
</button>
*/

// JavaScript
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Charger le thème sauvegardé
const savedTheme = localStorage.getItem('theme') || 'light';
body.classList.add(savedTheme + '-theme');

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    }
});

// CSS à ajouter
/*
.light-theme {
    --bg-color: #ffffff;
    --text-color: #333333;
}

.dark-theme {
    --bg-color: #1a1a1a;
    --text-color: #ffffff;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    transition: background-color 0.3s, color 0.3s;
}
*/`
            },
            codeExample3: {
              title: 'Validation Formulaire',
              code: `const contactForm = document.querySelector('.contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset des messages d'erreur
    clearErrors();

    let isValid = true;

    // Validation du nom
    if (nameInput.value.trim().length < 3) {
        showError(nameInput, 'Le nom doit contenir au moins 3 caractères');
        isValid = false;
    }

    // Validation de l'email
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        showError(emailInput, 'Email invalide');
        isValid = false;
    }

    // Validation du message
    if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Le message doit contenir au moins 10 caractères');
        isValid = false;
    }

    if (isValid) {
        showSuccess('Message envoyé avec succès !');
        contactForm.reset();
    }
});

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = document.createElement('span');
    error.className = 'error-message';
    error.textContent = message;
    formGroup.appendChild(error);
    input.classList.add('error');
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
}

function showSuccess(message) {
    const success = document.createElement('div');
    success.className = 'success-message';
    success.textContent = message;
    contactForm.insertAdjacentElement('beforebegin', success);
    setTimeout(() => success.remove(), 3000);
}`
            }
          }
        ]
      },
      {
        title: 'Jour 2 - JavaScript Avancé & JSON (3h)',
        sections: [
          {
            title: 'JSON et données',
            duration: '45 min',
            content: [
              'Format JSON : structure et syntaxe',
              'Conversion : JSON.parse() et JSON.stringify()',
              'Créer un fichier projects.json',
              'Charger des données avec fetch()'
            ],
            codeExample: {
              title: 'Fichier projects.json',
              code: `[
    {
        "id": 1,
        "title": "Chatbot Intelligent",
        "category": "NLP",
        "description": "Un chatbot basé sur le traitement du langage naturel pour répondre aux questions des utilisateurs.",
        "image": "images/chatbot.jpg",
        "technologies": ["Python", "TensorFlow", "Flask", "NLTK"],
        "date": "2024-01",
        "github": "https://github.com/username/chatbot"
    },
    {
        "id": 2,
        "title": "Détection d'Objets",
        "category": "Vision",
        "description": "Système de détection d'objets en temps réel utilisant YOLO.",
        "image": "images/detection.jpg",
        "technologies": ["Python", "OpenCV", "YOLO", "PyTorch"],
        "date": "2024-02",
        "github": "https://github.com/username/object-detection"
    },
    {
        "id": 3,
        "title": "Prédiction de Prix",
        "category": "ML",
        "description": "Modèle de machine learning pour prédire les prix immobiliers.",
        "image": "images/prediction.jpg",
        "technologies": ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
        "date": "2024-03",
        "github": "https://github.com/username/price-prediction"
    }
]`
            }
          },
          {
            title: 'Génération dynamique de contenu',
            duration: '1h',
            content: [
              'Template literals pour créer du HTML',
              'Array methods : forEach, map, filter',
              'Insertion dans le DOM : innerHTML, insertAdjacentHTML',
              'Gestion des événements dynamiques'
            ],
            codeExample: {
              title: 'Charger et afficher les projets',
              code: `// Charger les projets depuis JSON
let allProjects = [];

async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');
        allProjects = await response.json();
        displayProjects(allProjects);
    } catch (error) {
        console.error('Erreur de chargement:', error);
    }
}

// Afficher les projets
function displayProjects(projects) {
    const grid = document.querySelector('.projects-grid');

    const html = projects.map(project => \`
        <div class="project-card" data-id="\${project.id}">
            <img src="\${project.image}" alt="\${project.title}">
            <div class="project-card-content">
                <span class="category-badge">\${project.category}</span>
                <h3>\${project.title}</h3>
                <p>\${project.description}</p>
                <div class="project-tags">
                    \${project.technologies.map(tech =>
                        \`<span class="tag">\${tech}</span>\`
                    ).join('')}
                </div>
                <button class="btn-details">Voir détails</button>
            </div>
        </div>
    \`).join('');

    grid.innerHTML = html;

    // Ajouter les événements
    addProjectEvents();
}

// Charger au démarrage
loadProjects();`
            }
          },
          {
            title: 'TP Pratique : Galerie Dynamique',
            duration: '1h 15min',
            content: [
              'Créer projects.json avec vos données',
              'Générer les cartes de projets dynamiquement',
              'Système de filtres par catégorie',
              'Barre de recherche en temps réel',
              'Modal pour les détails du projet'
            ],
            codeExample: {
              title: 'Filtres par catégorie',
              code: `// HTML des filtres
/*
<div class="filters">
    <button class="filter-btn active" data-category="all">Tous</button>
    <button class="filter-btn" data-category="ML">Machine Learning</button>
    <button class="filter-btn" data-category="NLP">NLP</button>
    <button class="filter-btn" data-category="Vision">Vision</button>
</div>
*/

const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Retirer active de tous les boutons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Ajouter active au bouton cliqué
        btn.classList.add('active');

        const category = btn.dataset.category;

        if (category === 'all') {
            displayProjects(allProjects);
        } else {
            const filtered = allProjects.filter(p => p.category === category);
            displayProjects(filtered);
        }
    });
});`
            },
            codeExample2: {
              title: 'Recherche en temps réel',
              code: `// HTML
/*
<input type="search" id="search" placeholder="Rechercher un projet...">
*/

const searchInput = document.getElementById('search');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = allProjects.filter(project => {
        return project.title.toLowerCase().includes(searchTerm) ||
               project.description.toLowerCase().includes(searchTerm) ||
               project.technologies.some(tech =>
                   tech.toLowerCase().includes(searchTerm)
               );
    });

    displayProjects(filtered);

    // Afficher un message si aucun résultat
    if (filtered.length === 0) {
        document.querySelector('.projects-grid').innerHTML =
            '<p class="no-results">Aucun projet trouvé</p>';
    }
});`
            },
            codeExample3: {
              title: 'Modal de détails',
              code: `// HTML du modal
/*
<div id="modal" class="modal">
    <div class="modal-content">
        <span class="close">&times;</span>
        <div id="modal-body"></div>
    </div>
</div>
*/

const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

function addProjectEvents() {
    const detailBtns = document.querySelectorAll('.btn-details');

    detailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            const projectId = parseInt(card.dataset.id);
            const project = allProjects.find(p => p.id === projectId);

            showModal(project);
        });
    });
}

function showModal(project) {
    modalBody.innerHTML = \`
        <img src="\${project.image}" alt="\${project.title}">
        <h2>\${project.title}</h2>
        <span class="category-badge">\${project.category}</span>
        <p>\${project.description}</p>
        <h3>Technologies utilisées</h3>
        <div class="project-tags">
            \${project.technologies.map(tech =>
                \`<span class="tag">\${tech}</span>\`
            ).join('')}
        </div>
        <a href="\${project.github}" target="_blank" class="btn-github">
            Voir sur GitHub
        </a>
    \`;

    modal.style.display = 'block';
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// CSS du modal
/*
.modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
}

.modal-content {
    background: white;
    margin: 5% auto;
    padding: 2rem;
    max-width: 800px;
    border-radius: 10px;
    position: relative;
}

.close {
    position: absolute;
    right: 1rem;
    top: 1rem;
    font-size: 2rem;
    cursor: pointer;
}
*/`
            }
          }
        ]
      }
    ],
    deliverable: {
      title: 'Site interactif avec galerie dynamique JavaScript',
      criteria: [
        'Menu mobile fonctionnel',
        'Thème clair/sombre avec persistance',
        'Validation formulaire côté client',
        'Projets chargés depuis JSON',
        'Filtres par catégorie fonctionnels',
        'Recherche en temps réel',
        'Modal de détails avec informations complètes'
      ]
    }
  },
  {
    id: 3,
    title: 'Semaine 3',
    subtitle: 'PHP & Base de données',
    duration: '6 heures',
    color: 'bg-purple-100 text-purple-600',
    icon: <Database className="w-5 h-5" />,
    objectives: [
      'Comprendre PHP et sa syntaxe',
      'Créer et manipuler une base de données MySQL',
      'Connecter PHP à MySQL avec PDO',
      'Implémenter les opérations CRUD'
    ],
    days: [
      {
        title: 'Jour 1 - Introduction PHP & MySQL (3h)',
        sections: [
          {
            title: 'Installation et Setup',
            duration: '30 min',
            content: [
              'Installation de XAMPP/WAMP',
              'Démarrer Apache et MySQL',
              'Créer un dossier dans htdocs',
              'Premier script PHP',
              'PHPMyAdmin : interface de gestion MySQL'
            ],
            codeExample: {
              title: 'Premier script PHP',
              code: `<?php
// test.php
echo "Hello from PHP!";

// Variables
$name = "Portfolio";
$year = 2024;

echo "<h1>Bienvenue sur $name</h1>";
echo "<p>Année: $year</p>";

// Tableaux
$technologies = ["HTML", "CSS", "JavaScript", "PHP"];

echo "<ul>";
foreach ($technologies as $tech) {
    echo "<li>$tech</li>";
}
echo "</ul>";

// Fonctions
function greet($name) {
    return "Bonjour, $name!";
}

echo greet("Étudiant");
?>`
            }
          },
          {
            title: 'Syntaxe PHP',
            duration: '45 min',
            content: [
              'Balises PHP : <?php ?>',
              'Variables : $nom',
              'Types : string, int, float, bool, array',
              'Structures de contrôle : if, foreach, while',
              'Fonctions personnalisées',
              'Include et require'
            ],
            codeExample: {
              title: 'Include pour réutiliser du code',
              code: `<!-- header.php -->
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $pageTitle ?? 'Portfolio IA'; ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <nav>
            <div class="logo">Portfolio IA</div>
            <ul class="nav-links">
                <li><a href="index.php">Accueil</a></li>
                <li><a href="projects.php">Projets</a></li>
                <li><a href="contact.php">Contact</a></li>
            </ul>
        </nav>
    </header>
    <main>

<!-- footer.php -->
    </main>
    <footer>
        <p>&copy; <?php echo date('Y'); ?> Portfolio IA</p>
    </footer>
</body>
</html>

<!-- index.php -->
<?php
$pageTitle = "Accueil - Portfolio IA";
include 'includes/header.php';
?>

<section id="hero">
    <h1>Bienvenue sur mon Portfolio</h1>
    <p>Découvrez mes projets en IA</p>
</section>

<?php include 'includes/footer.php'; ?>`
            }
          },
          {
            title: 'MySQL : Bases de données',
            duration: '45 min',
            content: [
              'Créer une base de données',
              'Types de données SQL',
              'Créer des tables',
              'Clés primaires et auto-increment',
              'Contraintes : NOT NULL, UNIQUE',
              'Requêtes de base : SELECT, INSERT, UPDATE, DELETE'
            ],
            codeExample: {
              title: 'Création de la base de données',
              code: `-- Créer la base de données
CREATE DATABASE portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE portfolio_db;

-- Table projects
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255),
    category VARCHAR(50) NOT NULL,
    technologies TEXT,
    github_url VARCHAR(255),
    demo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table contacts
CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des données de test
INSERT INTO projects (title, description, image, category, technologies, github_url)
VALUES
('Chatbot Intelligent', 'Un chatbot basé sur le NLP', 'images/chatbot.jpg', 'NLP', 'Python,TensorFlow,Flask', 'https://github.com/user/chatbot'),
('Détection d\\'Objets', 'Système de détection en temps réel', 'images/detection.jpg', 'Vision', 'Python,OpenCV,YOLO', 'https://github.com/user/detection'),
('Prédiction de Prix', 'ML pour prédire les prix', 'images/prediction.jpg', 'ML', 'Python,Scikit-learn,Pandas', 'https://github.com/user/prediction');`
            }
          },
          {
            title: 'PHP + MySQL avec PDO',
            duration: '1h',
            content: [
              'PDO : PHP Data Objects',
              'Connexion à la base de données',
              'Préparer et exécuter des requêtes',
              'Fetch des résultats',
              'Gestion des erreurs'
            ],
            codeExample: {
              title: 'Connexion PDO',
              code: `<?php
// config/database.php

$host = 'localhost';
$dbname = 'portfolio_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}
?>`
            },
            codeExample2: {
              title: 'Afficher les projets',
              code: `<?php
// projects.php
$pageTitle = "Mes Projets";
include 'includes/header.php';
require_once 'config/database.php';

// Récupérer tous les projets
$stmt = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
$projects = $stmt->fetchAll();
?>

<section id="projects">
    <div class="container">
        <h1>Mes Projets</h1>

        <div class="projects-grid">
            <?php foreach ($projects as $project): ?>
                <div class="project-card">
                    <img src="<?php echo htmlspecialchars($project['image']); ?>"
                         alt="<?php echo htmlspecialchars($project['title']); ?>">
                    <div class="project-card-content">
                        <span class="category-badge">
                            <?php echo htmlspecialchars($project['category']); ?>
                        </span>
                        <h3><?php echo htmlspecialchars($project['title']); ?></h3>
                        <p><?php echo htmlspecialchars($project['description']); ?></p>

                        <?php
                        $techs = explode(',', $project['technologies']);
                        echo '<div class="project-tags">';
                        foreach ($techs as $tech) {
                            echo '<span class="tag">' . htmlspecialchars(trim($tech)) . '</span>';
                        }
                        echo '</div>';
                        ?>

                        <a href="project-detail.php?id=<?php echo $project['id']; ?>"
                           class="btn-details">Voir détails</a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>`
            }
          }
        ]
      },
      {
        title: 'Jour 2 - Formulaires & CRUD (3h)',
        sections: [
          {
            title: 'Traitement de formulaires',
            duration: '1h',
            content: [
              '$_GET et $_POST',
              'Récupérer les données du formulaire',
              'Validation côté serveur',
              'Sécurité : htmlspecialchars, filter_var',
              'Prepared statements contre les injections SQL'
            ],
            codeExample: {
              title: 'Formulaire de contact fonctionnel',
              code: `<?php
// contact.php
$pageTitle = "Contact";
include 'includes/header.php';
require_once 'config/database.php';

$success = '';
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Récupérer et nettoyer les données
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    // Validation
    if (empty($name) || strlen($name) < 3) {
        $errors[] = "Le nom doit contenir au moins 3 caractères";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Email invalide";
    }

    if (empty($message) || strlen($message) < 10) {
        $errors[] = "Le message doit contenir au moins 10 caractères";
    }

    // Si pas d'erreurs, insérer en base
    if (empty($errors)) {
        $stmt = $pdo->prepare(
            "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)"
        );

        if ($stmt->execute([$name, $email, $message])) {
            $success = "Message envoyé avec succès !";
            // Réinitialiser les variables
            $name = $email = $message = '';
        } else {
            $errors[] = "Erreur lors de l'envoi du message";
        }
    }
}
?>

<section id="contact">
    <div class="container">
        <h1>Contactez-moi</h1>

        <?php if ($success): ?>
            <div class="alert alert-success">
                <?php echo $success; ?>
            </div>
        <?php endif; ?>

        <?php if (!empty($errors)): ?>
            <div class="alert alert-error">
                <ul>
                    <?php foreach ($errors as $error): ?>
                        <li><?php echo $error; ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <form method="POST" class="contact-form">
            <div class="form-group">
                <label for="name">Nom complet</label>
                <input type="text" id="name" name="name"
                       value="<?php echo htmlspecialchars($name ?? ''); ?>"
                       required>
            </div>

            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email"
                       value="<?php echo htmlspecialchars($email ?? ''); ?>"
                       required>
            </div>

            <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="5" required><?php
                    echo htmlspecialchars($message ?? '');
                ?></textarea>
            </div>

            <button type="submit">Envoyer</button>
        </form>
    </div>
</section>

<?php include 'includes/footer.php'; ?>`
            }
          },
          {
            title: 'Page de détail avec paramètre',
            duration: '45 min',
            content: [
              'Passer des paramètres dans l\'URL',
              'Récupérer avec $_GET',
              'Requête préparée avec WHERE',
              'Gestion des erreurs (projet introuvable)'
            ],
            codeExample: {
              title: 'Page de détail projet',
              code: `<?php
// project-detail.php
require_once 'config/database.php';

// Récupérer l'ID depuis l'URL
$id = $_GET['id'] ?? 0;

// Préparer la requête
$stmt = $pdo->prepare("SELECT * FROM projects WHERE id = ?");
$stmt->execute([$id]);
$project = $stmt->fetch();

// Si le projet n'existe pas
if (!$project) {
    header('Location: projects.php');
    exit;
}

$pageTitle = $project['title'];
include 'includes/header.php';
?>

<section id="project-detail">
    <div class="container">
        <a href="projects.php" class="back-link">← Retour aux projets</a>

        <div class="project-detail-content">
            <img src="<?php echo htmlspecialchars($project['image']); ?>"
                 alt="<?php echo htmlspecialchars($project['title']); ?>"
                 class="project-detail-image">

            <span class="category-badge">
                <?php echo htmlspecialchars($project['category']); ?>
            </span>

            <h1><?php echo htmlspecialchars($project['title']); ?></h1>

            <p class="project-description">
                <?php echo nl2br(htmlspecialchars($project['description'])); ?>
            </p>

            <h3>Technologies utilisées</h3>
            <div class="project-tags">
                <?php
                $techs = explode(',', $project['technologies']);
                foreach ($techs as $tech) {
                    echo '<span class="tag">' . htmlspecialchars(trim($tech)) . '</span>';
                }
                ?>
            </div>

            <?php if ($project['github_url']): ?>
                <a href="<?php echo htmlspecialchars($project['github_url']); ?>"
                   target="_blank"
                   class="btn btn-github">
                    Voir sur GitHub
                </a>
            <?php endif; ?>

            <?php if ($project['demo_url']): ?>
                <a href="<?php echo htmlspecialchars($project['demo_url']); ?>"
                   target="_blank"
                   class="btn btn-demo">
                    Voir la démo
                </a>
            <?php endif; ?>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>`
            }
          },
          {
            title: 'Upload d\'images',
            duration: '45 min',
            content: [
              'Formulaire avec enctype multipart/form-data',
              '$_FILES superglobal',
              'Validation de fichiers',
              'Move_uploaded_file',
              'Sécurité des uploads'
            ],
            codeExample: {
              title: 'Upload d\'image',
              code: `<?php
// upload.php (sera utilisé en semaine 4 dans l'admin)

function uploadImage($file) {
    $errors = [];
    $maxSize = 5 * 1024 * 1024; // 5 MB
    $allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];

    // Vérifier qu'un fichier a été uploadé
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errors[] = "Erreur lors de l'upload";
        return ['success' => false, 'errors' => $errors];
    }

    // Vérifier la taille
    if ($file['size'] > $maxSize) {
        $errors[] = "Le fichier est trop volumineux (max 5MB)";
    }

    // Vérifier le type
    if (!in_array($file['type'], $allowedTypes)) {
        $errors[] = "Type de fichier non autorisé";
    }

    if (!empty($errors)) {
        return ['success' => false, 'errors' => $errors];
    }

    // Générer un nom unique
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid() . '.' . $extension;
    $destination = 'uploads/' . $filename;

    // Déplacer le fichier
    if (move_uploaded_file($file['tmp_name'], $destination)) {
        return ['success' => true, 'filename' => $destination];
    }

    return ['success' => false, 'errors' => ['Erreur lors de la sauvegarde']];
}

// Utilisation
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['image'])) {
    $result = uploadImage($_FILES['image']);

    if ($result['success']) {
        $imagePath = $result['filename'];
        // Utiliser $imagePath pour l'insertion en base
    } else {
        $errors = $result['errors'];
    }
}
?>`
            }
          }
        ]
      }
    ],
    deliverable: {
      title: 'Site PHP avec base de données fonctionnelle',
      criteria: [
        'Structure PHP avec includes (header/footer)',
        'Base de données créée avec tables projects et contacts',
        'Projets affichés depuis la base de données',
        'Page de détail fonctionnelle avec paramètre ID',
        'Formulaire de contact enregistrant en base',
        'Validation côté serveur complète',
        'Sécurité : prepared statements et htmlspecialchars'
      ]
    }
  },
  {
    id: 4,
    title: 'Semaine 4',
    subtitle: 'Administration & Finalisation',
    duration: '6 heures',
    color: 'bg-green-100 text-green-600',
    icon: <Shield className="w-5 h-5" />,
    objectives: [
      'Implémenter un système d\'authentification',
      'Créer un panel d\'administration',
      'Gérer les projets (CRUD complet)',
      'Sécuriser l\'application'
    ],
    days: [
      {
        title: 'Jour 1 - Panel Admin & Sécurité (3h)',
        sections: [
          {
            title: 'Sessions PHP',
            duration: '30 min',
            content: [
              'Qu\'est-ce qu\'une session ?',
              'session_start()',
              '$_SESSION superglobal',
              'Stocker et récupérer des données',
              'Détruire une session'
            ],
            codeExample: {
              title: 'Gestion des sessions',
              code: `<?php
// Toujours au début du fichier
session_start();

// Stocker des données
$_SESSION['user_id'] = 1;
$_SESSION['username'] = 'admin';
$_SESSION['logged_in'] = true;

// Récupérer des données
if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
    echo "Bienvenue " . $_SESSION['username'];
}

// Vérifier si connecté
function isLoggedIn() {
    return isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;
}

// Détruire la session (logout)
session_destroy();
unset($_SESSION);
?>`
            }
          },
          {
            title: 'Authentification sécurisée',
            duration: '1h',
            content: [
              'Créer la table users',
              'Hash de mots de passe avec password_hash()',
              'Vérification avec password_verify()',
              'Formulaire de login',
              'Protection des pages admin'
            ],
            codeExample: {
              title: 'Table users',
              code: `-- Créer la table users
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Créer un utilisateur admin (à exécuter une fois)
INSERT INTO users (username, email, password)
VALUES ('admin', 'admin@portfolio.com', '$2y$10$example_hash_here');`
            },
            codeExample2: {
              title: 'Script pour créer un admin',
              code: `<?php
// create-admin.php (à exécuter une seule fois puis supprimer)
require_once 'config/database.php';

$username = 'admin';
$email = 'admin@portfolio.com';
$password = 'Admin123!'; // Changer ce mot de passe

// Hash du mot de passe
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Insérer dans la base
$stmt = $pdo->prepare(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)"
);

if ($stmt->execute([$username, $email, $hashedPassword])) {
    echo "Admin créé avec succès !<br>";
    echo "Username: $username<br>";
    echo "Password: $password<br>";
    echo "<strong>Supprimez ce fichier immédiatement !</strong>";
} else {
    echo "Erreur lors de la création";
}
?>`
            },
            codeExample3: {
              title: 'Page de login',
              code: `<?php
// admin/login.php
session_start();

// Si déjà connecté, rediriger
if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
    header('Location: dashboard.php');
    exit;
}

require_once '../config/database.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if (!empty($username) && !empty($password)) {
        // Récupérer l'utilisateur
        $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        // Vérifier le mot de passe
        if ($user && password_verify($password, $user['password'])) {
            // Authentification réussie
            $_SESSION['logged_in'] = true;
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];

            header('Location: dashboard.php');
            exit;
        } else {
            $error = "Identifiants incorrects";
        }
    } else {
        $error = "Veuillez remplir tous les champs";
    }
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin - Login</title>
    <link rel="stylesheet" href="../style.css">
</head>
<body>
    <div class="login-container">
        <div class="login-box">
            <h1>Administration</h1>
            <p>Connectez-vous pour gérer votre portfolio</p>

            <?php if ($error): ?>
                <div class="alert alert-error"><?php echo $error; ?></div>
            <?php endif; ?>

            <form method="POST">
                <div class="form-group">
                    <label for="username">Nom d'utilisateur</label>
                    <input type="text" id="username" name="username" required>
                </div>

                <div class="form-group">
                    <label for="password">Mot de passe</label>
                    <input type="password" id="password" name="password" required>
                </div>

                <button type="submit" class="btn btn-primary">Se connecter</button>
            </form>
        </div>
    </div>
</body>
</html>`
            }
          },
          {
            title: 'Protection des pages admin',
            duration: '30 min',
            content: [
              'Vérifier la session sur chaque page',
              'Rediriger si non connecté',
              'Créer un fichier auth-check.php',
              'Header admin avec logout'
            ],
            codeExample: {
              title: 'Fichier de vérification auth',
              code: `<?php
// admin/includes/auth-check.php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

// Régénérer l'ID de session (sécurité)
if (!isset($_SESSION['regenerated'])) {
    session_regenerate_id(true);
    $_SESSION['regenerated'] = true;
}
?>`
            },
            codeExample2: {
              title: 'Header admin',
              code: `<?php
// admin/includes/header.php
// Déjà vérifié l'auth avant d'inclure ce fichier
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $pageTitle ?? 'Admin'; ?></title>
    <link rel="stylesheet" href="../style.css">
    <link rel="stylesheet" href="admin-style.css">
</head>
<body class="admin-body">
    <nav class="admin-nav">
        <div class="admin-nav-content">
            <h2>Admin Panel</h2>
            <ul>
                <li><a href="dashboard.php">Dashboard</a></li>
                <li><a href="projects.php">Projets</a></li>
                <li><a href="contacts.php">Messages</a></li>
                <li><a href="../index.php" target="_blank">Voir le site</a></li>
            </ul>
            <div class="admin-user">
                <span>👤 <?php echo htmlspecialchars($_SESSION['username']); ?></span>
                <a href="logout.php" class="btn-logout">Déconnexion</a>
            </div>
        </div>
    </nav>
    <main class="admin-main">`
            },
            codeExample3: {
              title: 'Logout',
              code: `<?php
// admin/logout.php
session_start();
session_destroy();
unset($_SESSION);

header('Location: login.php');
exit;
?>`
            }
          },
          {
            title: 'TP : Dashboard admin',
            duration: '1h',
            content: [
              'Créer le dashboard avec statistiques',
              'Nombre de projets',
              'Messages récents',
              'Liens rapides'
            ],
            codeExample: {
              title: 'Dashboard',
              code: `<?php
// admin/dashboard.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';

$pageTitle = 'Dashboard';

// Statistiques
$projectsCount = $pdo->query("SELECT COUNT(*) FROM projects")->fetchColumn();
$messagesCount = $pdo->query("SELECT COUNT(*) FROM contacts")->fetchColumn();

// Messages récents
$stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC LIMIT 5");
$recentMessages = $stmt->fetchAll();

include 'includes/header.php';
?>

<div class="admin-container">
    <h1>Dashboard</h1>

    <div class="stats-grid">
        <div class="stat-card">
            <h3>Projets</h3>
            <p class="stat-number"><?php echo $projectsCount; ?></p>
            <a href="projects.php">Gérer les projets →</a>
        </div>

        <div class="stat-card">
            <h3>Messages</h3>
            <p class="stat-number"><?php echo $messagesCount; ?></p>
            <a href="contacts.php">Voir les messages →</a>
        </div>
    </div>

    <div class="recent-messages">
        <h2>Messages récents</h2>
        <table>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($recentMessages as $msg): ?>
                    <tr>
                        <td><?php echo htmlspecialchars($msg['name']); ?></td>
                        <td><?php echo htmlspecialchars($msg['email']); ?></td>
                        <td><?php echo substr(htmlspecialchars($msg['message']), 0, 50) . '...'; ?></td>
                        <td><?php echo date('d/m/Y H:i', strtotime($msg['created_at'])); ?></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php include 'includes/footer.php'; ?>`
            }
          }
        ]
      },
      {
        title: 'Jour 2 - CRUD Projets & Finalisation (3h)',
        sections: [
          {
            title: 'CRUD : Liste des projets',
            duration: '30 min',
            content: [
              'Afficher tous les projets dans un tableau',
              'Actions : Modifier, Supprimer',
              'Bouton Ajouter un projet'
            ],
            codeExample: {
              title: 'Gestion des projets',
              code: `<?php
// admin/projects.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';

$pageTitle = 'Gestion des Projets';

// Récupérer tous les projets
$stmt = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
$projects = $stmt->fetchAll();

include 'includes/header.php';
?>

<div class="admin-container">
    <div class="page-header">
        <h1>Gestion des Projets</h1>
        <a href="project-add.php" class="btn btn-primary">+ Ajouter un projet</a>
    </div>

    <table class="admin-table">
        <thead>
            <tr>
                <th>Image</th>
                <th>Titre</th>
                <th>Catégorie</th>
                <th>Date</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($projects as $project): ?>
                <tr>
                    <td>
                        <img src="../<?php echo htmlspecialchars($project['image']); ?>"
                             alt="" class="table-thumb">
                    </td>
                    <td><?php echo htmlspecialchars($project['title']); ?></td>
                    <td>
                        <span class="badge badge-<?php echo strtolower($project['category']); ?>">
                            <?php echo htmlspecialchars($project['category']); ?>
                        </span>
                    </td>
                    <td><?php echo date('d/m/Y', strtotime($project['created_at'])); ?></td>
                    <td class="actions">
                        <a href="project-edit.php?id=<?php echo $project['id']; ?>"
                           class="btn btn-sm btn-edit">Modifier</a>
                        <a href="project-delete.php?id=<?php echo $project['id']; ?>"
                           class="btn btn-sm btn-danger"
                           onclick="return confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')">
                           Supprimer
                        </a>
                    </td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</div>

<?php include 'includes/footer.php'; ?>`
            }
          },
          {
            title: 'CRUD : Ajouter un projet',
            duration: '1h',
            content: [
              'Formulaire d\'ajout complet',
              'Upload d\'image',
              'Validation des données',
              'Insertion en base avec prepared statement'
            ],
            codeExample: {
              title: 'Ajouter un projet',
              code: `<?php
// admin/project-add.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';

$pageTitle = 'Ajouter un Projet';
$success = '';
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $category = $_POST['category'] ?? '';
    $technologies = trim($_POST['technologies'] ?? '');
    $github_url = trim($_POST['github_url'] ?? '');
    $demo_url = trim($_POST['demo_url'] ?? '');

    // Validation
    if (empty($title) || strlen($title) < 3) {
        $errors[] = "Le titre doit contenir au moins 3 caractères";
    }

    if (empty($description) || strlen($description) < 10) {
        $errors[] = "La description doit contenir au moins 10 caractères";
    }

    if (empty($category)) {
        $errors[] = "Veuillez sélectionner une catégorie";
    }

    // Upload de l'image
    $imagePath = '';
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        $maxSize = 5 * 1024 * 1024;

        if (!in_array($_FILES['image']['type'], $allowedTypes)) {
            $errors[] = "Type d'image non autorisé";
        }

        if ($_FILES['image']['size'] > $maxSize) {
            $errors[] = "Image trop volumineuse (max 5MB)";
        }

        if (empty($errors)) {
            $extension = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
            $filename = uniqid() . '.' . $extension;
            $uploadDir = '../uploads/';

            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0755, true);
            }

            if (move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename)) {
                $imagePath = 'uploads/' . $filename;
            } else {
                $errors[] = "Erreur lors de l'upload de l'image";
            }
        }
    }

    // Si pas d'erreurs, insérer
    if (empty($errors)) {
        $stmt = $pdo->prepare(
            "INSERT INTO projects (title, description, image, category, technologies, github_url, demo_url)
             VALUES (?, ?, ?, ?, ?, ?, ?)"
        );

        if ($stmt->execute([$title, $description, $imagePath, $category, $technologies, $github_url, $demo_url])) {
            header('Location: projects.php?success=add');
            exit;
        } else {
            $errors[] = "Erreur lors de l'ajout du projet";
        }
    }
}

include 'includes/header.php';
?>

<div class="admin-container">
    <h1>Ajouter un Projet</h1>

    <?php if (!empty($errors)): ?>
        <div class="alert alert-error">
            <ul>
                <?php foreach ($errors as $error): ?>
                    <li><?php echo $error; ?></li>
                <?php endforeach; ?>
            </ul>
        </div>
    <?php endif; ?>

    <form method="POST" enctype="multipart/form-data" class="admin-form">
        <div class="form-group">
            <label for="title">Titre *</label>
            <input type="text" id="title" name="title"
                   value="<?php echo htmlspecialchars($title ?? ''); ?>" required>
        </div>

        <div class="form-group">
            <label for="description">Description *</label>
            <textarea id="description" name="description" rows="5" required><?php
                echo htmlspecialchars($description ?? '');
            ?></textarea>
        </div>

        <div class="form-group">
            <label for="category">Catégorie *</label>
            <select id="category" name="category" required>
                <option value="">Choisir...</option>
                <option value="ML">Machine Learning</option>
                <option value="NLP">NLP</option>
                <option value="Vision">Computer Vision</option>
                <option value="Data">Data Science</option>
            </select>
        </div>

        <div class="form-group">
            <label for="technologies">Technologies (séparées par des virgules)</label>
            <input type="text" id="technologies" name="technologies"
                   placeholder="Python, TensorFlow, Flask"
                   value="<?php echo htmlspecialchars($technologies ?? ''); ?>">
        </div>

        <div class="form-group">
            <label for="image">Image</label>
            <input type="file" id="image" name="image" accept="image/*">
        </div>

        <div class="form-group">
            <label for="github_url">URL GitHub</label>
            <input type="url" id="github_url" name="github_url"
                   value="<?php echo htmlspecialchars($github_url ?? ''); ?>">
        </div>

        <div class="form-group">
            <label for="demo_url">URL Démo</label>
            <input type="url" id="demo_url" name="demo_url"
                   value="<?php echo htmlspecialchars($demo_url ?? ''); ?>">
        </div>

        <div class="form-actions">
            <button type="submit" class="btn btn-primary">Ajouter</button>
            <a href="projects.php" class="btn btn-secondary">Annuler</a>
        </div>
    </form>
</div>

<?php include 'includes/footer.php'; ?>`
            }
          },
          {
            title: 'CRUD : Modifier & Supprimer',
            duration: '45 min',
            content: [
              'Récupérer le projet à modifier',
              'Pré-remplir le formulaire',
              'UPDATE avec prepared statement',
              'DELETE sécurisé'
            ],
            codeExample: {
              title: 'Modifier un projet (extrait)',
              code: `<?php
// admin/project-edit.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';

$id = $_GET['id'] ?? 0;

// Récupérer le projet
$stmt = $pdo->prepare("SELECT * FROM projects WHERE id = ?");
$stmt->execute([$id]);
$project = $stmt->fetch();

if (!$project) {
    header('Location: projects.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // ... validation similaire à project-add.php ...

    // UPDATE
    $stmt = $pdo->prepare(
        "UPDATE projects
         SET title = ?, description = ?, image = ?, category = ?,
             technologies = ?, github_url = ?, demo_url = ?
         WHERE id = ?"
    );

    if ($stmt->execute([$title, $description, $imagePath, $category, $technologies, $github_url, $demo_url, $id])) {
        header('Location: projects.php?success=edit');
        exit;
    }
}

// Formulaire similaire à project-add.php mais avec les valeurs du projet
?>`
            },
            codeExample2: {
              title: 'Supprimer un projet',
              code: `<?php
// admin/project-delete.php
require_once 'includes/auth-check.php';
require_once '../config/database.php';

$id = $_GET['id'] ?? 0;

if ($id > 0) {
    // Récupérer l'image pour la supprimer
    $stmt = $pdo->prepare("SELECT image FROM projects WHERE id = ?");
    $stmt->execute([$id]);
    $project = $stmt->fetch();

    // Supprimer de la base
    $stmt = $pdo->prepare("DELETE FROM projects WHERE id = ?");

    if ($stmt->execute([$id])) {
        // Supprimer l'image physique
        if ($project && !empty($project['image']) && file_exists('../' . $project['image'])) {
            unlink('../' . $project['image']);
        }

        header('Location: projects.php?success=delete');
        exit;
    }
}

header('Location: projects.php?error=delete');
exit;
?>`
            }
          },
          {
            title: 'Finitions & Améliorations',
            duration: '45 min',
            content: [
              'AJAX pour le formulaire de contact',
              'Page 404 personnalisée',
              'SEO : meta tags, alt images',
              'Performance : lazy loading',
              'Tests finaux'
            ],
            codeExample: {
              title: 'Contact en AJAX',
              code: `// script.js
document.querySelector('.contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Envoi en cours...';
    submitBtn.disabled = true;

    try {
        const response = await fetch('api/contact.php', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            showMessage('Message envoyé avec succès !', 'success');
            e.target.reset();
        } else {
            showMessage(result.errors.join('<br>'), 'error');
        }
    } catch (error) {
        showMessage('Erreur lors de l\'envoi', 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

function showMessage(message, type) {
    const alert = document.createElement('div');
    alert.className = \`alert alert-\${type}\`;
    alert.innerHTML = message;

    const form = document.querySelector('.contact-form');
    form.insertAdjacentElement('beforebegin', alert);

    setTimeout(() => alert.remove(), 5000);
}`
            },
            codeExample2: {
              title: 'API Contact (PHP)',
              code: `<?php
// api/contact.php
header('Content-Type: application/json');
require_once '../config/database.php';

$response = ['success' => false, 'errors' => []];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if (empty($name) || strlen($name) < 3) {
        $response['errors'][] = "Le nom doit contenir au moins 3 caractères";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['errors'][] = "Email invalide";
    }

    if (empty($message) || strlen($message) < 10) {
        $response['errors'][] = "Le message doit contenir au moins 10 caractères";
    }

    if (empty($response['errors'])) {
        $stmt = $pdo->prepare(
            "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)"
        );

        if ($stmt->execute([$name, $email, $message])) {
            $response['success'] = true;
        } else {
            $response['errors'][] = "Erreur serveur";
        }
    }
}

echo json_encode($response);
?>`
            }
          }
        ]
      }
    ],
    deliverable: {
      title: 'Portfolio complet avec admin fonctionnel',
      criteria: [
        'Système d\'authentification sécurisé',
        'Dashboard admin avec statistiques',
        'CRUD complet des projets',
        'Upload et gestion d\'images',
        'Liste des messages de contact',
        'Formulaire AJAX fonctionnel',
        'Site responsive et optimisé',
        'Code sécurisé (XSS, SQL injection)',
        'Présentation finale de 15 minutes'
      ]
    }
  }
];
