
import React, { useState } from 'react';
import { 
  ClipboardList, 
  CheckCircle, 
  Circle, 
  Plus, 
  Sparkles,
  Loader2,
  Calendar
} from 'lucide-react';
import { Intern, InternStatus, Task } from '../types';
import { generateOnboardingTasks } from '../services/geminiService';

interface TutorPanelProps {
  interns: Intern[];
  onUpdateIntern: (intern: Intern) => void;
}

const TutorPanel: React.FC<TutorPanelProps> = ({ interns, onUpdateIntern }) => {
  const [loadingTasks, setLoadingTasks] = useState<string | null>(null);
  const activeInterns = interns.filter(i => 
    i.status === InternStatus.VALIDATED || 
    i.status === InternStatus.ONBOARDING || 
    i.status === InternStatus.ACTIVE
  );

  const startOnboarding = async (intern: Intern) => {
    setLoadingTasks(intern.id);
    try {
      const tasks = await generateOnboardingTasks(intern.role);
      onUpdateIntern({
        ...intern,
        status: InternStatus.ONBOARDING,
        onboardingTasks: tasks
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingTasks(null);
    }
  };

  const toggleTask = (intern: Intern, taskId: string) => {
    const updatedTasks = intern.onboardingTasks.map(t => 
      t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
    );
    const allDone = updatedTasks.every(t => t.isCompleted);
    onUpdateIntern({
      ...intern,
      onboardingTasks: updatedTasks,
      status: allDone ? InternStatus.ACTIVE : InternStatus.ONBOARDING
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {activeInterns.map(intern => (
        <div key={intern.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full animate-in slide-in-from-bottom-4 duration-500">
          <div className="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
            <div className="flex items-center gap-4">
              <img src={`https://picsum.photos/60/60?random=${intern.id}`} className="w-14 h-14 rounded-2xl shadow-sm" alt="" />
              <div>
                <h4 className="text-lg font-bold text-slate-800">{intern.firstName} {intern.lastName}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md">{intern.role}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {intern.startDate}</span>
                </div>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
              intern.status === InternStatus.ACTIVE ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
            }`}>
              {intern.status}
            </div>
          </div>

          <div className="p-6 flex-1">
            <div className="flex items-center justify-between mb-4">
              <h5 className="flex items-center gap-2 font-bold text-slate-700">
                <ClipboardList className="w-4 h-4 text-slate-400" />
                Liste Onboarding
              </h5>
              {intern.onboardingTasks.length > 0 && (
                <div className="text-xs font-bold text-slate-400">
                  {intern.onboardingTasks.filter(t => t.isCompleted).length} / {intern.onboardingTasks.length}
                </div>
              )}
            </div>

            {intern.onboardingTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-sm text-slate-600 mb-6">L'onboarding n'a pas encore commencé. Laissez l'IA suggérer des tâches spécifiques au rôle.</p>
                <button 
                  onClick={() => startOnboarding(intern)}
                  disabled={loadingTasks === intern.id}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:opacity-50 transition-all"
                >
                  {loadingTasks === intern.id ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Génération...</>
                  ) : (
                    <><Sparkles className="w-5 h-5" /> Générer Plan d'Onboarding</>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {intern.onboardingTasks.map(task => (
                  <button 
                    key={task.id}
                    onClick={() => toggleTask(intern, task.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      task.isCompleted 
                        ? 'bg-slate-50 border-slate-100 text-slate-400 line-through' 
                        : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:shadow-sm'
                    }`}
                  >
                    {task.isCompleted ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5 text-slate-300" />}
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{task.title}</div>
                      <div className="text-[10px] font-bold uppercase tracking-wider opacity-60">{task.category}</div>
                    </div>
                  </button>
                ))}
                <button className="w-full flex items-center justify-center gap-2 p-3 mt-4 border-2 border-dashed border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 hover:border-blue-200 transition-all text-sm font-semibold">
                  <Plus className="w-4 h-4" /> Ajouter manuellement
                </button>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
            <div className="text-xs text-slate-400 italic">Dernière mise à jour: Aujourd'hui 10:42</div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100">Rapport</button>
              <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700">Notifier</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TutorPanel;
