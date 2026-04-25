'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TaskProject, Todo, ProjectPermissions } from '../types';

const DEFAULT_PERMISSIONS: ProjectPermissions = {
  isPublic: false,
  allowView: true,
  allowMarkDone: true,
  allowEdit: true
};

interface ProjectContextType {
  projects: TaskProject[];
  sharingProject: TaskProject | null;
  setSharingProject: (project: TaskProject | null) => void;
  handleCreateProject: (title: string) => void;
  handleUpdateTasks: (projectId: string, tasks: Todo[]) => void;
  handleUpdatePermissions: (projectId: string, permissions: ProjectPermissions) => void;
  handleDeleteProject: (projectId: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<TaskProject[]>([]);
  const [sharingProject, setSharingProject] = useState<TaskProject | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('geometric-pop-projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('geometric-pop-projects', JSON.stringify(projects));
    }
  }, [projects, isLoaded]);

  const handleCreateProject = (title: string) => {
    const newProject: TaskProject = {
      id: crypto.randomUUID(),
      title,
      ownerId: 'local-user',
      createdAt: Date.now(),
      tasks: [],
      permissions: { ...DEFAULT_PERMISSIONS }
    };
    setProjects([newProject, ...projects]);
  };

  const handleUpdateTasks = (projectId: string, tasks: Todo[]) => {
    setProjects(projects.map(p => p.id === projectId ? { ...p, tasks } : p));
  };

  const handleUpdatePermissions = (projectId: string, permissions: ProjectPermissions) => {
    setProjects(projects.map(p => p.id === projectId ? { ...p, permissions } : p));
    if (sharingProject?.id === projectId) {
      setSharingProject({ ...sharingProject, permissions });
    }
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      sharingProject,
      setSharingProject,
      handleCreateProject,
      handleUpdateTasks,
      handleUpdatePermissions,
      handleDeleteProject
    }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
}
