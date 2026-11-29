(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const t = JSON.parse($("#ui-copy").textContent);
  const storage = {
    get(key, fallback) {
      try {
        return JSON.parse(localStorage.getItem(`aarogya:${key}`)) ?? fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(`aarogya:${key}`, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
  };
  let saved = storage.get("saved", []);
  saved = Array.isArray(saved)
    ? [...new Set(saved.filter((item) => typeof item === "string"))]
    : [];
  let toastTimer;
  function toast(message) {
    $("#toast").textContent = message;
    $("#toast").classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(
      () => $("#toast").classList.remove("visible"),
      3500,
    );
  }
  function languageLinks() {
    $$("[data-language-link]").forEach((link) => {
      const url = new URL(link.href);
      url.search = location.search;
      url.hash = location.hash;
      link.href = url.href;
    });
  }
  function syncSaved() {
    $$("[data-save]").forEach((button) => {
      const active = saved.includes(button.dataset.save);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute(
        "aria-label",
        `${active ? t.unsave : t.save}: ${button.dataset.saveContext}`,
      );
      const label = button.querySelector("[data-save-label]");
      if (label) label.textContent = active ? t.savedShort : t.saveShort;
    });
    $$("[data-saved-count]").forEach((badge) => {
      badge.textContent = String(saved.length);
      badge.hidden = !saved.length;
    });
  }
  $$("[data-save]").forEach((button) =>
    button.addEventListener("click", () => {
      const slug = button.dataset.save;
      const removing = saved.includes(slug);
      saved = removing
        ? saved.filter((item) => item !== slug)
        : [...saved, slug];
      const persisted = storage.set("saved", saved);
      syncSaved();
      filterIssues();
      if (button.closest("[data-issue]")?.hidden) {
        (
          $("[data-issue]:not([hidden]) [data-save]") || $("#reset-filters")
        )?.focus({ preventScroll: true });
      }
      toast(
        persisted ? (removing ? t.removedToast : t.savedToast) : t.sessionToast,
      );
    }),
  );
  window.addEventListener("storage", (event) => {
    if (event.key !== "aarogya:saved") return;
    const value = storage.get("saved", []);
    saved = Array.isArray(value)
      ? value.filter((item) => typeof item === "string")
      : [];
    syncSaved();
    filterIssues();
  });
  syncSaved();
  languageLinks();

  let activeFilter =
    new URLSearchParams(location.search).get("view") === "saved"
      ? "saved"
      : "all";
  function updateFilterUrl() {
    const url = new URL(location.href);
    const query = $("#issue-search")?.value.trim() || "";
    query ? url.searchParams.set("q", query) : url.searchParams.delete("q");
    activeFilter === "saved"
      ? url.searchParams.set("view", "saved")
      : url.searchParams.delete("view");
    $("#issue-sort")?.value === "oldest"
      ? url.searchParams.set("sort", "oldest")
      : url.searchParams.delete("sort");
    history.replaceState(null, "", url);
    languageLinks();
  }
  function filterIssues() {
    if (!$("#issue-search")) return;
    const query = $("#issue-search").value.trim().toLocaleLowerCase();
    let count = 0;
    $$("[data-issue]").forEach((card) => {
      card.hidden = !(
        card.dataset.search.includes(query) &&
        (activeFilter !== "saved" || saved.includes(card.dataset.issue))
      );
      if (!card.hidden) count++;
    });
    $("#empty-state").hidden = count !== 0;
    const savedEmpty = activeFilter === "saved" && !query;
    $("#empty-title").textContent = savedEmpty ? t.noSaved : t.noResults;
    $("#empty-help").textContent = savedEmpty ? t.noSavedHelp : t.noResultsHelp;
    $("#results-status").textContent = `${count} ${t.results}`;
    $$("[data-filter]").forEach((button) => {
      const active = button.dataset.filter === activeFilter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $$("[data-nav]").forEach((link) =>
      link.classList.toggle("active", link.dataset.nav === activeFilter),
    );
  }
  function sortIssues() {
    const direction = $("#issue-sort").value === "oldest" ? 1 : -1;
    $$("[data-issue]")
      .sort((a, b) => direction * a.dataset.date.localeCompare(b.dataset.date))
      .forEach((card) => $(".issue-grid").append(card));
  }
  if ($("#issue-search")) {
    const query = new URLSearchParams(location.search);
    $("#issue-search").value = query.get("q") || "";
    $("#issue-sort").value =
      query.get("sort") === "oldest" ? "oldest" : "newest";
    sortIssues();
    filterIssues();
    $("#issue-search").addEventListener("input", () => {
      filterIssues();
      updateFilterUrl();
    });
    $("#issue-sort").addEventListener("change", () => {
      sortIssues();
      updateFilterUrl();
    });
    $$("[data-filter]").forEach((button) =>
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        filterIssues();
        updateFilterUrl();
      }),
    );
    $$("[data-nav]").forEach((link) =>
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        activeFilter = link.dataset.nav;
        $("#issue-search").value = "";
        filterIssues();
        updateFilterUrl();
        $("#library").scrollIntoView({ block: "start", behavior: "instant" });
        const url = new URL(location.href);
        url.hash = "library";
        history.replaceState(null, "", url);
        languageLinks();
      }),
    );
    $("#reset-filters").addEventListener("click", () => {
      activeFilter = "all";
      $("#issue-search").value = "";
      filterIssues();
      updateFilterUrl();
      $("#issue-search").focus({ preventScroll: true });
    });
    $$("[data-continue]").forEach((link) => {
      const page = Number(storage.get(`page:${link.dataset.continue}`, 1));
      if (!Number.isInteger(page) || page <= 1) return;
      const url = new URL(link.href);
      url.searchParams.set("page", String(page));
      link.href = url.href;
      link.hidden = false;
      link.textContent = `${t.resumeAt} ${page}`;
      const primary = $(`[data-resume-link="${link.dataset.continue}"]`);
      primary.href = url.href;
      primary.querySelector("[data-resume-label]").textContent = t.resume;
    });
  }

  const reader = $("[data-reader]");
  if (!reader) return;
  const slug = reader.dataset.reader;
  const total = Number(reader.dataset.pages);
  const shell = $(".reader-shell");
  const viewport = $("#page-viewport");
  const image = $("#magazine-page");
  let current = 1;
  let zoom = Number(storage.get("zoom", 100));
  const zoomLevels = [100, 150, 200, 300, 400];
  if (!zoomLevels.includes(zoom)) zoom = 100;
  const clamp = (value) =>
    Math.max(
      1,
      Math.min(total, Number.isFinite(value) ? Math.round(value) : 1),
    );
  function beginImageLoad() {
    viewport.classList.add("loading");
    viewport.setAttribute("aria-busy", "true");
    $("#page-loading").hidden = false;
    $("#page-error").hidden = true;
  }
  image.addEventListener("load", () => {
    viewport.classList.remove("loading");
    viewport.setAttribute("aria-busy", "false");
    $("#page-loading").hidden = true;
  });
  image.addEventListener("error", () => {
    viewport.classList.remove("loading");
    viewport.setAttribute("aria-busy", "false");
    $("#page-loading").hidden = true;
    $("#page-error").hidden = false;
  });
  function showPage(value, { scroll = false, writeHistory = true } = {}) {
    current = clamp(Number(value));
    const src = `/issues/${slug}/pages/${current}.webp`;
    if (image.getAttribute("src") !== src) {
      beginImageLoad();
      image.src = src;
    }
    image.alt = `${t.publication} — ${t.page} ${current}`;
    $("#page-select").value = String(current);
    $("#page-status").textContent = `${current} / ${total}`;
    $("#previous-page").disabled = current === 1;
    $("#next-page").disabled = current === total;
    storage.set(`page:${slug}`, current);
    if (writeHistory) {
      const url = new URL(location.href);
      url.searchParams.set("page", String(current));
      history.replaceState(null, "", url);
    }
    languageLinks();
    viewport.scrollLeft = 0;
    $("#resume-note").hidden = true;
    if (scroll) shell.scrollIntoView({ block: "start", behavior: "instant" });
  }
  const query = new URLSearchParams(location.search);
  const stored = clamp(Number(storage.get(`page:${slug}`, 1)));
  showPage(query.has("page") ? Number(query.get("page")) : stored, {
    writeHistory: query.has("page"),
  });
  if (!query.has("page") && stored > 1) {
    $("#resume-note").hidden = false;
    $("#resume-note").textContent = `${t.resumed} ${stored}`;
  }
  $("#previous-page").addEventListener("click", () =>
    showPage(current - 1, { scroll: true }),
  );
  $("#next-page").addEventListener("click", () =>
    showPage(current + 1, { scroll: true }),
  );
  $("#page-select").addEventListener("change", (event) =>
    showPage(event.target.value, { scroll: true }),
  );
  $("#retry-page").addEventListener("click", () => {
    beginImageLoad();
    const src = image.src;
    image.removeAttribute("src");
    image.src = src;
  });
  function syncZoom() {
    zoomLevels.forEach((value) =>
      viewport.classList.toggle(`zoom-${value}`, zoom === value),
    );
    $("#zoom-level").textContent = `${zoom}%`;
    $("#zoom-in").disabled = zoom === zoomLevels.at(-1);
    $("#zoom-out").disabled = zoom === 100;
    storage.set("zoom", zoom);
  }
  syncZoom();
  $("#zoom-in").addEventListener("click", () => {
    zoom = zoomLevels[Math.min(zoomLevels.length - 1, zoomLevels.indexOf(zoom) + 1)];
    syncZoom();
  });
  $("#zoom-out").addEventListener("click", () => {
    zoom = zoomLevels[Math.max(0, zoomLevels.indexOf(zoom) - 1)];
    syncZoom();
  });
  $("#zoom-reset").addEventListener("click", () => {
    zoom = 100;
    syncZoom();
    viewport.scrollLeft = 0;
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      $("#contents-dialog").open ||
      ["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(
        event.target.tagName,
      ) ||
      zoom > 100
    )
      return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showPage(current + 1, { scroll: true });
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPage(current - 1, { scroll: true });
    }
  });
  let dark = storage.get("reader-dark", false) === true;
  function syncTheme() {
    shell.classList.toggle("dark", dark);
    $("#reader-theme").setAttribute("aria-pressed", String(dark));
    $("#reader-theme").setAttribute("aria-label", dark ? t.light : t.dark);
  }
  syncTheme();
  $("#reader-theme").addEventListener("click", () => {
    dark = !dark;
    storage.set("reader-dark", dark);
    syncTheme();
  });
  if (!document.fullscreenEnabled) $("#fullscreen").hidden = true;
  $("#fullscreen").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await shell.requestFullscreen();
    } catch {
      toast(t.noFullscreen);
    }
  });
  document.addEventListener("fullscreenchange", () =>
    $("#fullscreen").setAttribute(
      "aria-label",
      document.fullscreenElement ? t.exitFullscreen : t.fullscreen,
    ),
  );
  $("#open-contents")?.addEventListener("click", () =>
    $("#contents-dialog").showModal(),
  );
  $("#contents-dialog").addEventListener("click", (event) => {
    if (event.target === $("#contents-dialog")) $("#contents-dialog").close();
  });
  $$("#contents-dialog [data-jump]").forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      $("#contents-dialog").close();
      showPage(Number(link.dataset.jump), { scroll: true });
    }),
  );
  $("#share-issue").addEventListener("click", async () => {
    const url = new URL(location.href);
    url.hash = "";
    url.searchParams.set("page", String(current));
    try {
      if (navigator.share)
        await navigator.share({ title: document.title, url: url.href });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url.href);
        toast(t.copied);
      } else toast(t.copyFallback);
    } catch (error) {
      if (error.name !== "AbortError") toast(t.copyFallback);
    }
  });
})();
