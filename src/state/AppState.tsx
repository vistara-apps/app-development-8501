    import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
    import { Distribution, Founder, Project, VestingSchedule } from "../types";
    import { id, load, save } from "../utils/storage";

    type AppCtx = {
      founder: Founder;
      projects: Project[];
      distributions: Distribution[];
      vestingSchedules: VestingSchedule[];
      createProject: (p: Omit<Project, "projectId" | "createdAt" | "status"> & Partial<Pick<Project, "status">>) => Project;
      updateProject: (projectId: string, patch: Partial<Project>) => void;
      addDistributions: (items: Omit<Distribution, "distributionId" | "createdAt" | "status">[]) => Distribution[];
      markDistributionsSent: (ids: string[]) => void;
    };

    const KEY = "tokenflow_state_v1";

    const AppContext = createContext<AppCtx | null>(null);

    export const AppProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
      const [founder] = useState<Founder>(() => {
        return load<Founder>("tokenflow_founder", {
          founderId: "founder_0001",
          name: "Founder",
          email: "founder@example.com",
          walletAddress: "0x0000000000000000000000000000000000000000",
        });
      });

      const [projects, setProjects] = useState<Project[]>(() => load(KEY + "_projects", [] as Project[]));
      const [distributions, setDistributions] = useState<Distribution[]>(() => load(KEY + "_distributions", [] as Distribution[]));
      const [vestingSchedules, setVesting] = useState<VestingSchedule[]>(() => load(KEY + "_vesting", [] as VestingSchedule[]));

      useEffect(() => { save(KEY + "_projects", projects); }, [projects]);
      useEffect(() => { save(KEY + "_distributions", distributions); }, [distributions]);
      useEffect(() => { save(KEY + "_vesting", vestingSchedules); }, [vestingSchedules]);

      const createProject: AppCtx["createProject"] = (p) => {
        const proj: Project = {
          projectId: id("proj"),
          createdAt: new Date().toISOString(),
          status: p.status ?? "deploying",
          ...p,
        } as Project;
        setProjects(cur => [proj, ...cur]);
        return proj;
      };

      const updateProject: AppCtx["updateProject"] = (projectId, patch) => {
        setProjects(cur => cur.map(p => p.projectId === projectId ? { ...p, ...patch } : p));
      };

      const addDistributions: AppCtx["addDistributions"] = (items) => {
        const rows: Distribution[] = items.map(i => ({
          ...i,
          distributionId: id("dist"),
          createdAt: new Date().toISOString(),
          status: "planned",
        }));
        setDistributions(cur => [...rows, ...cur]);
        return rows;
      };

      const markDistributionsSent: AppCtx["markDistributionsSent"] = (ids) => {
        setDistributions(cur => cur.map(d => ids.includes(d.distributionId) ? { ...d, status: "sent" } : d));
      };

      const value = useMemo<AppCtx>(() => ({
        founder, projects, distributions, vestingSchedules,
        createProject, updateProject, addDistributions, markDistributionsSent
      }), [founder, projects, distributions, vestingSchedules]);

      return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
    };

    export function useApp() {
      const ctx = useContext(AppContext);
      if (!ctx) throw new Error("useApp must be used within AppProvider");
      return ctx;
    }