"use client";

import { ProjectLightboxProvider } from "@/components/ProjectLightboxProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ProjectLightboxProvider>{children}</ProjectLightboxProvider>;
}
