
import React, { useState, useEffect } from 'react';
import { DesignProject, User } from './types';
import { AUTH_CREDENTIALS } from './constants';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import DesignCanvas from './components/DesignCanvas';
import { Toaster, toast } from 'react-hot-toast';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'editor'>('dashboard');
  const [activeProject, setActiveProject] = useState<DesignProject | null>(null);
  const [projects, setProjects] = useState<DesignProject[]>([]);

  // Load projects from "database" (localStorage)
  useEffect(() => {
    const saved = localStorage.getItem('ai_design_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
  }, []);

  const saveProjects = (newProjects: DesignProject[]) => {
    setProjects(newProjects);
    localStorage.setItem('ai_design_projects', JSON.stringify(newProjects));
  };

  const handleLogin = (u: string, p: string) => {
    if (u === AUTH_CREDENTIALS.username && p === AUTH_CREDENTIALS.password) {
      const newUser = { username: u, isAuthenticated: true };
      setUser(newUser);
      toast.success('Bienvenido Administrador');
    } else {
      toast.error('Credenciales incorrectas');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  const startNewProject = (project: DesignProject) => {
    setActiveProject(project);
    setCurrentView('editor');
  };

  const deleteProject = (id: string) => {
    const filtered = projects.filter(p => p.id !== id);
    saveProjects(filtered);
    toast.success('Proyecto eliminado');
  };

  const updateProject = (updated: DesignProject) => {
    const exists = projects.find(p => p.id === updated.id);
    let newProjects;
    if (exists) {
      newProjects = projects.map(p => p.id === updated.id ? updated : p);
    } else {
      newProjects = [updated, ...projects];
    }
    saveProjects(newProjects);
    setActiveProject(updated);
    toast.success('Diseño guardado exitosamente');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <LoginPage onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">AI Studio Pro</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-slate-500 hidden sm:inline">Hola, {user.username}</span>
              <button 
                onClick={handleLogout}
                className="text-sm font-medium text-red-600 hover:text-red-500 transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {currentView === 'dashboard' ? (
          <Dashboard 
            projects={projects} 
            onNewProject={startNewProject} 
            onEditProject={(p) => { setActiveProject(p); setCurrentView('editor'); }}
            onDeleteProject={deleteProject}
          />
        ) : (
          <DesignCanvas 
            project={activeProject!} 
            onSave={updateProject}
            onBack={() => setCurrentView('dashboard')}
          />
        )}
      </main>
      <Toaster position="bottom-right" />
    </div>
  );
};

export default App;
