(function (global) {
  "use strict";

  const FAVORITES_KEY = "psikiyatrik_ilac_favoriler_v1";

  function normalizeText(value) {
    return (value || "")
      .toString()
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  async function loadDatabase() {
    try {
      const response = await fetch("data/ilaclar.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      const data = await response.json();
      return { data, source: "json" };
    } catch (err) {
      if (global.__PSIKI_ILAC_FALLBACK__) {
        return { data: global.__PSIKI_ILAC_FALLBACK__, source: "fallback" };
      }
      throw err;
    }
  }

  function getFavorites() {
    try {
      const raw = global.localStorage.getItem(FAVORITES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveFavorites(list) {
    try {
      global.localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
    } catch (_) {
      // Depolama erişimi kısıtlıysa sessizce devam et
    }
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function toggleFavorite(id) {
    const current = getFavorites();
    const index = current.indexOf(id);
    if (index >= 0) {
      current.splice(index, 1);
    } else {
      current.push(id);
    }
    saveFavorites(current);
    return current.includes(id);
  }

  function formatDateTR(isoDate) {
    if (!isoDate) return "Belirtilmemiş";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return parts[2] + "." + parts[1] + "." + parts[0];
  }

  function escapeHtml(str) {
    return (str ?? "")
      .toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  global.PsikiDB = {
    loadDatabase,
    normalizeText,
    getFavorites,
    isFavorite,
    toggleFavorite,
    formatDateTR,
    escapeHtml
  };
})(window);
