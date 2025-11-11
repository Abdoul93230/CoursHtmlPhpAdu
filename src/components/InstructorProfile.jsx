import { Briefcase, Award, Code2, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';

export default function InstructorProfile() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 md:p-12 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
            <span className="text-5xl font-bold">AR</span>
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">Abdoul Razak Adamou</h1>
            <p className="text-xl text-blue-50 mb-4">
              AI Developer | Full-Stack Developer | Formateur & Coach
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Niger</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <Briefcase className="w-4 h-4" />
                <span className="text-sm">Software Engineer @ Gabera</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">À propos de moi</h2>
        <div className="prose max-w-none text-slate-600">
          <p className="mb-4">
            Autodidacte passionné depuis 2021, j'ai consacré ces dernières années à la conception de solutions web et mobiles,
            à l'analyse de données et à l'intelligence artificielle. Mon parcours m'a permis de passer de développeur indépendant
            à coach en développement full-stack et consultant en IA appliquée, en accompagnant des équipes sur des projets concrets
            et à fort impact.
          </p>
          <p>
            Je suis titulaire d'une Licence en Intelligence Artificielle, et je mets aujourd'hui mon expertise au service de la
            formation de la prochaine génération de développeurs et d'experts en IA.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Expériences 2024</h3>
          </div>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-900">Coach Full-Stack JavaScript</p>
                <p className="text-sm text-slate-600">Codeloccol - Encadrement d'apprenants sur des projets réels</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-900">Freelance Developer</p>
                <p className="text-sm text-slate-600">Web scraping, data analysis & automatisation IA pour une entreprise française</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-900">Consultant IA</p>
                <p className="text-sm text-slate-600">Qwiper - Intégration d'IA dans des applications web</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
              <div>
                <p className="font-semibold text-slate-900">Software Engineer</p>
                <p className="text-sm text-slate-600">Gabera - Projets full-stack & écosystème Microsoft (.NET)</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 w-10 h-10 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Certifications</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Machine Learning with Python</p>
                <p className="text-xs text-slate-600">Coursera</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">AWS Cloud Technical Essentials</p>
                <p className="text-xs text-slate-600">Coursera</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Artificial Intelligence in Marketing</p>
                <p className="text-xs text-slate-600">Coursera</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Human Factors in AI</p>
                <p className="text-xs text-slate-600">Coursera</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">UI Design & Cybersecurity in IoT</p>
                <p className="text-xs text-slate-600">Coursera</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-purple-100 w-10 h-10 rounded-lg flex items-center justify-center">
            <Code2 className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Compétences Techniques</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Frontend</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">HTML/CSS</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">JavaScript</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">React</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">TypeScript</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Backend</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">Node.js</span>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">PHP</span>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">.NET</span>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">Python</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">IA & Data</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full">ML/AI</span>
              <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full">Python</span>
              <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full">Data Analysis</span>
              <span className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-full">Web Scraping</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-orange-100 w-10 h-10 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Formation</h3>
        </div>
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-900">Licence en Intelligence Artificielle</p>
            <p className="text-sm text-slate-600 mt-1">
              Formation complète couvrant le machine learning, le deep learning, le traitement du langage naturel,
              la vision par ordinateur et les systèmes intelligents.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Projets Actuels</h3>
        <ul className="space-y-3">
          <li className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold">Smartlimb</p>
              <p className="text-sm text-slate-300">Conception et développement de prothèses intelligentes</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold">Horticulture Numérique</p>
              <p className="text-sm text-slate-300">Solutions technologiques pour l'agriculture durable au Niger</p>
            </div>
          </li>
          <li className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold">Consulting IA</p>
              <p className="text-sm text-slate-300">Solutions de machine learning et analyse de données</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
