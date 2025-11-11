-- ============================================
-- BASE DE DONNÉES PORTFOLIO IA
-- Structure complète pour le projet fil rouge
-- ============================================

-- Créer la base de données
DROP DATABASE IF EXISTS portfolio_ia;
CREATE DATABASE portfolio_ia CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_ia;

-- ============================================
-- TABLE: users (administrateurs)
-- ============================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: projects (projets IA)
-- ============================================
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    full_description TEXT,
    image VARCHAR(255),
    category ENUM('ML', 'NLP', 'Vision', 'Data', 'Other') NOT NULL,
    technologies TEXT NOT NULL COMMENT 'Séparées par des virgules',
    tags TEXT COMMENT 'Séparées par des virgules',
    github_url VARCHAR(255),
    demo_url VARCHAR(255),
    featured BOOLEAN DEFAULT 0,
    views INT DEFAULT 0,
    status ENUM('draft', 'published', 'archived') DEFAULT 'published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_status (status),
    INDEX idx_featured (featured),
    INDEX idx_created (created_at),
    FULLTEXT idx_search (title, description, technologies)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: contacts (messages de contact)
-- ============================================
CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    status ENUM('unread', 'read', 'archived') DEFAULT 'unread',
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_created (created_at),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: project_features (fonctionnalités des projets)
-- ============================================
CREATE TABLE project_features (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    feature TEXT NOT NULL,
    display_order INT DEFAULT 0,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    INDEX idx_project (project_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: settings (paramètres du site)
-- ============================================
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('text', 'number', 'boolean', 'json') DEFAULT 'text',
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLE: analytics (statistiques)
-- ============================================
CREATE TABLE analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_type ENUM('page_view', 'project_view', 'contact_submit', 'download') NOT NULL,
    entity_id INT COMMENT 'ID du projet si project_view',
    ip_address VARCHAR(45),
    user_agent TEXT,
    referer VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_event (event_type),
    INDEX idx_entity (entity_id),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- DONNÉES DE DÉMONSTRATION
-- ============================================

-- Créer un utilisateur admin
-- Mot de passe : Admin123! (à changer en production)
INSERT INTO users (username, email, password, full_name) VALUES
('admin', 'admin@portfolio.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrateur');

-- Paramètres du site
INSERT INTO settings (setting_key, setting_value, setting_type, description) VALUES
('site_name', 'Portfolio IA', 'text', 'Nom du site'),
('site_description', 'Portfolio de projets d\'Intelligence Artificielle', 'text', 'Description du site'),
('projects_per_page', '9', 'number', 'Nombre de projets par page'),
('maintenance_mode', 'false', 'boolean', 'Mode maintenance activé'),
('contact_email', 'contact@portfolio.com', 'text', 'Email de contact'),
('enable_analytics', 'true', 'boolean', 'Activer les analytics'),
('featured_projects_count', '3', 'number', 'Nombre de projets mis en avant sur l\'accueil');

-- Projets de démonstration
INSERT INTO projects (
    title, description, full_description, image, category, technologies, 
    tags, github_url, demo_url, featured, views
) VALUES
(
    'Chatbot Intelligent Multi-langue',
    'Un chatbot conversationnel intelligent capable de comprendre et répondre en plusieurs langues grâce au traitement du langage naturel.',
    'Ce chatbot utilise des modèles de traitement du langage naturel avancés pour comprendre l\'intention de l\'utilisateur et générer des réponses contextuelles. Il peut gérer des conversations complexes, mémoriser le contexte et s\'adapter au ton de la conversation.',
    'uploads/chatbot.jpg',
    'NLP',
    'Python,TensorFlow,NLTK,Flask,React,PostgreSQL',
    'NLP,Deep Learning,API,Multilingual',
    'https://github.com/username/multilingual-chatbot',
    'https://demo.chatbot-project.com',
    1,
    1250
),
(
    'Système de Détection d\'Objets',
    'Application de détection et classification d\'objets en temps réel utilisant YOLOv8 pour la surveillance intelligente.',
    'Système de vision par ordinateur capable de détecter, classifier et suivre plusieurs objets simultanément dans des flux vidéo en direct. Performance optimisée avec CUDA pour traitement GPU.',
    'uploads/object-detection.jpg',
    'Vision',
    'Python,PyTorch,YOLO,OpenCV,CUDA,FastAPI',
    'Computer Vision,Deep Learning,Real-time,GPU',
    'https://github.com/username/realtime-object-detection',
    'https://demo.detection-project.com',
    1,
    980
),
(
    'Prédiction de Prix Immobiliers',
    'Modèle de machine learning pour prédire les prix immobiliers avec une précision de 92% basé sur multiples features.',
    'Application complète d\'analyse et prédiction des prix immobiliers utilisant des algorithmes de régression avancés. Le modèle prend en compte plus de 30 variables incluant la localisation, la superficie, l\'année de construction.',
    'uploads/price-prediction.jpg',
    'ML',
    'Python,Scikit-learn,Pandas,NumPy,Matplotlib,Streamlit',
    'Machine Learning,Regression,Data Science,Visualization',
    'https://github.com/username/real-estate-prediction',
    'https://demo.prediction-project.com',
    0,
    750
),
(
    'Reconnaissance Faciale Sécurisée',
    'Système de reconnaissance faciale avec détection de vivacité pour prévenir les fraudes par photo ou vidéo.',
    'Solution complète de reconnaissance faciale incluant la détection de vivacité (liveness detection) pour sécuriser l\'authentification. Conforme aux standards RGPD avec chiffrement des données biométriques.',
    'uploads/face-recognition.jpg',
    'Vision',
    'Python,TensorFlow,OpenCV,dlib,FastAPI,Redis',
    'Computer Vision,Security,Biometrics,Deep Learning',
    'https://github.com/username/secure-face-recognition',
    NULL,
    0,
    1100
),
(
    'Générateur de Texte avec GPT',
    'Application de génération de contenu créatif utilisant des modèles GPT fine-tunés pour différents styles d\'écriture.',
    'Plateforme de génération de texte intelligent permettant de créer du contenu dans différents styles : articles de blog, posts sociaux, descriptions produits, poésie. Utilise GPT-3.5/4 avec fine-tuning sur des corpus spécialisés.',
    'uploads/text-generator.jpg',
    'NLP',
    'Python,OpenAI GPT,Transformers,FastAPI,Vue.js,MongoDB',
    'NLP,GPT,Generative AI,Creative AI',
    'https://github.com/username/creative-text-generator',
    'https://demo.textgen-project.com',
    1,
    1580
),
(
    'Analyse de Sentiments Réseaux Sociaux',
    'Dashboard d\'analyse de sentiments en temps réel sur Twitter/X pour suivre la perception de marques et événements.',
    'Outil d\'analyse avancée des sentiments sur les réseaux sociaux permettant de suivre en temps réel les mentions de marques, produits ou événements. Utilise des modèles BERT fine-tunés pour classifier les sentiments.',
    'uploads/sentiment-analysis.jpg',
    'NLP',
    'Python,BERT,Tweepy,Dash,Plotly,Docker,Celery',
    'NLP,BERT,Social Media,Analytics,Real-time',
    'https://github.com/username/social-sentiment-analyzer',
    'https://demo.sentiment-project.com',
    0,
    820
);

-- Fonctionnalités des projets
INSERT INTO project_features (project_id, feature, display_order) VALUES
-- Chatbot (project_id = 1)
(1, 'Compréhension du langage naturel en 5 langues', 1),
(1, 'Gestion du contexte conversationnel', 2),
(1, 'Analyse de sentiments en temps réel', 3),
(1, 'Intégration avec Slack, Discord, Telegram', 4),
(1, 'Dashboard d\'analytics des conversations', 5),

-- Détection d'objets (project_id = 2)
(2, 'Détection de 80+ classes d\'objets', 1),
(2, 'Tracking multi-objets avec DeepSORT', 2),
(2, 'Alertes en temps réel pour événements spécifiques', 3),
(2, 'Interface web pour visualisation en direct', 4),
(2, 'Export des statistiques et rapports', 5),

-- Prédiction prix (project_id = 3)
(3, 'Prédiction avec 92% de précision (R² score)', 1),
(3, 'Analyse de l\'importance des features', 2),
(3, 'Visualisations interactives des données', 3),
(3, 'Comparaison de 5 modèles de ML', 4),
(3, 'API RESTful pour intégrations', 5);

-- Messages de contact de démonstration
INSERT INTO contacts (name, email, subject, message, status) VALUES
('Jean Dupont', 'jean.dupont@example.com', 'Collaboration', 'Bonjour, je suis intéressé par une collaboration sur des projets d\'IA.', 'unread'),
('Marie Martin', 'marie.martin@example.com', 'Question technique', 'Quelle architecture avez-vous utilisée pour le chatbot ?', 'read'),
('Pierre Durand', 'pierre.durand@example.com', 'Autre', 'Excellent travail sur le projet de détection d\'objets !', 'read');

-- ============================================
-- VUES UTILES
-- ============================================

-- Vue : Projets avec nombre de features
CREATE VIEW v_projects_with_features AS
SELECT 
    p.*,
    COUNT(f.id) as features_count
FROM projects p
LEFT JOIN project_features f ON p.id = f.project_id
GROUP BY p.id;

-- Vue : Statistiques par catégorie
CREATE VIEW v_category_stats AS
SELECT 
    category,
    COUNT(*) as project_count,
    SUM(views) as total_views,
    AVG(views) as avg_views
FROM projects
WHERE status = 'published'
GROUP BY category;

-- Vue : Messages non lus
CREATE VIEW v_unread_messages AS
SELECT *
FROM contacts
WHERE status = 'unread'
ORDER BY created_at DESC;

-- ============================================
-- PROCÉDURES STOCKÉES
-- ============================================

DELIMITER //

-- Procédure : Incrémenter les vues d'un projet
CREATE PROCEDURE increment_project_views(IN project_id INT)
BEGIN
    UPDATE projects SET views = views + 1 WHERE id = project_id;
END //

-- Procédure : Obtenir les statistiques générales
CREATE PROCEDURE get_dashboard_stats()
BEGIN
    SELECT 
        (SELECT COUNT(*) FROM projects WHERE status = 'published') as total_projects,
        (SELECT COUNT(*) FROM contacts WHERE status = 'unread') as unread_messages,
        (SELECT SUM(views) FROM projects) as total_views,
        (SELECT COUNT(*) FROM projects WHERE featured = 1) as featured_projects;
END //

-- Procédure : Archiver les vieux messages
CREATE PROCEDURE archive_old_contacts(IN days_old INT)
BEGIN
    UPDATE contacts 
    SET status = 'archived' 
    WHERE status = 'read' 
    AND DATEDIFF(NOW(), created_at) > days_old;
END //

DELIMITER ;

-- ============================================
-- TRIGGERS
-- ============================================

DELIMITER //

-- Trigger : Logger les vues de projet dans analytics
CREATE TRIGGER after_project_view
AFTER UPDATE ON projects
FOR EACH ROW
BEGIN
    IF NEW.views > OLD.views THEN
        INSERT INTO analytics (event_type, entity_id, created_at)
        VALUES ('project_view', NEW.id, NOW());
    END IF;
END //

-- Trigger : Logger les nouveaux contacts dans analytics
CREATE TRIGGER after_contact_insert
AFTER INSERT ON contacts
FOR EACH ROW
BEGIN
    INSERT INTO analytics (event_type, created_at)
    VALUES ('contact_submit', NOW());
END //

DELIMITER ;

-- ============================================
-- INDEX POUR OPTIMISATION
-- ============================================

-- Index pour les recherches fréquentes
CREATE INDEX idx_project_search ON projects(status, featured, created_at);
CREATE INDEX idx_contact_status_date ON contacts(status, created_at);
CREATE INDEX idx_analytics_type_date ON analytics(event_type, created_at);

-- ============================================
-- REQUÊTES UTILES
-- ============================================

-- Projets les plus populaires
-- SELECT * FROM projects WHERE status = 'published' ORDER BY views DESC LIMIT 10;

-- Messages récents non lus
-- SELECT * FROM contacts WHERE status = 'unread' ORDER BY created_at DESC LIMIT 5;

-- Statistiques par catégorie
-- SELECT * FROM v_category_stats;

-- Activité des dernières 24h
-- SELECT event_type, COUNT(*) as count FROM analytics 
-- WHERE created_at >= DATE_SUB(NOW(), INTERVAL 24 HOUR) 
-- GROUP BY event_type;

-- Projets sans features
-- SELECT p.* FROM projects p 
-- LEFT JOIN project_features f ON p.id = f.project_id 
-- WHERE f.id IS NULL;

-- ============================================
-- SAUVEGARDE ET RESTAURATION
-- ============================================

-- Pour sauvegarder :
-- mysqldump -u root -p portfolio_ia > backup.sql

-- Pour restaurer :
-- mysql -u root -p portfolio_ia < backup.sql

-- ============================================
-- NOTES DE SÉCURITÉ
-- ============================================

/*
IMPORTANT : 
1. Changez le mot de passe admin par défaut
2. Créez un utilisateur MySQL avec privilèges limités pour l'application
3. N'utilisez jamais 'root' en production
4. Activez les logs MySQL pour surveiller les requêtes suspectes
5. Configurez des sauvegardes automatiques régulières

Créer un utilisateur limité :
CREATE USER 'portfolio_user'@'localhost' IDENTIFIED BY 'motdepasse_fort';
GRANT SELECT, INSERT, UPDATE, DELETE ON portfolio_ia.* TO 'portfolio_user'@'localhost';
FLUSH PRIVILEGES;
*/

-- ============================================
-- FIN DU SCRIPT
-- ============================================

SELECT 'Base de données créée avec succès !' as message;
SELECT 'Utilisateur admin créé : admin / Admin123!' as info;
SELECT 'N\'oubliez pas de changer le mot de passe !' as warning;
