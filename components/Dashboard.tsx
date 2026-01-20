
import React, { useState } from 'react';
import { NICHES } from '../constants';
import { DesignProject, DesignType } from '../types';
import { generateDesignBackground } from '../services/geminiService';
import { toast } from 'react-hot-toast';
import { Plus, Trash2, Edit3, Image as ImageIcon, Loader2, Sparkles, Check, X, Eye } from 'lucide-react';

interface Props {
  projects: DesignProject[];
  onNewProject: (p: DesignProject) => void;
  onEditProject: (p: DesignProject) => void;
  onDeleteProject: (id: string) => void;
}

const Dashboard: React.FC<Props> = ({ projects, onNewProject, onEditProject, onDeleteProject }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [niche, setNiche] = useState(NICHES[0]);
  const [type, setType] = useState<DesignType>(DesignType.FLYER);
  const [prompt, setPrompt] = useState('');
  const [previewProject, setPreviewProject] = useState<DesignProject | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Por favor ingresa una descripción para el diseño');
      return;
    }

    setIsGenerating(true);
    setPreviewProject(null);
    try {
      const background = await generateDesignBackground(prompt, niche);
      
      const newProject: DesignProject = {
        id: Date.now().toString(),
        title: `${type} para ${niche}`,
        niche: niche,
        type: type,
        backgroundImage: background,
        elements: [
          {
            id: '1',
            type: 'text',
            content: niche.toUpperCase(),
            x: 50,
            y: 35,
            fontSize: 48,
            color: '#ffffff',
            fontWeight: 'bold',
            fontFamily: 'Inter'
          },
          {
            id: '2',
            type: 'text',
            content: 'CALIDAD PREMIUM',
            x: 50,
            y: 55,
            fontSize: 24,
            color: '#ffffff',
            fontWeight: 'normal',
            fontFamily: 'Inter'
          }
        ],
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      
      setPreviewProject(newProject);
      toast.success('¡Diseño generado con éxito!');
    } catch (error) {
      toast.error('Error generando diseño. Intenta nuevamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  const confirmProject = () => {
    if (previewProject) {
      onNewProject(previewProject);
      setPreviewProject(null);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Generation Form & Preview Section */}
      <section className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Form Side */}
          <div className="lg:w-1/2 p-8 md:p-12 space-y-8 bg-slate-50/50 border-r border-slate-100">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>AI Magic</span>
              </div>
              <h2 className="text-3xl font-black text-slate-900 leading-tight">Crea tu Diseño Maestro</h2>
              <p className="text-slate-500">Completa el formulario y visualiza el poder de la IA en segundos.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">1. Selecciona el Rubro</label>
                <select 
                  value={niche} 
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full rounded-2xl border-slate-200 bg-white py-4 px-5 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition-all"
                >
                  {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">2. Tipo de Formato</label>
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value as DesignType)}
                  className="w-full rounded-2xl border-slate-200 bg-white py-4 px-5 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition-all"
                >
                  {Object.values(DesignType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">3. Estilo y Concepto</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ej: Elegante, colores corporativos, estilo minimalista..."
                  rows={3}
                  className="w-full rounded-2xl border-slate-200 bg-white py-4 px-5 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition-all resize-none"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`w-full flex items-center justify-center space-x-3 bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl hover:bg-indigo-600 transition-all transform hover:-translate-y-1 active:translate-y-0 ${isGenerating ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin w-6 h-6" />
                    <span>GENERANDO...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6" />
                    <span>GENERAR VISTA PREVIA</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview Side */}
          <div className="lg:w-1/2 p-8 md:p-12 bg-white flex flex-col items-center justify-center min-h-[400px]">
            {previewProject ? (
              <div className="w-full max-w-sm space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
                  <img 
                    src={previewProject.backgroundImage} 
                    alt="AI Preview" 
                    className="w-full h-full object-cover"
                  />
                  {/* Mock Overlay of elements */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    {previewProject.elements.map(el => el.type === 'text' && (
                      <div key={el.id} style={{ fontSize: `${el.fontSize!/2}px`, color: el.color, fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                        {el.content}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button 
                    onClick={confirmProject}
                    className="flex-1 flex items-center justify-center space-x-2 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                  >
                    <Check className="w-5 h-5" />
                    <span>EDITAR DISEÑO</span>
                  </button>
                  <button 
                    onClick={() => setPreviewProject(null)}
                    className="flex items-center justify-center p-4 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4 max-w-xs">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto border-2 border-dashed border-slate-200">
                  <Eye className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Visualizador en Tiempo Real</h3>
                <p className="text-sm text-slate-400">Aquí aparecerá tu diseño una vez que la IA termine de procesarlo.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h3 className="text-3xl font-black text-slate-900">Historial de Diseños</h3>
            <p className="text-slate-500">Gestiona, descarga y reutiliza tus creaciones previas.</p>
          </div>
          <div className="px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 font-bold text-sm">
            {projects.length} Proyectos Guardados
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="bg-slate-50 rounded-[40px] border-4 border-dashed border-slate-100 h-80 flex flex-col items-center justify-center text-slate-300 space-y-4">
            <div className="p-6 bg-white rounded-full shadow-sm">
              <ImageIcon className="w-12 h-12 opacity-20" />
            </div>
            <p className="font-medium">No hay diseños en tu galería todavía</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {projects.map((p) => (
              <div key={p.id} className="group bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 overflow-hidden transform hover:-translate-y-2">
                <div className="aspect-square bg-slate-100 relative overflow-hidden">
                  <img src={p.backgroundImage} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-slate-900 uppercase tracking-tighter shadow-sm">
                    {p.type}
                  </div>

                  <div className="absolute inset-0 bg-indigo-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 backdrop-blur-[2px]">
                    <button 
                      onClick={() => onEditProject(p)}
                      className="p-4 bg-white rounded-2xl text-indigo-600 hover:bg-indigo-50 transition-all transform scale-90 group-hover:scale-100 shadow-xl font-bold flex items-center space-x-2"
                    >
                      <Edit3 className="w-5 h-5" />
                      <span>ABRIR</span>
                    </button>
                    <button 
                      onClick={() => onDeleteProject(p.id)}
                      className="p-4 bg-white/20 backdrop-blur text-white rounded-2xl hover:bg-red-500 hover:text-white transition-all transform scale-90 group-hover:scale-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-black text-slate-900 truncate text-lg">{p.title}</h4>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-500">{p.niche}</span>
                    <span className="text-[10px] font-medium text-slate-400">{new Date(p.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
