/* ==========================================================================
   MATETIC AI - Almacenamiento Persistente de Chats y Fotos (IndexedDB)
   Archivo: js/engine/ai-chat-store.js
   Guarda conversaciones completas (hasta 500 mensajes/chat y 100 chats)
   junto con sus imágenes en alta calidad (hasta 2048 px) en IndexedDB,
   migrando automáticamente el historial previo de localStorage y manteniendo
   respaldo compatible en memoria/localStorage para entornos sin IndexedDB.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const DB_NAME = 'matetic_ai_db_v1';
  const DB_VERSION = 1;
  const CHATS_STORE = 'chats';
  const IMAGES_STORE = 'images';
  const LEGACY_LS_KEY = 'matetic_ai_chats_v1';
  const MAX_CHATS = 100;
  const MAX_MESSAGES_PER_CHAT = 500;

  let dbPromise = null;
  let memoryChats = [];
  let memoryImages = Object.create(null);
  let migratedFromLegacy = false;

  function hasIndexedDb() {
    try {
      return typeof indexedDB !== 'undefined' && indexedDB !== null && typeof indexedDB.open === 'function';
    } catch (_) {
      return false;
    }
  }

  function cloneChatMeta(c) {
    if (!c || typeof c !== 'object') return null;
    return {
      id: String(c.id || ''),
      title: String(c.title || 'Conversación matemática'),
      updatedAt: Number(c.updatedAt || Date.now()),
      messages: Array.isArray(c.messages)
        ? c.messages.slice(-MAX_MESSAGES_PER_CHAT).map((m) => ({
            role: m.role,
            blocked: Boolean(m.blocked),
            pending: Boolean(m.pending),
            effort: m.effort || '',
            responseLength: m.responseLength || '',
            content: String(m.content || ''),
            displayText: m.displayText || '',
            imageId: m.imageId || null,
            imageWidth: m.imageWidth || null,
            imageHeight: m.imageHeight || null,
            ocrText: m.ocrText || '',
            steps: Array.isArray(m.steps) ? m.steps.slice() : [],
            toolSug: m.toolSug || '',
            topicLabel: m.topicLabel || '',
            graphExpr: m.graphExpr || null,
            sourceQuery: m.sourceQuery || '',
            cannotSolveDirectly: Boolean(m.cannotSolveDirectly)
          }))
        : []
    };
  }

  function loadLegacyLocalChats() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(LEGACY_LS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      }
    } catch (_) {}
    return [];
  }

  function saveFallbackLocalChats(list) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const slim = list.slice(0, MAX_CHATS).map((c) => cloneChatMeta(c)).filter(Boolean);
        window.localStorage.setItem(LEGACY_LS_KEY, JSON.stringify(slim));
      }
    } catch (_) {}
  }

  function openDb() {
    if (!hasIndexedDb()) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(CHATS_STORE)) {
            db.createObjectStore(CHATS_STORE, { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(IMAGES_STORE)) {
            const imgStore = db.createObjectStore(IMAGES_STORE, { keyPath: 'id' });
            imgStore.createIndex('chatId', 'chatId', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function idbGetAll(storeName) {
    return openDb().then((db) => new Promise((resolve) => {
      if (!db) { resolve(null); return; }
      try {
        const tx = db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const req = store.getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    }));
  }

  function idbGet(storeName, key) {
    return openDb().then((db) => new Promise((resolve) => {
      if (!db || !key) { resolve(null); return; }
      try {
        const tx = db.transaction(storeName, 'readonly');
        const req = tx.objectStore(storeName).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    }));
  }

  function idbPut(storeName, value) {
    return openDb().then((db) => new Promise((resolve) => {
      if (!db) { resolve(false); return; }
      try {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).put(value);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    }));
  }

  function idbDelete(storeName, key) {
    return openDb().then((db) => new Promise((resolve) => {
      if (!db || !key) { resolve(false); return; }
      try {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    }));
  }

  function idbClear(storeName) {
    return openDb().then((db) => new Promise((resolve) => {
      if (!db) { resolve(false); return; }
      try {
        const tx = db.transaction(storeName, 'readwrite');
        tx.objectStore(storeName).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    }));
  }

  async function ensureMigrated() {
    if (migratedFromLegacy) return;
    migratedFromLegacy = true;
    const legacy = loadLegacyLocalChats();
    if (!legacy.length) return;
    const existing = await idbGetAll(CHATS_STORE);
    if (Array.isArray(existing) && existing.length > 0) {
      memoryChats = existing.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      return;
    }
    for (const c of legacy.slice(0, MAX_CHATS)) {
      if (c && c.id) {
        await saveChat(c);
      }
    }
  }

  async function listChats() {
    await ensureMigrated();
    const all = await idbGetAll(CHATS_STORE);
    if (Array.isArray(all)) {
      memoryChats = all
        .filter((c) => c && c.id)
        .sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0))
        .slice(0, MAX_CHATS);
      return memoryChats.slice();
    }
    if (!memoryChats.length) {
      const legacy = loadLegacyLocalChats();
      if (legacy.length) memoryChats = legacy;
    }
    return memoryChats.slice().sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  }

  async function saveChat(chatObj) {
    if (!chatObj || !chatObj.id) return null;
    await ensureMigrated();
    const chatId = String(chatObj.id);
    const msgs = Array.isArray(chatObj.messages) ? chatObj.messages.slice(-MAX_MESSAGES_PER_CHAT) : [];
    const preparedMessages = [];

    for (let i = 0; i < msgs.length; i++) {
      const m = msgs[i];
      if (!m) continue;
      let imageId = m.imageId || null;
      if (m.imageDataUrl && typeof m.imageDataUrl === 'string') {
        if (!imageId) {
          imageId = `img-${chatId}-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`;
        }
        const imgRec = {
          id: imageId,
          chatId,
          dataUrl: m.imageDataUrl,
          width: m.imageWidth || null,
          height: m.imageHeight || null,
          createdAt: Date.now()
        };
        memoryImages[imageId] = imgRec;
        await idbPut(IMAGES_STORE, imgRec);
      }
      preparedMessages.push(Object.assign({}, m, { imageId }));
    }

    const storedChat = cloneChatMeta({
      id: chatId,
      title: chatObj.title || 'Conversación matemática',
      updatedAt: Number(chatObj.updatedAt || Date.now()),
      messages: preparedMessages
    });

    const idx = memoryChats.findIndex((c) => c.id === chatId);
    if (idx >= 0) memoryChats.splice(idx, 1);
    memoryChats.unshift(storedChat);
    if (memoryChats.length > MAX_CHATS) {
      const removed = memoryChats.splice(MAX_CHATS);
      for (const old of removed) {
        if (old && old.id) deleteChat(old.id);
      }
    }

    const ok = await idbPut(CHATS_STORE, storedChat);
    if (!ok) {
      saveFallbackLocalChats(memoryChats);
    }
    return storedChat;
  }

  async function getChatWithImages(chatId) {
    if (!chatId) return null;
    await ensureMigrated();
    let chat = await idbGet(CHATS_STORE, chatId);
    if (!chat) {
      chat = memoryChats.find((c) => c.id === chatId) || loadLegacyLocalChats().find((c) => c.id === chatId) || null;
    }
    if (!chat) return null;

    const hydratedMessages = [];
    for (const m of (Array.isArray(chat.messages) ? chat.messages : [])) {
      const copy = Object.assign({}, m);
      if (copy.imageId && !copy.imageDataUrl) {
        const memImg = memoryImages[copy.imageId];
        if (memImg && memImg.dataUrl) {
          copy.imageDataUrl = memImg.dataUrl;
          copy.imageWidth = memImg.width || copy.imageWidth || null;
          copy.imageHeight = memImg.height || copy.imageHeight || null;
        } else {
          const imgRec = await idbGet(IMAGES_STORE, copy.imageId);
          if (imgRec && imgRec.dataUrl) {
            memoryImages[copy.imageId] = imgRec;
            copy.imageDataUrl = imgRec.dataUrl;
            copy.imageWidth = imgRec.width || copy.imageWidth || null;
            copy.imageHeight = imgRec.height || copy.imageHeight || null;
          }
        }
      }
      hydratedMessages.push(copy);
    }
    return Object.assign({}, chat, { messages: hydratedMessages });
  }

  async function deleteChat(chatId) {
    if (!chatId) return false;
    const target = memoryChats.find((c) => c.id === chatId) || (await idbGet(CHATS_STORE, chatId));
    memoryChats = memoryChats.filter((c) => c.id !== chatId);
    if (target && Array.isArray(target.messages)) {
      for (const m of target.messages) {
        if (m && m.imageId) {
          delete memoryImages[m.imageId];
          await idbDelete(IMAGES_STORE, m.imageId);
        }
      }
    }
    for (const [imgId, rec] of Object.entries(memoryImages)) {
      if (rec && rec.chatId === chatId) {
        delete memoryImages[imgId];
        await idbDelete(IMAGES_STORE, imgId);
      }
    }
    const allImgs = await idbGetAll(IMAGES_STORE);
    if (Array.isArray(allImgs)) {
      for (const rec of allImgs) {
        if (rec && rec.chatId === chatId && rec.id) {
          await idbDelete(IMAGES_STORE, rec.id);
        }
      }
    }
    await idbDelete(CHATS_STORE, chatId);
    saveFallbackLocalChats(memoryChats);
    return true;
  }

  async function clearAllChats() {
    memoryChats = [];
    memoryImages = Object.create(null);
    await idbClear(CHATS_STORE);
    await idbClear(IMAGES_STORE);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(LEGACY_LS_KEY);
      }
    } catch (_) {}
    return true;
  }

  async function getStorageStats() {
    const chats = await listChats();
    let totalBytes = 0;
    let imageCount = 0;
    for (const c of chats) {
      totalBytes += JSON.stringify(c).length * 2;
    }
    const imgs = await idbGetAll(IMAGES_STORE);
    if (Array.isArray(imgs)) {
      imageCount = imgs.length;
      for (const rec of imgs) {
        if (rec && rec.dataUrl) totalBytes += rec.dataUrl.length;
      }
    } else {
      const memVals = Object.values(memoryImages);
      imageCount = memVals.length;
      for (const rec of memVals) {
        if (rec && rec.dataUrl) totalBytes += rec.dataUrl.length;
      }
    }
    return {
      count: chats.length,
      imageCount,
      totalKb: chats.length || imageCount ? Math.max(1, Math.round(totalBytes / 1024)) : 0
    };
  }

  function normalizeImageForAi(dataUrl, opts = {}) {
    const src = String(dataUrl || '');
    const maxDim = Number(opts.maxDim) > 0 ? Number(opts.maxDim) : 2048;
    const quality = Number(opts.quality) > 0 && Number(opts.quality) <= 1 ? Number(opts.quality) : 0.88;
    if (!src || typeof document === 'undefined' || typeof Image === 'undefined') {
      return Promise.resolve({ dataUrl: src, width: null, height: null });
    }
    return new Promise((resolve) => {
      try {
        const img = new Image();
        img.onload = () => {
          try {
            const w = img.naturalWidth || img.width || 0;
            const h = img.naturalHeight || img.height || 0;
            if (!w || !h) {
              resolve({ dataUrl: src, width: null, height: null });
              return;
            }
            const longest = Math.max(w, h);
            if (longest <= maxDim && src.length <= 2_500_000) {
              resolve({ dataUrl: src, width: w, height: h });
              return;
            }
            const scale = longest > maxDim ? (maxDim / longest) : 1;
            const targetW = Math.max(1, Math.round(w * scale));
            const targetH = Math.max(1, Math.round(h * scale));
            const canvas = document.createElement('canvas');
            canvas.width = targetW;
            canvas.height = targetH;
            const c2d = canvas.getContext && canvas.getContext('2d');
            if (!c2d) {
              resolve({ dataUrl: src, width: w, height: h });
              return;
            }
            c2d.imageSmoothingEnabled = true;
            c2d.imageSmoothingQuality = 'high';
            c2d.drawImage(img, 0, 0, targetW, targetH);
            const outUrl = canvas.toDataURL('image/jpeg', quality);
            resolve({ dataUrl: outUrl || src, width: targetW, height: targetH });
          } catch (_) {
            resolve({ dataUrl: src, width: null, height: null });
          }
        };
        img.onerror = () => resolve({ dataUrl: src, width: null, height: null });
        img.src = src;
      } catch (_) {
        resolve({ dataUrl: src, width: null, height: null });
      }
    });
  }

  ns.AIChatStore = {
    DB_NAME,
    MAX_CHATS,
    MAX_MESSAGES_PER_CHAT,
    listChats,
    saveChat,
    getChatWithImages,
    deleteChat,
    clearAllChats,
    getStorageStats,
    normalizeImageForAi
  };
})(window.MatInteractiva);
