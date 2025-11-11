import { useState } from 'react';
import { Book, Code, Database, Globe, User, ChevronDown, ChevronRight, Play, CheckCircle } from 'lucide-react';
import InstructorProfile from './components/InstructorProfile';
import WeekContent from './components/WeekContent';
import { weeks } from './data/curriculum';

function App() {
  const [activeWeek, setActiveWeek] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Web Technologies</h1>
                <p className="text-sm text-slate-600">HTML/CSS/PHP/JavaScript</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => setActiveSection('home')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeSection === 'home' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>Accueil</span>
              </button>
              <button
                onClick={() => setActiveSection('curriculum')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeSection === 'curriculum' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <Book className="w-4 h-4" />
                <span>Programme</span>
              </button>
              <button
                onClick={() => setActiveSection('instructor')}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeSection === 'instructor' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Formateur</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeSection === 'home' && (
          <div className="space-y-8">
            <section className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 md:p-12 text-white">
              <div className="max-w-3xl">
                <h2 className="text-4xl font-bold mb-4">Bienvenue au Module Web Technologies</h2>
                <p className="text-xl text-blue-50 mb-6">
                  Un programme intensif de 4 semaines pour maîtriser le développement web moderne à travers un projet concret : votre Portfolio de Projets IA.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm font-semibold">24 heures</p>
                    <p className="text-xs text-blue-50">de formation</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm font-semibold">4 semaines</p>
                    <p className="text-xs text-blue-50">intensives</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm font-semibold">1 projet</p>
                    <p className="text-xs text-blue-50">fil rouge</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Projet Fil Rouge</h3>
                <p className="text-slate-600 mb-4">
                  Créez votre portfolio professionnel pour présenter vos projets d'IA avec une interface moderne et dynamique.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Galerie de projets dynamique</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Formulaire de contact fonctionnel</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">Panel admin pour gérer le contenu</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Database className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Stack Technique</h3>
                <p className="text-slate-600 mb-4">
                  Technologies modernes et demandées sur le marché du travail.
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Frontend</p>
                    <p className="text-sm text-slate-600">HTML5, CSS3 (Flexbox/Grid), JavaScript ES6+</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Backend</p>
                    <p className="text-sm text-slate-600">PHP 8+, MySQL/MariaDB</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Outils</p>
                    <p className="text-sm text-slate-600">XAMPP/WAMP, VS Code, Git</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Parcours de Formation</h3>
              <div className="grid md:grid-cols-4 gap-6">
                {weeks.map((week, index) => (
                  <div key={week.id} className="relative">
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border-2 border-slate-200 hover:border-blue-400 transition-colors cursor-pointer"
                         onClick={() => {
                           setActiveWeek(week.id);
                           setActiveSection('curriculum');
                         }}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${week.color}`}>
                        {week.icon}
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">{week.title}</h4>
                      <p className="text-sm text-slate-600 mb-3">{week.subtitle}</p>
                      <p className="text-xs text-slate-500">{week.duration}</p>
                    </div>
                    {index < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-slate-300"></div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeSection === 'curriculum' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Programme Détaillé</h2>
              <p className="text-slate-600">
                Parcours intensif de 4 semaines avec exercices pratiques et exemples de code.
              </p>
            </div>

            <div className="space-y-4">
              {weeks.map((week) => (
                <div key={week.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setActiveWeek(activeWeek === week.id ? null : week.id)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${week.color}`}>
                        {week.icon}
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold text-slate-900">{week.title}</h3>
                        <p className="text-sm text-slate-600">{week.subtitle} - {week.duration}</p>
                      </div>
                    </div>
                    {activeWeek === week.id ? (
                      <ChevronDown className="w-6 h-6 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-6 h-6 text-slate-400" />
                    )}
                  </button>

                  {activeWeek === week.id && (
                    <div className="border-t border-slate-200">
                      <WeekContent week={week} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'instructor' && <InstructorProfile />}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-600">
            <p className="text-sm">
              Module Web Technologies - L2 Intelligence Artificielle
            </p>
            <p className="text-xs mt-2">
              Formateur : Abdoul Razak Adamou
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
