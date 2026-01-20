
import React, { useState, useRef, useEffect } from 'react';
import { DesignProject, DesignElement } from '../types';
import { Download, Save, ArrowLeft, Type, Plus, Minus, Move, Trash2, Layout, Sliders, Palette, MousePointer2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Props {
  project: DesignProject;
  onSave: (p: DesignProject) => void;
  onBack: () => void;
}

const DesignCanvas: React.FC<Props> = ({ project, onSave, onBack }) => {
  const [currentProject, setCurrentProject] = useState<DesignProject>(project);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const selectedElement = currentProject.elements.find(e => e.id === selectedId);

  const updateElement = (id: string, updates: Partial<DesignElement>) => {
    const newElements = currentProject.elements.map(e => e.id === id ? { ...e, ...updates } : e);
    setCurrentProject({ ...currentProject, elements: newElements, updatedAt: Date.now() });
  };

  const addTextElement = () => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type: 'text',
      content: 'Nuevo Texto',
      x: 50,
      y: 50,
      fontSize: 32,
      color: '#ffffff',
      fontWeight: 'bold',
      fontFamily: 'Inter'
    };
    setCurrentProject({
      ...currentProject,
      elements: [...currentProject.elements, newElement],
      updatedAt: Date.now()
    });
    setSelectedId(newElement.id);
  };

  const deleteElement = (id: string) => {
    setCurrentProject({
      ...currentProject,
      elements: currentProject.elements.filter(e => e.id !== id),
      updatedAt: Date.now()
    });
    setSelectedId(null);
  };

  const handleDownload = async (format: 'png' | 'jpg') => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      toast.loading('Generando archivo de alta calidad...');
      const { toPng, toJpeg } = await import('html-to-image');
      
      const dataUrl = format === 'png' 
        ? await toPng(canvas, { quality: 1.0, pixelRatio: 3 })
        : await toJpeg(canvas, { quality: 1.0, pixelRatio: 3 });

      const link = document.createElement('a');
      link.download = `${currentProject.title.replace(/\s+/g, '_')}_final.${format}`;
      link.href = dataUrl;
      link.click();
      toast.dismiss();
      toast.success('¡Diseño descargado!');
    } catch (err) {
      toast.dismiss();
      toast.error('Error al generar la imagen');
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)] animate-in fade-in duration-700">
      {/* Professional Editor Form Sidebar */}
      <aside className="w-full lg:w-96 bg-white rounded-[2rem] shadow-xl border border-slate-100 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Editor de Diseño</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">AI Studio Pro v2.5</p>
          </div>
          <button 
            onClick={() => onSave(currentProject)}
            className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-all"
            title="Guardar cambios"
          >
            <Save className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          {/* Main Actions */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Agregar Elementos</label>
            <button 
              onClick={addTextElement}
              className="w-full flex items-center justify-between px-5 py-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all shadow-lg font-bold group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Type className="w-4 h-4" />
                </div>
                <span>Caja de Texto</span>
              </div>
              <Plus className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>

          {/* Configuration Form for Selected Element */}
          {selectedElement ? (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] flex items-center space-x-1">
                    <Sliders className="w-3 h-3" />
                    <span>Propiedades del Texto</span>
                  </label>
                  <button onClick={() => deleteElement(selectedElement.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-600">Mensaje / Contenido</label>
                    <textarea 
                      value={selectedElement.content}
                      onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                      className="w-full rounded-xl border-slate-200 text-sm py-3 px-4 bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none font-medium"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-600 flex items-center space-x-1">
                        <Palette className="w-3 h-3" />
                        <span>Color</span>
                      </label>
                      <div className="flex items-center space-x-2 p-1 bg-white rounded-xl border border-slate-200">
                        <input 
                          type="color" 
                          value={selectedElement.color}
                          onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                          className="w-8 h-8 rounded-lg border-0 cursor-pointer overflow-hidden p-0"
                        />
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">{selectedElement.color}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-600">Tamaño</label>
                      <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 p-1">
                        <button onClick={() => updateElement(selectedElement.id, { fontSize: Math.max(10, (selectedElement.fontSize || 24) - 4) })} className="w-8 h-8 flex items-center justify-center hover:bg-slate-50 rounded-lg"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-black text-slate-900">{selectedElement.fontSize}</span>
                        <button onClick={() => updateElement(selectedElement.id, { fontSize: (selectedElement.fontSize || 24) + 4 })} className="w-8 h-8 flex items-center justify-center hover:bg-slate-50 rounded-lg"><Plus className="w-3 h-3" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] flex items-center space-x-1">
                  <Move className="w-3 h-3" />
                  <span>Posicionamiento Preciso</span>
                </label>
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Horizontal (%)</label>
                    <input 
                      type="range" min="0" max="100"
                      value={selectedElement.x}
                      onChange={(e) => updateElement(selectedElement.id, { x: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Vertical (%)</label>
                    <input 
                      type="range" min="0" max="100"
                      value={selectedElement.y}
                      onChange={(e) => updateElement(selectedElement.id, { y: parseInt(e.target.value) })}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 px-6 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200 text-center space-y-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <MousePointer2 className="w-6 h-6 text-slate-300" />
              </div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                Selecciona un elemento para configurar su apariencia
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-900 space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 text-center">Exportar Producción</label>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => handleDownload('png')}
              className="flex items-center justify-center space-x-2 bg-white/10 text-white py-4 rounded-xl text-xs font-black hover:bg-white/20 transition-all border border-white/5"
            >
              <Download className="w-4 h-4" />
              <span>PNG HD</span>
            </button>
            <button 
              onClick={() => handleDownload('jpg')}
              className="flex items-center justify-center space-x-2 bg-indigo-600 text-white py-4 rounded-xl text-xs font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/50"
            >
              <Download className="w-4 h-4" />
              <span>JPG 4K</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Canvas Viewport */}
      <div className="flex-1 bg-slate-100 rounded-[3rem] p-6 lg:p-12 overflow-hidden flex items-center justify-center relative group">
        {/* Viewport Info Overlay */}
        <div className="absolute top-8 left-12 flex items-center space-x-4 z-20 pointer-events-none">
          <div className="px-3 py-1 bg-white/80 backdrop-blur rounded-full text-[10px] font-black text-slate-900 border border-slate-100 shadow-sm uppercase tracking-widest">
            {currentProject.type}
          </div>
          <div className="px-3 py-1 bg-white/80 backdrop-blur rounded-full text-[10px] font-black text-indigo-600 border border-slate-100 shadow-sm uppercase tracking-widest">
            {currentProject.niche}
          </div>
        </div>

        <div className="w-full h-full flex items-center justify-center max-w-4xl">
          <div 
            ref={canvasRef}
            className="relative bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden flyer-ratio transition-all duration-500 rounded-lg"
            style={{ width: '800px', height: '800px', transform: 'scale(1)' }}
          >
            {/* Background Image Layer */}
            <img 
              src={currentProject.backgroundImage} 
              alt="Background" 
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
              draggable={false}
            />
            
            {/* Design Elements Layer */}
            {currentProject.elements.map((el) => (
              <div
                key={el.id}
                onClick={(e) => { e.stopPropagation(); setSelectedId(el.id); }}
                className={`absolute cursor-move select-none transition-all duration-200 group/el ${selectedId === el.id ? 'ring-4 ring-indigo-500 ring-offset-4 rounded-sm' : 'hover:ring-2 hover:ring-indigo-300 hover:rounded-sm'}`}
                style={{
                  left: `${el.x}%`,
                  top: `${el.y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: selectedId === el.id ? 20 : 10
                }}
              >
                {el.type === 'text' && (
                  <div
                    style={{
                      fontSize: `${el.fontSize}px`,
                      color: el.color,
                      fontWeight: el.fontWeight,
                      fontFamily: el.fontFamily,
                      textAlign: 'center',
                      whiteSpace: 'pre-wrap',
                      lineHeight: '1.2',
                      textShadow: '0px 4px 8px rgba(0,0,0,0.6)',
                      padding: '8px'
                    }}
                  >
                    {el.content}
                  </div>
                )}
                
                {/* Visual anchor for selected element */}
                {selectedId === el.id && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-3 py-1 rounded text-[10px] font-black whitespace-nowrap shadow-xl">
                    MOVER ELEMENTO
                  </div>
                )}
              </div>
            ))}

            {/* Click surface for deselecting */}
            <div className="absolute inset-0 z-0" onClick={() => setSelectedId(null)} />
          </div>
        </div>
        
        {/* Canvas Background Info */}
        <div className="absolute bottom-12 right-12 text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] pointer-events-none">
          Draft Preview Mode
        </div>
      </div>
    </div>
  );
};

export default DesignCanvas;
