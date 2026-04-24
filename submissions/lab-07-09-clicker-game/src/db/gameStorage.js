const DB_NAME = "duikt-clicker-db";
const STORE_NAME = "game-state";
const STORAGE_KEY = "main";
const FALLBACK_KEY = "duikt-clicker-fallback";

function hasIndexedDb() {
  return typeof indexedDB !== "undefined";
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadGameState() {
  if (!hasIndexedDb()) {
    const fallback = localStorage.getItem(FALLBACK_KEY);
    return fallback ? JSON.parse(fallback) : null;
  }

  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(STORAGE_KEY);

    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => reject(request.error);
  });
}

export async function saveGameState(value) {
  if (!hasIndexedDb()) {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(value));
    return;
  }

  const database = await openDatabase();

  await new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(value, STORAGE_KEY);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
