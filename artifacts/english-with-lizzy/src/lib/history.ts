export interface HistoryResource {
  id: string;
  title: string;
  resourceType: string;
  curriculum: string;
  grade: string;
  topic: string;
  language: string;
  createdAt: string;
  content?: unknown;
  isFavourite?: boolean;
}

export const HISTORY_STORAGE_KEY = "lizzy_history_resources";

export function readHistoryResources(): HistoryResource[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    return JSON.parse(raw) as HistoryResource[];
  } catch (error) {
    console.error("Failed to read history resources", error);
    return [];
  }
}

export function writeHistoryResources(resources: HistoryResource[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(resources));
}

export function addHistoryResource(resource: Omit<HistoryResource, "id" | "createdAt" | "isFavourite">): HistoryResource {
  const nextResource: HistoryResource = {
    ...resource,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    isFavourite: false,
  };

  const resources = readHistoryResources();
  writeHistoryResources([nextResource, ...resources]);
  return nextResource;
}

export function updateHistoryResource(id: string, updates: Partial<HistoryResource>) {
  const resources = readHistoryResources();
  const nextResources = resources.map((resource) => (resource.id === id ? { ...resource, ...updates } : resource));
  writeHistoryResources(nextResources);
  return nextResources;
}

export function deleteHistoryResource(id: string) {
  const resources = readHistoryResources();
  const nextResources = resources.filter((resource) => resource.id !== id);
  writeHistoryResources(nextResources);
  return nextResources;
}
