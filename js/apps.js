/**
 * RubelTech Studio — Android Applications Showcase Renderer
 * Reads from window.RUBELTECH_APPS (data/apps.js)
 */
(function () {
  "use strict";

  function renderAppsCatalog() {
    var grid = document.getElementById("apps-grid");
    if (!grid) return;

    var apps = Array.isArray(window.RUBELTECH_APPS) ? window.RUBELTECH_APPS : [];
    var categories = Array.isArray(window.RUBELTECH_APP_CATEGORIES)
      ? window.RUBELTECH_APP_CATEGORIES
      : [];
    var filterBar = document.getElementById("apps-filters");
    var searchInput = document.getElementById("apps-search");
    var limitAttr = grid.getAttribute("data-limit");
    var maxItems = limitAttr ? parseInt(limitAttr, 10) : 0;

    var state = {
      category: "All",
      query: ""
    };

    if (filterBar) {
      var allCats = ["All"].concat(categories);
      filterBar.innerHTML = allCats
        .map(function (cat) {
          var activeClass = cat === "All" ? " is-active" : "";
          var count =
            cat === "All"
              ? apps.length
              : apps.filter(function (a) {
                  return a.category === cat;
                }).length;
          return (
            '<button type="button" class="filter-pill' +
            activeClass +
            '" data-category="' +
            window.RubelTechUI.escapeHtml(cat) +
            '">' +
            window.RubelTechUI.escapeHtml(cat) +
            " (" +
            count +
            ")</button>"
          );
        })
        .join("");

      filterBar.addEventListener("click", function (event) {
        var btn = event.target.closest(".filter-pill");
        if (!btn) return;
        state.category = btn.getAttribute("data-category") || "All";
        filterBar.querySelectorAll(".filter-pill").forEach(function (pill) {
          pill.classList.toggle("is-active", pill === btn);
        });
        draw();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value.trim().toLowerCase();
        draw();
      });
    }

    function draw() {
      var filtered = apps.filter(function (app) {
        var matchesCategory =
          state.category === "All" || app.category === state.category;
        var matchesQuery =
          !state.query ||
          app.name.toLowerCase().includes(state.query) ||
          app.description.toLowerCase().includes(state.query) ||
          app.category.toLowerCase().includes(state.query);
        return matchesCategory && matchesQuery;
      });

      if (maxItems > 0) {
        filtered = filtered.slice(0, maxItems);
      }

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="empty-state">' +
          '<p class="card-title">No applications in this category yet</p>' +
          '<p class="card-text">Select another category or check back as new RubelTech Studio apps are released.</p>' +
          "</div>";
        return;
      }

      var esc = window.RubelTechUI.escapeHtml;

      grid.innerHTML = filtered
        .map(function (app) {
          var hasPlayUrl = window.RubelTechUI.isValidPlayStoreUrl(app.playStoreUrl);
          var statusClass = hasPlayUrl
            ? "status-badge--published"
            : "status-badge--dev";
          var statusText = hasPlayUrl
            ? app.status || "Available on Google Play"
            : app.status || "In Development";

          var screenshots = Array.isArray(app.screenshots) ? app.screenshots : [];
          var coverImg = screenshots[0] || "assets/screenshots/app-screen-1.svg";
          var thumbs = screenshots.slice(0, 3);

          var thumbStripHtml = thumbs.length
            ? '<div class="card-thumb-strip">' +
                thumbs
                  .map(function (src, idx) {
                    return (
                      '<button type="button" class="card-thumb-btn js-app-details" data-id="' +
                      esc(app.id) +
                      '" aria-label="Preview ' +
                      esc(app.name) +
                      " screenshot " +
                      (idx + 1) +
                      '">' +
                        '<img class="card-thumb-img" loading="lazy" src="' +
                        esc(src) +
                        '" alt="" onerror="this.onerror=null;this.src=\'assets/screenshots/app-screen-1.svg\';">' +
                      "</button>"
                    );
                  })
                  .join("") +
              "</div>"
            : "";

          var footerClass = hasPlayUrl
            ? "app-card-footer"
            : "app-card-footer app-card-footer--single";

          var playButton = hasPlayUrl
            ? '<a href="' +
              esc(app.playStoreUrl) +
              '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">' +
              '<i data-lucide="play"></i> Get on Google Play</a>'
            : "";

          return (
            '<article class="app-card" id="app-' +
            esc(app.id) +
            '">' +
              '<div class="app-card-cover-wrap">' +
                '<img class="app-card-cover-img" loading="lazy" src="' +
                esc(coverImg) +
                '" alt="' +
                esc(app.name) +
                ' preview" onerror="this.onerror=null;this.src=\'assets/screenshots/app-screen-1.svg\';">' +
                '<div class="app-card-cover-fade"></div>' +
                '<span class="app-card-cover-badge">' +
                esc(app.category) +
                "</span>" +
              "</div>" +
              '<div class="app-card-body">' +
                '<div class="app-card-top">' +
                  '<img class="app-icon" loading="lazy" src="' +
                  esc(app.icon || "assets/icons/app-fallback.svg") +
                  '" alt="' +
                  esc(app.name) +
                  ' icon" onerror="this.onerror=null;this.src=\'assets/icons/app-fallback.svg\';">' +
                  '<div class="app-meta">' +
                    '<h3 class="app-name">' +
                    esc(app.name) +
                    "</h3>" +
                    '<span class="status-badge ' +
                    statusClass +
                    '">' +
                    esc(statusText) +
                    "</span>" +
                  "</div>" +
                "</div>" +
                '<p class="app-desc">' +
                esc(app.description) +
                "</p>" +
                thumbStripHtml +
                '<div class="' +
                footerClass +
                '">' +
                  '<button type="button" class="btn btn-outline btn-sm js-app-details" data-id="' +
                  esc(app.id) +
                  '">' +
                  '<i data-lucide="info"></i> Details</button>' +
                  playButton +
                "</div>" +
              "</div>" +
            "</article>"
          );
        })
        .join("");

      grid.querySelectorAll(".js-app-details").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-id");
          var found = apps.find(function (item) {
            return item.id === id;
          });
          if (found) window.RubelTechUI.openDetailModal(found, "app");
        });
      });

      window.RubelTechUI.refreshIcons();
    }

    draw();
  }

  document.addEventListener("DOMContentLoaded", renderAppsCatalog);
})();
