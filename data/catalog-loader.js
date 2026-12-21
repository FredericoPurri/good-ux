/* ============================================================
   ATELIER · Catalog Loader & Query Helpers (100% file://, síncrono)
   Fornece utilitários puros sobre window.ATELIER_CATALOG sem fetch().
   ============================================================ */
(function () {
  "use strict";

  function fold(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function getCatalog() {
    return window.ATELIER_CATALOG || { segments: [], items: [] };
  }

  function resolveAtelierUrl(root, relativeHref) {
    var href = String(relativeHref || "");
    if (!href) return "#";
    if (/^(https?:|mailto:|#)/.test(href)) return href;
    var base = String(root || ".").replace(/\/+$/, "");
    var clean = href.replace(/^\.\//, "").replace(/^\/+/, "");
    return base + "/" + clean;
  }

  function getSegmentMeta(segmentId) {
    var segs = getCatalog().segments || [];
    for (var i = 0; i < segs.length; i++) {
      if (segs[i].id === segmentId) return segs[i];
    }
    return null;
  }

  function getAtelierItem(id, segmentId) {
    var items = getCatalog().items || [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (item.id === id && (!segmentId || item.segment === segmentId)) {
        return item;
      }
    }
    return null;
  }

  function getSegmentCounts() {
    var cat = getCatalog();
    var counts = {
      all: 0,
      bySegment: {},
      byCategory: {}
    };
    (cat.segments || []).forEach(function (seg) {
      counts.bySegment[seg.id] = 0;
      counts.byCategory[seg.id] = {};
      (seg.categories || []).forEach(function (c) {
        counts.byCategory[seg.id][c.id] = 0;
      });
    });
    (cat.items || []).forEach(function (item) {
      counts.all += 1;
      if (counts.bySegment[item.segment] == null) counts.bySegment[item.segment] = 0;
      counts.bySegment[item.segment] += 1;
      if (!counts.byCategory[item.segment]) counts.byCategory[item.segment] = {};
      if (counts.byCategory[item.segment][item.category] == null) {
        counts.byCategory[item.segment][item.category] = 0;
      }
      counts.byCategory[item.segment][item.category] += 1;
    });
    return counts;
  }

  function searchAtelierCatalog(query, segmentFilter) {
    var items = getCatalog().items || [];
    var seg = segmentFilter && segmentFilter !== "all" ? String(segmentFilter) : "";
    var q = fold(String(query || "").trim());
    var terms = q ? q.split(/\s+/).filter(Boolean) : [];

    var scored = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (seg && item.segment !== seg) continue;
      if (!terms.length) {
        scored.push({ item: item, score: 1 });
        continue;
      }
      var nameF = fold(item.name);
      var idF = fold(item.id);
      var numF = fold(item.number || "");
      var catF = fold((item.category || "") + " " + (item.categoryLabel || ""));
      var segF = fold(item.segment || "");
      var sumF = fold(item.summary || "");
      var tagsF = fold(Array.isArray(item.tags) ? item.tags.join(" ") : "");
      var haystack = [nameF, idF, numF, catF, segF, sumF, tagsF].join(" ");

      var ok = true;
      var score = 0;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (haystack.indexOf(term) === -1) {
          ok = false;
          break;
        }
        if (numF === term || idF === term) score += 20;
        else if (nameF.indexOf(term) === 0) score += 14;
        else if (nameF.indexOf(term) !== -1) score += 10;
        else if (tagsF.indexOf(term) !== -1) score += 7;
        else if (catF.indexOf(term) !== -1 || segF.indexOf(term) !== -1) score += 5;
        else score += 2;
      }
      if (ok) scored.push({ item: item, score: score });
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      var na = String(a.item.number || "999");
      var nb = String(b.item.number || "999");
      if (na !== nb) return na.localeCompare(nb);
      return String(a.item.name || "").localeCompare(String(b.item.name || ""));
    });

    return scored.map(function (entry) { return entry.item; });
  }

  window.ATELIER_LOADER = {
    fold: fold,
    resolveAtelierUrl: resolveAtelierUrl,
    getSegmentMeta: getSegmentMeta,
    getAtelierItem: getAtelierItem,
    getSegmentCounts: getSegmentCounts,
    searchAtelierCatalog: searchAtelierCatalog
  };

  window.resolveAtelierUrl = resolveAtelierUrl;
  window.getAtelierItem = getAtelierItem;
  window.getSegmentCounts = getSegmentCounts;
  window.searchAtelierCatalog = searchAtelierCatalog;
})();
