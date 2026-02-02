
import React, { useState } from 'react';
import { 
  Users, 
  FileText, 
  LayoutDashboard, 
  Bell,
  Menu,
  X,
  ClipboardList,
  Award,
  LogOut,
  Search,
  ChevronDown,
  Layers
} from 'lucide-react';
import { Intern, InternStatus, Notification } from './types';
import Dashboard from './views/Dashboard';
import ApplicationForm from './views/ApplicationForm';
import RHPanel from './views/RHPanel';
import TutorPanel from './views/TutorPanel';
import EvaluationView from './views/EvaluationView';
import Login from './views/Login';
import { mockInterns } from './mockData';

type Role = 'ADMIN' | 'USER' | null;

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<Role>(null);
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [interns, setInterns] = useState<Intern[]>(mockInterns);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogin = (role: Role) => {
    setUserRole(role);
    setIsAuthenticated(true);

    if (role === 'USER') {
      setActiveView('dashboard'); // user va sur dashboard
    } else if (role === 'ADMIN') {
      setActiveView('rh'); // admin va sur RHPanel
    }
  };


  

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  const addNotification = (message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const newNotif: Notification = {
      id: Date.now().toString(),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [newNotif, ...prev].slice(0, 5));
  };

  const updateIntern = (updatedIntern: Intern) => {
    setInterns(prev => prev.map(i => i.id === updatedIntern.id ? updatedIntern : i));
  };

  const allNavItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, roles: ['ADMIN'] },
    { id: 'apply', label: 'Candidature', icon: FileText, roles: ['USER', 'ADMIN'] },
    { id: 'rh', label: 'Validation RH', icon: Users, roles: ['ADMIN'] },
    { id: 'tutor', label: 'Onboarding', icon: ClipboardList, roles: ['ADMIN'] },
    { id: 'evaluation', label: 'Evaluations', icon: Award, roles: ['ADMIN'] },
  ];

  const navItems = allNavItems.filter(item => userRole && item.roles.includes(userRole));

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-white font-inter text-slate-900 overflow-hidden">
      {/* Dynamic Sidebar */}
      <aside className={`
        ${isSidebarOpen ? 'w-80' : 'w-0 lg:w-20'}
        relative h-full bg-[#0a0c10] text-white transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col shadow-2xl z-50
      `}>
        <div className="p-8 flex items-center justify-between overflow-hidden">
          <div className="flex items-center gap-4 min-w-max">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[18px] flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Layers className="text-white w-6 h-6" />
            </div>
            {isSidebarOpen && <h1 className="text-xl font-black tracking-tighter">RIF STAGES</h1>}
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-10 overflow-hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`
                w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all relative group
                ${activeView === item.id 
                  ? 'bg-white/10 text-white shadow-xl' 
                  : 'text-slate-500 hover:text-white hover:bg-white/5'}
              `}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${activeView === item.id ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
              {isSidebarOpen && <span>{item.label}</span>}
              {activeView === item.id && isSidebarOpen && (
                <div className="ml-auto w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_10px_#3b82f6]" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className={`
              w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-black text-red-400 hover:bg-red-500 hover:text-white transition-all group
              ${!isSidebarOpen && 'justify-center px-0'}
            `}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {isSidebarOpen && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#f8fafc] relative">
        <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-10 flex items-center justify-between z-40">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-3 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors text-slate-600"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden md:flex items-center relative group">
              <Search className="absolute left-4 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Intelligence Search..." 
                className="bg-slate-100/50 border-none rounded-2xl pl-12 pr-6 py-3 text-sm font-medium w-64 focus:w-80 transition-all outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-blue-500 hover:border-blue-100 transition-all cursor-pointer relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white" />
             </div>
             
             <div className="h-10 w-[1px] bg-slate-200 mx-2" />

             <div className="flex items-center gap-4 pl-2 pr-1 py-1 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer group">
               <div className="text-right hidden sm:block">
                 <p className="text-sm font-black text-slate-900 leading-none">{userRole === 'ADMIN' ? 'Admin RIF' : 'Utilisateur'}</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Level 4 Node</p>
               </div>
               <img 
                 src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userRole === 'ADMIN' ? 'admin' : 'user'}`} 
                 className="w-12 h-12 rounded-[18px] bg-slate-100 p-0.5 border-2 border-white shadow-sm group-hover:shadow-md transition-all" 
                 alt="Profile" 
               />
               <ChevronDown className="w-4 h-4 text-slate-400" />
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 lg:p-14">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-1 bg-blue-600 rounded-full" />
                <span className="text-xs font-black text-blue-600 uppercase tracking-[0.4em]">{userRole} ENVIRONMENT</span>
              </div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter">
                {allNavItems.find(n => n.id === activeView)?.label}
              </h2>
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 cubic-bezier(0.23,1,0.32,1)">
              {activeView === 'dashboard' && userRole === 'ADMIN' && <Dashboard interns={interns} />}
              {activeView === 'apply' && <ApplicationForm onNewIntern={(intern) => {
                setInterns(prev => [...prev, intern]);
                addNotification(`Nouveau dossier : ${intern.firstName}`, 'success');
                if (userRole === 'ADMIN') setActiveView('dashboard');
                else alert("Votre candidature a été transmise au service RH.");
              }} />}
              {activeView === 'rh' && userRole === 'ADMIN' && <RHPanel interns={interns} onUpdateIntern={updateIntern} />}
              {activeView === 'tutor' && userRole === 'ADMIN' && <TutorPanel interns={interns} onUpdateIntern={updateIntern} />}
              {activeView === 'evaluation' && userRole === 'ADMIN' && <EvaluationView interns={interns} onUpdateIntern={updateIntern} />}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
