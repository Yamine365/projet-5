
import React, { useState } from 'react';
import { 
  Star, 
  Award, 
  FileCheck, 
  Loader2, 
  Download, 
  X,
  Printer,
  ChevronRight
} from 'lucide-react';
import { Intern, InternStatus } from '../types';
import { generateCompletionCertificate } from '../services/geminiService';

interface EvaluationViewProps {
  interns: Intern[];
  onUpdateIntern: (intern: Intern) => void;
}

const EvaluationView: React.FC<EvaluationViewProps> = ({ interns, onUpdateIntern }) => {
  const [selectedForEval, setSelectedForEval] = useState<Intern | null>(null);
  const [loadingCert, setLoadingCert] = useState<string | null>(null);
  const [evalData, setEvalData] = useState({ score: 5, comment: '' });
  const [showCertificate, setShowCertificate] = useState<string | null>(null);

  const activeOrEvalInterns = interns.filter(i => 
    i.status === InternStatus.ACTIVE || 
    i.status === InternStatus.EVALUATION ||
    i.status === InternStatus.COMPLETED
  );

  const handleSubmitEval = async (intern: Intern) => {
    setLoadingCert(intern.id);
    try {
      const cert = await generateCompletionCertificate(
        `${intern.firstName} ${intern.lastName}`,
        intern.role,
        evalData.comment
      );
      
      onUpdateIntern({
        ...intern,
        status: InternStatus.COMPLETED,
        evaluationComment: evalData.comment,
        evaluationScore: evalData.score,
        conventionText: cert // Reusing this field or adding dedicated certText
      });
      setSelectedForEval(null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingCert(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeOrEvalInterns.map(intern => (
          <div key={intern.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all group">
            <div className="flex items-center gap-4 mb-6">
              <img src={`https://picsum.photos/50/50?random=${intern.id}`} className="w-12 h-12 rounded-full border-2 border-slate-100" alt="" />
              <div>
                <h4 className="font-bold text-slate-800">{intern.firstName} {intern.lastName}</h4>
                <p className="text-xs text-slate-500">{intern.role}</p>
              </div>
            </div>

            {intern.status === InternStatus.COMPLETED ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-medium">Évaluation finale</span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < (intern.evaluationScore || 0) ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 bg-slate-50 p-3 rounded-lg border border-slate-100 italic">
                  "{intern.evaluationComment}"
                </p>
                <button 
                  onClick={() => setShowCertificate(intern.conventionText || null)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-bold hover:bg-blue-100 transition-colors"
                >
                  <Award className="w-4 h-4" /> Voir l'Attestation
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>Fin de stage prévue</span>
                  <span className="font-bold text-slate-600">{intern.endDate}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '85%' }} />
                </div>
                <button 
                  onClick={() => setSelectedForEval(intern)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-800 text-white rounded-xl text-sm font-bold hover:bg-slate-900 transition-colors"
                >
                  <FileCheck className="w-4 h-4" /> Évaluer le Stagiaire
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Evaluation Form Modal */}
      {selectedForEval && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-8 border-b border-slate-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">Évaluation de fin de stage</h3>
                  <p className="text-slate-500">Pour {selectedForEval.firstName} {selectedForEval.lastName}</p>
                </div>
                <button onClick={() => setSelectedForEval(null)} className="p-2 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Score global</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(num => (
                      <button 
                        key={num}
                        onClick={() => setEvalData({ ...evalData, score: num })}
                        className={`p-3 rounded-xl transition-all ${
                          evalData.score >= num ? 'bg-yellow-100 text-yellow-600' : 'bg-slate-50 text-slate-300'
                        }`}
                      >
                        <Star className={`w-6 h-6 ${evalData.score >= num ? 'fill-current' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Commentaires et feedback</label>
                  <textarea 
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl h-32 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                    placeholder="Résumez les points forts, les axes d'amélioration..."
                    value={evalData.comment}
                    onChange={e => setEvalData({ ...evalData, comment: e.target.value })}
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-2xl flex items-start gap-3">
                  <Award className="w-5 h-5 text-blue-600 shrink-0" />
                  <p className="text-xs text-blue-800 leading-relaxed">
                    <strong>Note:</strong> En validant, l'IA générera automatiquement une attestation de stage officielle basée sur votre évaluation.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 flex gap-4">
              <button 
                onClick={() => setSelectedForEval(null)}
                className="flex-1 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-all"
              >
                Annuler
              </button>
              <button 
                onClick={() => handleSubmitEval(selectedForEval)}
                disabled={!evalData.comment || loadingCert === selectedForEval.id}
                className="flex-[2] py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
              >
                {loadingCert === selectedForEval.id ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Validation...</>
                ) : (
                  <><FileCheck className="w-5 h-5" /> Valider & Générer Certificat</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Viewer Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[40px] shadow-2xl overflow-hidden flex flex-col border-[12px] border-slate-100 animate-in zoom-in-95">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">ATTESTATION OFFICIELLE</h3>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-2xl font-bold text-sm hover:bg-slate-900">
                  <Download className="w-4 h-4" /> PDF
                </button>
                <button onClick={() => setShowCertificate(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-16 bg-[#fafafa]">
              <div className="bg-white max-w-2xl mx-auto shadow-sm border border-slate-100 p-12 min-h-[600px] flex flex-col relative overflow-hidden">
                {/* Visual accents for certificate */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full opacity-50" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-50 rounded-tr-full opacity-50" />
                
                <div className="text-center mb-12">
                  <h1 className="text-3xl font-serif text-slate-800 mb-2">GROUPE RIF</h1>
                  <p className="text-slate-400 font-bold tracking-widest text-xs uppercase">Certificate of Excellence</p>
                </div>

                <div className="flex-1 font-serif text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
                  {showCertificate}
                </div>

                <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Délivré le</p>
                    <p className="text-sm font-bold text-slate-700">{new Date().toLocaleDateString()}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-24 h-12 bg-slate-50 mb-2 rounded flex items-center justify-center italic text-slate-300 font-serif">Signature</div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Direction RH</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EvaluationView;
