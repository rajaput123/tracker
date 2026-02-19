import { useState, useEffect } from "react";
import Header from "./components/Header";
import StatusBanner from "./components/StatusBanner";
import DashboardCarousel from "./components/DashboardCarousel";
import ProjectCompletion from "./components/ProjectCompletion";
import { DashboardControls } from "./components/DashboardControls";
import initialModuleData from "./utils/moduleData.json";
import { getLeaderboard } from "./utils/calculations";
import "./App.css";

const STORAGE_KEYS = {
  SPRINT_CONFIG: 'sprint-dashboard-config',
  CONTRIBUTORS: 'sprint-dashboard-contributors'
};

function App() {
  const [isControlsOpen, setIsControlsOpen] = useState(false);
  const [currentCarouselPage, setCurrentCarouselPage] = useState(0);

  // Initialize from internal calculation
  const initialLeaders = getLeaderboard(initialModuleData).slice(0, 5);

  // Load sprint config from localStorage or use defaults
  const loadSprintConfig = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SPRINT_CONFIG);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with defaults to ensure all fields exist
        return {
          target: 50,
          completed: 22,
          apisCompleted: 107,
          apisTotal: 150,
          startDate: "2026-02-01",
          endDate: "2026-02-23",
          leaderboard: initialLeaders,
          ...parsed
        };
      }
    } catch (e) {
      console.error('Error loading sprint config:', e);
    }
    return {
      target: 50,
      completed: 22,
      apisCompleted: 107,
      apisTotal: 150,
      startDate: "2026-02-01",
      endDate: "2026-02-23",
      leaderboard: initialLeaders
    };
  };

  // Load contributors from localStorage or use defaults
  const loadContributors = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CONTRIBUTORS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading contributors:', e);
    }
    return {
      frontend: [],
      backend: []
    };
  };

  const [sprintConfig, setSprintConfig] = useState<any>(loadSprintConfig);

  // Store contributor data (frontend and backend developers)
  const [contributors, setContributors] = useState<{
    frontend: Array<{
      name: string;
      applicationName?: string;
      modules: number[];
      modulesCompleted: number;
      platform?: 'web' | 'mobile';
      onTimeDelivery: number;
      performanceScore: number;
      subModules?: number;
    }>;
    backend: Array<{
      name: string;
      applicationName?: string;
      modules: number[];
      modulesCompleted: number;
      platform?: 'web' | 'mobile';
      apis: number;
      onTimeDelivery: number;
      performanceScore: number;
      subModules?: number;
    }>;
  }>(loadContributors);

  // Save sprint config to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SPRINT_CONFIG, JSON.stringify(sprintConfig));
    } catch (e) {
      console.error('Error saving sprint config:', e);
    }
  }, [sprintConfig]);

  // Save contributors to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CONTRIBUTORS, JSON.stringify(contributors));
    } catch (e) {
      console.error('Error saving contributors:', e);
    }
  }, [contributors]);

  const handleConfigChange = (key: string, value: string | number) => {
    setSprintConfig((prev: any) => ({ ...prev, [key]: value }));
  };

  const updateLeaderboard = (index: number, key: string, value: any) => {
    setSprintConfig((prev: any) => {
      const newLeaderboard = [...prev.leaderboard];
      newLeaderboard[index] = { ...newLeaderboard[index], [key]: value };
      return { ...prev, leaderboard: newLeaderboard };
    });
  };

  const bulkUpdateLeaderboard = (players: any[]) => {
    setSprintConfig((prev: any) => ({
      ...prev,
      leaderboard: players.slice(0, 5)
    }));
  };

  const resetLeaderboard = () => {
    setSprintConfig((prev: any) => ({
      ...prev,
      leaderboard: initialLeaders
    }));
  };

  const handleAddContributor = (contributor: {
    applicationName?: string;
    frontendName?: string;
    frontendPlatform?: 'web' | 'mobile';
    frontendModulesCompleted?: number;
    frontendSubModules?: number;
    backendName?: string;
    backendPlatform?: 'web' | 'mobile';
    backendModulesCompleted?: number;
    backendSubModules?: number;
    backendApis?: number
  }) => {
    // Normalize names
    const normalizeName = (name: string) => {
      return name.trim().split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
    };

    setContributors((prev) => {
      const newFrontend = [...prev.frontend];
      const newBackend = [...prev.backend];

      // Add frontend contributor
      if (contributor.frontendName) {
        const feName = normalizeName(contributor.frontendName);
        const feKey = feName.toLowerCase();
        const existingIdx = newFrontend.findIndex(d => d.name.toLowerCase() === feKey);
        const feModules = contributor.frontendModulesCompleted || 0;
        const feSubModules = contributor.frontendSubModules || 0;

        if (existingIdx >= 0) {
          const existing = newFrontend[existingIdx];
          existing.modulesCompleted += feModules;
          existing.subModules = (existing.subModules || 0) + feSubModules;
          // Update platform if not set
          if (!existing.platform && contributor.frontendPlatform) {
            existing.platform = contributor.frontendPlatform;
          }
          // Update application name if not set
          if (!existing.applicationName && contributor.applicationName) {
            existing.applicationName = contributor.applicationName;
          }
          // Recalculate performance score
          existing.performanceScore = Math.round((existing.modulesCompleted * 30 + (existing.subModules || 0) * 5 + existing.onTimeDelivery * 0.7));
        } else {
          newFrontend.push({
            name: feName,
            applicationName: contributor.applicationName,
            modules: [],
            modulesCompleted: feModules,
            subModules: feSubModules,
            platform: contributor.frontendPlatform,
            onTimeDelivery: 100, // Default, can be updated later
            performanceScore: Math.round((feModules * 30 + feSubModules * 5 + 100 * 0.7))
          });
        }
      }

      // Add backend contributor
      if (contributor.backendName) {
        const beName = normalizeName(contributor.backendName);
        const beKey = beName.toLowerCase();
        const existingIdx = newBackend.findIndex(d => d.name.toLowerCase() === beKey);
        const beModules = contributor.backendModulesCompleted || 0;
        const beSubModules = contributor.backendSubModules || 0;
        const beApis = contributor.backendApis || 0;

        if (existingIdx >= 0) {
          const existing = newBackend[existingIdx];
          existing.modulesCompleted += beModules;
          existing.subModules = (existing.subModules || 0) + beSubModules;
          existing.apis += beApis;
          // Update platform if not set
          if (!existing.platform && contributor.backendPlatform) {
            existing.platform = contributor.backendPlatform;
          }
          // Update application name if not set
          if (!existing.applicationName && contributor.applicationName) {
            existing.applicationName = contributor.applicationName;
          }
          // Recalculate performance score
          existing.performanceScore = Math.round((existing.modulesCompleted * 20 + existing.apis * 2 + (existing.subModules || 0) * 5 + existing.onTimeDelivery * 0.8));
        } else {
          newBackend.push({
            name: beName,
            applicationName: contributor.applicationName,
            modules: [],
            modulesCompleted: beModules,
            subModules: beSubModules,
            platform: contributor.backendPlatform,
            apis: beApis,
            onTimeDelivery: 100, // Default, can be updated later
            performanceScore: Math.round((beModules * 20 + beApis * 2 + beSubModules * 5 + 100 * 0.8))
          });
        }
      }

      // Sort by subModules for frontend, performance score for backend
      newFrontend.sort((a, b) => (b.subModules || 0) - (a.subModules || 0));
      newBackend.sort((a, b) => b.performanceScore - a.performanceScore);

      return {
        frontend: newFrontend,
        backend: newBackend
      };
    });
  };

  // Hide header on Web (index 5) and Mobile (index 6) pages
  const shouldHideHeader = currentCarouselPage === 5 || currentCarouselPage === 6;

  return (
    <div className="h-screen bg-black text-white font-sans overflow-hidden flex flex-col">
      {!shouldHideHeader && <Header config={sprintConfig} />}

      <main className="flex-1 overflow-hidden px-4">
        <div className="h-full flex flex-col gap-4">
          <DashboardCarousel
            config={sprintConfig}
            modules={initialModuleData}
            contributors={contributors}
            onPageChange={setCurrentCarouselPage}
          />
        </div>
      </main>

      <ProjectCompletion config={sprintConfig} className="shrink-0" />

      <StatusBanner config={sprintConfig} />

      <DashboardControls
        config={sprintConfig}
        onConfigChange={handleConfigChange}
        onLeaderboardChange={updateLeaderboard}
        onBulkLeaderboardUpdate={bulkUpdateLeaderboard}
        onResetLeaderboard={resetLeaderboard}
        onAddContributor={handleAddContributor}
        contributors={contributors}
        onUpdateContributors={setContributors}
        isOpen={isControlsOpen}
        setIsOpen={setIsControlsOpen}
      />
    </div>
  );
}

export default App;
