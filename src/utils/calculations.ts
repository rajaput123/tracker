export function calculateMetrics(
  target: number,
  completed: number,
  sprintStart: Date,
  sprintEnd: Date
) {
  const today = new Date();

  // Set sprintEnd to the end of that day to match the header timer
  const endOfDay = new Date(sprintEnd);
  endOfDay.setHours(23, 59, 59, 999);

  const daysPassed =
    (today.getTime() - sprintStart.getTime()) /
    (1000 * 60 * 60 * 24);

  const daysLeft =
    (endOfDay.getTime() - today.getTime()) /
    (1000 * 60 * 60 * 24);

  const remaining = target - completed;

  const currentRR = completed / Math.max(daysPassed, 1);
  const requiredRR = remaining / Math.max(daysLeft, 1);

  let status = "";
  let statusClass = "";

  if (currentRR >= requiredRR) {
    status = "🔥 Team On Track – Maintain Momentum";
    statusClass = "on-track";
  } else if (requiredRR - currentRR < 1) {
    status = "⚠ Slightly Behind – Push Required";
    statusClass = "warning";
  } else {
    status = "🚨 Team Lagging – Immediate Acceleration Needed";
    statusClass = "danger";
  }

  return {
    daysLeft: Math.ceil(daysLeft),
    remaining,
    currentRR: currentRR.toFixed(1),
    requiredRR: requiredRR.toFixed(1),
    status,
    statusClass,
  };
}

export function getLeaderboard(modules: any[]) {
  const stats: Record<string, number> = {};

  const normalizeName = (name: string) => {
    return name.trim().split(/\s+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  modules.forEach(m => {
    const moduleAssignee = m.assignee ? normalizeName(m.assignee) : "";
    const isModuleComp = m.completion === "100" || m.completion === "100%";

    if (moduleAssignee && isModuleComp) {
      stats[moduleAssignee] = (stats[moduleAssignee] || 0) + 1;
    }

    if (m.subModules) {
      m.subModules.forEach((sub: any) => {
        const subAssignee = sub.assignee ? normalizeName(sub.assignee) : moduleAssignee;
        const isSubComp = sub.completion === "100" || sub.completion === "100%";

        if (subAssignee && isSubComp) {
          stats[subAssignee] = (stats[subAssignee] || 0) + 1;
        }
      });
    }
  });

  return Object.entries(stats)
    .map(([name, count]) => ({
      name,
      modules: count,
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }))
    .sort((a, b) => {
      if (b.modules !== a.modules) return b.modules - a.modules;
      return a.name.localeCompare(b.name);
    })
    .slice(0, 10) // Allow more in data, UI will slice as needed
    .map((player, idx) => ({ ...player, rank: idx + 1 }));
}

export function getProjectStats(modules: any[]) {
  let totalSubs = 0;
  let completedSubs = 0;
  let apiCount = 0;

  modules.forEach(m => {
    if (m.subModules) {
      totalSubs += m.subModules.length;
      m.subModules.forEach((sub: any) => {
        if (sub.completion === "100" || sub.completion === "100%") {
          completedSubs++;
        }
      });
    }

    // Extract API numbers from backendInfo strings
    const beInfo = m.backendInfo || "";
    const matches = beInfo.match(/\d+/g);
    if (matches) {
      matches.forEach((num: string) => apiCount += parseInt(num));
    }
  });

  const coverage = totalSubs > 0 ? Math.round((completedSubs / totalSubs) * 100) : 0;

  return {
    bugs: Math.max(0, totalSubs - completedSubs), // Simplified: remaining items as "bugs" or tasks
    coverage,
    apiCount
  };
}