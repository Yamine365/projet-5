
import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  CheckCircle2, 
  XCircle, 
  FileText,
  Loader2,
  Printer
} from 'lucide-react';
import { Intern, InternStatus } from '../types';
import { generateConventionDraft } from '../services/geminiService';

interface RHPanelProps {
  interns: Intern[];
  onUpdateIntern: (intern: Intern) => void;
}

const RHPanel: React.FC<RHPanelProps> = ({ interns, onUpdateIntern }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);
  const [selectedIntern, setSelectedIntern] = useState<Intern | null>(null);

  const handleValidate = async (intern: Intern) => {
    setGeneratingFor(intern.id);
    try {
      const draft = await generateConventionDraft(
        `${intern.firstName} ${intern.lastName}`, 
        intern.role, 
        `du ${intern.startDate} au ${intern.endDate}`
      );
      
      onUpdateIntern({
        ...intern,
        status: InternStatus.VALIDATED,
        conventionText: draft
      });
      setSelectedIntern({ ...intern, conventionText: draft, status: InternStatus.VALIDATED });
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingFor(null);
    }
  };

  const filtered = interns.filter(i => 
    i.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher un stagiaire..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50">
            <Filter className="w-4 h-4" /> Filtres
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 shadow-lg shadow-blue-100">
            Exporter PDF
          </button>
        </div>
      </div>

      {/* Intern Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Candidat</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Rôle & École</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Statut</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(intern => (
              <tr key={intern.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={`https://picsum.photos/40/40?random=${intern.id}`} className="w-10 h-10 rounded-full" alt="" />
                    <div>
                      <div className="font-semibold text-slate-800">{intern.firstName} {intern.lastName}</div>
                      <div className="text-xs text-slate-500">{intern.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-slate-700">{intern.role}</div>
                  <div className="text-xs text-slate-400">{intern.school}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    intern.status === InternStatus.PENDING ? 'bg-orange-100 text-orange-700' :
                    intern.status === InternStatus.VALIDATED ? 'bg-blue-100 text-blue-700' :
                    intern.status === InternStatus.ACTIVE ? 'bg-green-100 text-green-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {intern.status === InternStatus.PENDING ? 'En attente' : 
                     intern.status === InternStatus.VALIDATED ? 'Validé' : 
                     intern.status === InternStatus.ACTIVE ? 'En poste' : intern.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {intern.status === InternStatus.PENDING && (
                      <>
                        <button 
                          onClick={() => handleValidate(intern)}
                          disabled={generatingFor === intern.id}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Valider et Générer Convention"
                        >
                          {generatingFor === intern.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <XCircle className="w-5 h-5" />
                        </button>
                      </>
                    )}
                    {intern.conventionText && (
                      <button 
                        onClick={() => setSelectedIntern(intern)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Voir Convention"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                    )}
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Convention Modal */}
      {selectedIntern && selectedIntern.conventionText && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">Convention de Stage - {selectedIntern.firstName}</h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">
                  <Printer className="w-4 h-4" /> Imprimer
                </button>
                <button 
                  onClick={() => setSelectedIntern(null)}
                  className="p-2 text-slate-400 hover:bg-slate-200 rounded-full"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-12 bg-white">
              <div className="max-w-2xl mx-auto space-y-4 font-serif text-slate-800 leading-relaxed whitespace-pre-wrap">
                {selectedIntern.conventionText}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RHPanel;
