"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import ProjectLightbox from "@/components/ProjectLightbox";

interface ProjectLightboxContextValue {
  openProject: (id: string) => void;
  closeProject: () => void;
}

const ProjectLightboxContext =
  createContext<ProjectLightboxContextValue | null>(null);

export function useProjectLightbox() {
  const context = useContext(ProjectLightboxContext);
  if (!context) {
    throw new Error("useProjectLightbox must be used within ProjectLightboxProvider");
  }
  return context;
}

export function ProjectLightboxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [projectId, setProjectId] = useState<string | null>(null);

  const openProject = useCallback((id: string) => {
    setProjectId(id);
  }, []);

  const closeProject = useCallback(() => {
    setProjectId(null);
  }, []);

  const value = useMemo(
    () => ({ openProject, closeProject }),
    [openProject, closeProject]
  );

  return (
    <ProjectLightboxContext.Provider value={value}>
      {children}
      <ProjectLightbox projectId={projectId} onClose={closeProject} />
    </ProjectLightboxContext.Provider>
  );
}
