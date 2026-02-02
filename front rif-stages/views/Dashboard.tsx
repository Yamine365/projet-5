
import React from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Calendar as CalendarIcon,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Intern, InternStatus } from '../types';

interface DashboardProps {
  interns: Intern[];
}

const Dashboard: React.FC<DashboardProps> = ({ interns }) => {
  const stats = [
    { label: 'Candidatures', value: interns.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { label: 'En attente', value: interns.filter(i => i.status === InternStatus.PENDING).length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
    { label: 'Actifs', value: interns.filter(i => i.status === InternStatus.ACTIVE).length, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
    { label: 'Évaluations', value: interns.filter(i => i.status === InternStatus.EVALUATION).length, icon: AlertCircle, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  ];

  const statusData = [
    { name: 'Pending', count: interns.filter(i => i.status === InternStatus.PENDING).length, color: '#f97316' },
    { name: 'Validated', count: interns.filter(i => i.status === InternStatus.VALIDATED).length, color: '#3b82f6' },
    { name: 'Onboarding', count: interns.filter(i => i.status === InternStatus.ONBOARDING).length, color: '#06b6d4' },
    { name: 'Active', count: interns.filter(i => i.status === InternStatus.ACTIVE).length, color: '#22c55e' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Premium Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className={`group bg-white p-8 rounded-[32px] border ${stat.border} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500`}>
            <div className="flex items-start justify-between mb-8">
              <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-black text-green-500 uppercase tracking-widest bg-green-50 px-2 py-1 rounded-lg">
                <TrendingUp className="w-3 h-3" /> +12%
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</div>
              <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Advanced Flux Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[100px] opacity-40 -translate-y-1/2 translate-x-1/2" />
          
          <div className="flex items-center justify-between mb-10 relative z-10">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Flux Stagiaires</h3>
              <p className="text-slate-400 text-sm font-medium mt-1">Répartition par étape du cycle de vie</p>
            </div>
            <button className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition-colors">
              Rapport détaillé <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="h-80 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} 
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc', radius: 12}}
                  contentStyle={{ 
                    borderRadius: '24px', 
                    border: 'none', 
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)',
                    padding: '16px'
                  }}
                />
                <Bar dataKey="count" radius={[10, 10, 10, 10]} barSize={50}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calendar / Activity Panel */}
        <div className="bg-[#0a0c10] text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/10 to-transparent pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-10 relative z-10">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold tracking-tight">Agenda</h3>
          </div>

          <div className="space-y-6 relative z-10">
            {[
              { date: '12 Juin', event: 'Onboarding - Sarah L.', color: 'border-blue-500' },
              { date: '14 Juin', event: 'Entretien - Lucas M.', color: 'border-orange-500' },
              { date: '15 Juin', event: 'Évaluation - Amélie P.', color: 'border-green-500' },
              { date: '18 Juin', event: 'Sync Tuteurs RIF', color: 'border-slate-500' },
            ].map((ev, i) => (
              <div key={i} className="flex gap-5 group/item cursor-pointer">
                <div className="flex flex-col items-center justify-center min-w-[50px] bg-white/5 rounded-2xl p-2 text-center border border-white/5 group-hover/item:bg-white/10 transition-colors">
                  <span className="text-[9px] font-black text-slate-500 uppercase">{ev.date.split(' ')[1]}</span>
                  <span className="text-sm font-black text-white">{ev.date.split(' ')[0]}</span>
                </div>
                <div className={`flex-1 flex flex-col justify-center border-l-2 ${ev.color} pl-4 group-hover/item:pl-6 transition-all`}>
                  <div className="text-sm font-bold text-white group-hover/item:text-blue-400 transition-colors">{ev.event}</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Automated Task</div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-10 py-4 text-xs font-black uppercase tracking-[0.2em] text-white bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all">
            Full Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
