import type { StartupBrandKey } from '../data/slideIcons';
import { resolveVideoUrl } from '../data/videoChoreography';

export interface StoredStartupVideoRecord {
  brand: StartupBrandKey;
  fileName: string;
  mimeType: string;
  size: number;
  blob: Blob;
  updatedAt: number;
}

export interface StartupVideoAsset {
  brand: StartupBrandKey;
  objectUrl: string;
  fileName: string;
  size: number;
}

export type StartupVideoAssetMap = Partial<Record<StartupBrandKey, StartupVideoAsset>>;

export type StartupVideoChange =
  | { action: 'set'; file: File }
  | { action: 'delete' };

export type StartupVideoChangeMap = Partial<Record<StartupBrandKey, StartupVideoChange>>;

const DB_NAME = 'pie_startup_videos_db';
const DB_VERSION = 1;
const STORE_NAME = 'videos';

function openVideoDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB غير مدعوم في هذا المتصفح.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'brand' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('تعذر فتح قاعدة بيانات الفيديوهات المحلية.'));
  });
}

export async function loadAllStartupVideos(): Promise<
  Partial<Record<StartupBrandKey, StoredStartupVideoRecord>>
> {
  if (typeof indexedDB === 'undefined') return {};

  let db: IDBDatabase | null = null;
  try {
    db = await openVideoDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db!.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const result: Partial<Record<StartupBrandKey, StoredStartupVideoRecord>> = {};
        const items = Array.isArray(req.result) ? req.result : [];
        for (const item of items) {
          if (item && typeof item.brand === 'string' && item.blob instanceof Blob) {
            result[item.brand as StartupBrandKey] = item as StoredStartupVideoRecord;
          }
        }
        resolve(result);
      };
      req.onerror = () => reject(req.error ?? new Error('تعذر تحميل الفيديوهات المحفوظة.'));
    });
  } catch {
    return {};
  } finally {
    db?.close();
  }
}

export async function saveStartupVideo(
  brand: StartupBrandKey,
  file: File
): Promise<StoredStartupVideoRecord> {
  const db = await openVideoDatabase();
  const record: StoredStartupVideoRecord = {
    brand,
    fileName: file.name || `${brand.toLowerCase()}.mp4`,
    mimeType: file.type || 'video/mp4',
    size: file.size,
    blob: file,
    updatedAt: Date.now(),
  };

  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () =>
        reject(tx.error ?? new Error('تعذر حفظ ملف الفيديو في التخزين المحلي.'));
      tx.onabort = () =>
        reject(tx.error ?? new Error('تم إلغاء عملية حفظ الفيديو.'));
    });
    return record;
  } finally {
    db.close();
  }
}

export async function deleteStartupVideo(brand: StartupBrandKey): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  const db = await openVideoDatabase();

  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(brand);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('تعذر حذف الفيديو المحفوظ.'));
    });
  } finally {
    db.close();
  }
}

/**
 * Resolves the active playback URL for a Moroccan startup:
 * - Uses the persisted IndexedDB Blob ObjectURL when imported.
 * - Automatically falls back to `${import.meta.env.BASE_URL}assets/videos/<filename>` otherwise.
 */
export function resolveStartupPlaybackUrl(
  brand: StartupBrandKey,
  defaultFilename: string,
  importedAssets?: StartupVideoAssetMap
): string {
  const imported = importedAssets?.[brand];
  if (imported && imported.objectUrl) {
    return imported.objectUrl;
  }
  return resolveVideoUrl(defaultFilename);
}

export function formatVideoFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(mb >= 100 ? 0 : 1)} MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)} GB`;
}
