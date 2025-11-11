import { useState } from 'react';
import { Clock, Target, Award, ChevronDown, ChevronRight, Code } from 'lucide-react';

export default function WeekContent({ week }) {
  const [activeDay, setActiveDay] = useState(null);
  const [activeSections, setActiveSections] = useState({});

  const toggleSection = (dayIndex, sectionIndex) => {
    const key = `${dayIndex}-${sectionIndex}`;
    setActiveSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="week-content">
      <div className="p-6 bg-slate-50 border-b border-slate-200">
        <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center space-x-2">
          <Target className="w-5 h-5 text-blue-600" />
          <span>Objectifs de la semaine</span>
        </h3>
        <ul className="space-y-2">
          {week.objectives.map((objective, index) => (
            <li key={index} className="flex items-start space-x-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
              <span className="text-slate-700">{objective}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {week.days.map((day, dayIndex) => (
            <div key={dayIndex} className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setActiveDay(activeDay === dayIndex ? null : dayIndex)}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {dayIndex + 1}
                  </div>
                  <span className="font-semibold text-slate-900">{day.title}</span>
                </div>
                {activeDay === dayIndex ? (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                )}
              </button>

              {activeDay === dayIndex && (
                <div className="p-4 space-y-4">
                  {day.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="bg-white rounded-lg border border-slate-200">
                      <button
                        onClick={() => toggleSection(dayIndex, sectionIndex)}
                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <div className="text-left">
                            <h4 className="font-semibold text-slate-900">{section.title}</h4>
                            <p className="text-xs text-slate-500">{section.duration}</p>
                          </div>
                        </div>
                        {activeSections[`${dayIndex}-${sectionIndex}`] ? (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-400" />
                        )}
                      </button>

                      {activeSections[`${dayIndex}-${sectionIndex}`] && (
                        <div className="px-4 pb-4 space-y-4">
                          <div className="pl-7">
                            <h5 className="font-semibold text-slate-900 mb-2">Contenu du cours</h5>
                            <ul className="space-y-2">
                              {section.content.map((item, idx) => (
                                <li key={idx} className="flex items-start space-x-2 text-sm text-slate-700">
                                  <span className="text-blue-500 font-bold">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {section.codeExample && (
                            <div className="mt-4 bg-slate-900 rounded-lg overflow-hidden">
                              <div className="px-4 py-2 bg-slate-800 flex items-center space-x-2">
                                <Code className="w-4 h-4 text-green-400" />
                                <span className="text-sm text-slate-300">{section.codeExample.title}</span>
                              </div>
                              <pre className="p-4 text-sm text-slate-100 overflow-x-auto">
                                <code>{section.codeExample.code}</code>
                              </pre>
                            </div>
                          )}

                          {section.codeExample2 && (
                            <div className="mt-4 bg-slate-900 rounded-lg overflow-hidden">
                              <div className="px-4 py-2 bg-slate-800 flex items-center space-x-2">
                                <Code className="w-4 h-4 text-green-400" />
                                <span className="text-sm text-slate-300">{section.codeExample2.title}</span>
                              </div>
                              <pre className="p-4 text-sm text-slate-100 overflow-x-auto">
                                <code>{section.codeExample2.code}</code>
                              </pre>
                            </div>
                          )}

                          {section.codeExample3 && (
                            <div className="mt-4 bg-slate-900 rounded-lg overflow-hidden">
                              <div className="px-4 py-2 bg-slate-800 flex items-center space-x-2">
                                <Code className="w-4 h-4 text-green-400" />
                                <span className="text-sm text-slate-300">{section.codeExample3.title}</span>
                              </div>
                              <pre className="p-4 text-sm text-slate-100 overflow-x-auto">
                                <code>{section.codeExample3.code}</code>
                              </pre>
                            </div>
                          )}

                          {section.exercise && (
                            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4">
                              <h5 className="font-semibold text-amber-900 mb-2 flex items-center space-x-2">
                                <Award className="w-4 h-4" />
                                <span>{section.exercise.title}</span>
                              </h5>
                              <ul className="space-y-2">
                                {section.exercise.tasks.map((task, idx) => (
                                  <li key={idx} className="flex items-start space-x-2 text-sm text-amber-900">
                                    <span className="font-bold">{idx + 1}.</span>
                                    <span>{task}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <Award className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-bold text-green-900 mb-2">Livrable de la semaine</h4>
              <p className="text-green-800 font-semibold mb-3">{week.deliverable.title}</p>
              <h5 className="font-semibold text-green-900 mb-2">Critères d'évaluation :</h5>
              <ul className="space-y-2">
                {week.deliverable.criteria.map((criterion, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-sm text-green-800">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
