
import React, { useState } from 'react';
import { Send, Upload, GraduationCap, Briefcase, Calendar, Mail, User, Sparkles } from 'lucide-react';
import { Intern, InternStatus } from '../types';

interface ApplicationFormProps {
  onNewIntern: (intern: Intern) => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ onNewIntern }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    school: '',
    role: '',
    startDate: '',
    endDate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newIntern: Intern = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      status: InternStatus.PENDING,
      onboardingTasks: []
    };
    onNewIntern(newIntern);
  };

  const inputClass = "w-full pl-12 pr-6 py-4 bg-slate-100/50 border border-slate-200/50 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:bg-white focus:border-blue-400 transition-all outline-none font-medium text-slate-700 placeholder:text-slate-400";

  return (
    <div className="max-w-4xl mx-auto animate-in zoom-in-95 duration-700">
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] overflow-hidden">
        <div className="bg-[#0a0c10] p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="text-blue-400 w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">Join the Group</span>
            </div>
            <h3 className="text-4xl font-black tracking-tight mb-4">Postuler au Groupe RIF</h3>
            <p className="text-slate-400 font-medium max-w-lg">Transformez votre parcours académique en expérience industrielle concrète au sein de nos pôles d'excellence.</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Prénom</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" required placeholder="Ex: Jean" 
                  className={inputClass}
                  value={formData.firstName}
                  onChange={e => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" required placeholder="Ex: Dupont" 
                  className={inputClass}
                  value={formData.lastName}
                  onChange={e => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Professionnel</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="email" required placeholder="jean.dupont@ecole.com" 
                className={inputClass}
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Établissement</label>
              <div className="relative">
                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" required placeholder="École / Université" 
                  className={inputClass}
                  value={formData.school}
                  onChange={e => setFormData({...formData, school: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pôle visé</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  required className={inputClass}
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value})}
                >
                  <option value="">Sélectionnez un pôle</option>
                  <option value="Ingénierie Logicielle">Ingénierie Logicielle</option>
                  <option value="RH & Talent Acquisition">RH & Talent Acquisition</option>
                  <option value="Marketing Digital">Marketing Digital</option>
                  <option value="Audit & Finance">Audit & Finance</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Période : Début</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="date" required className={inputClass}
                  value={formData.startDate}
                  onChange={e => setFormData({...formData, startDate: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Période : Fin</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="date" required className={inputClass}
                  value={formData.endDate}
                  onChange={e => setFormData({...formData, endDate: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="group border-2 border-dashed border-slate-200 rounded-[32px] p-12 flex flex-col items-center justify-center text-slate-500 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition-all cursor-pointer">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white transition-colors">
              <Upload className="w-8 h-8 opacity-60 group-hover:opacity-100" />
            </div>
            <p className="font-bold text-lg">Curriculum Vitae (CV)</p>
            <p className="text-sm opacity-60 mt-2 font-medium">PDF, DOCX (Max 5MB)</p>
            <input type="file" className="hidden" />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-xl shadow-2xl shadow-blue-500/20 hover:bg-blue-500 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-3"
          >
            Envoyer le dossier <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
