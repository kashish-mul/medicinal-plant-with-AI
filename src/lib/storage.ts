import type {
  AssistantMessage,
  IdentificationHistoryItem,
  SavedPlantRecord,
} from '../types/plant.ts';

const HISTORY_KEY = 'medicinal_plant_ai_history_v1';
const SAVED_KEY = 'medicinal_plant_ai_saved_v1';
const CHAT_KEY = 'medicinal_plant_ai_chat_v1';

export function loadHistory(): IdentificationHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: IdentificationHistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 25)));
  } catch (err) {
    console.warn('Unable to persist identification history:', err);
  }
}

export function loadSavedPlants(): SavedPlantRecord[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedPlants(records: SavedPlantRecord[]): void {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(records));
  } catch (err) {
    console.warn('Unable to persist saved plants:', err);
  }
}

export function loadChatHistory(): AssistantMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveChatHistory(messages: AssistantMessage[]): void {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-40)));
  } catch (err) {
    console.warn('Unable to persist assistant messages:', err);
  }
}

export async function createCompactThumbnail(
  dataUrl: string,
  maxWidth = 360,
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
