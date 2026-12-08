/**
 * RubelTech Studio — Mobile Games Showcase Renderer
 * Reads from window.RUBELTECH_GAMES (data/games.js)
 */
(function () {
  "use strict";

  function renderGamesCatalog() {
    var grid = document.getElementById("games-grid");
    if (!grid) return;

    var games = Array.isArray(window.RUBELTECH_GAMES)
      ? window.RUBELTECH_GAMES
      : [];
    var categories = Array.isArray(window.RUBELTECH_GAME_CATEGORIES)
      ? window.RUBELTECH_GAME_CATEGORIES
      : [];
    var filterBar = document.getElementById("games-filters");
    var searchInput = document.getElementById("games-search");

    var state = {
      category: "All",
      query: ""
    };

    if (filterBar) {
      var allCats = ["All"].concat(categories);
      filterBar.innerHTML = allCats
        .map(function (cat) {
          var activeClass = cat === "All" ? " is-active" : "";
          return (
            '<button type="button" class="filter-pill filter-pill--dark' +
            activeClass +
            '" data-category="' +
            window.RubelTechUI.escapeHtml(cat) +
            '">' +
            window.RubelTechUI.escapeHtml(cat) +
            "</button>"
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
      var filtered = games.filter(function (game) {
        var matchesCategory =
          state.category === "All" || game.category === state.category;
        var matchesQuery =
          !state.query ||
          game.name.toLowerCase().includes(state.query) ||
          game.description.toLowerCase().includes(state.query) ||
          game.category.toLowerCase().includes(state.query);
        return matchesCategory && matchesQuery;
      });

      if (!filtered.length) {
        grid.innerHTML =
          '<div class="empty-state" style="border-color:rgba(255,255,255,0.22);">' +
          '<p class="card-title" style="color:#FFFFFF;">No mobile games in this category yet</p>' +
          '<p class="section-subtitle--light">Check back soon as new RubelTech Studio games enter release.</p>' +
          "</div>";
        return;
      }

      var esc = window.RubelTechUI.escapeHtml;

      grid.innerHTML = filtered
        .map(function (game) {
          var hasPlayUrl = window.RubelTechUI.isValidPlayStoreUrl(
            game.playStoreUrl
          );
          var screenshots = Array.isArray(game.screenshots)
            ? game.screenshots.slice(0, 2)
            : [];

          var thumbsHtml = screenshots.length
            ? '<div class="game-screenshots-strip">' +
                screenshots
                  .map(function (src, i) {
                    return (
                      '<img class="game-thumb" loading="lazy" src="' +
                      esc(src) +
                      '" alt="' +
                      esc(game.name) +
                      ' gameplay screenshot ' +
                      (i + 1) +
                      '" onerror="this.onerror=null;this.src=\'assets/screenshots/game-screen-1.svg\';">'
                    );
                  })
                  .join("") +
              "</div>"
            : "";

          var actionButton = hasPlayUrl
            ? '<a href="' +
              esc(game.playStoreUrl) +
              '" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-sm">' +
              '<i data-lucide="external-link"></i> View on Google Play</a>'
            : '<span class="status-badge" style="background:rgba(255,255,255,0.14);color:#E9E3FF;">' +
              esc(game.status || "Coming Soon") +
              "</span>";

          return (
            '<article class="game-card">' +
              '<div class="game-cover-wrap">' +
                '<img class="game-cover" loading="lazy" src="' +
                esc(game.coverImage || "assets/images/game-cover-1.svg") +
                '" alt="' +
                esc(game.name) +
                ' cover artwork" onerror="this.onerror=null;this.src=\'assets/images/game-cover-1.svg\';">' +
              "</div>" +
              '<div class="game-body">' +
                '<div class="game-header">' +
                  '<img class="game-icon" loading="lazy" src="' +
                  esc(game.icon || "assets/icons/game-placeholder-1.svg") +
                  '" alt="' +
                  esc(game.name) +
                  ' icon" onerror="this.onerror=null;this.src=\'assets/icons/game-placeholder-1.svg\';">' +
                  "<div>" +
                    '<span class="game-category">' +
                    esc(game.category) +
                    "</span>" +
                    '<h3 class="game-name">' +
                    esc(game.name) +
                    "</h3>" +
                  "</div>" +
                "</div>" +
                '<p class="game-desc">' +
                esc(game.description) +
                "</p>" +
                thumbsHtml +
                '<div class="game-footer">' +
                  actionButton +
                  '<button type="button" class="btn btn-glass btn-sm js-game-details" data-id="' +
                  esc(game.id) +
                  '">' +
                  '<i data-lucide="maximize-2"></i> Screenshots</button>' +
                "</div>" +
              "</div>" +
            "</article>"
          );
        })
        .join("");

      grid.querySelectorAll(".js-game-details").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-id");
          var found = games.find(function (item) {
            return item.id === id;
          });
          if (found) window.RubelTechUI.openDetailModal(found, "game");
        });
      });

      window.RubelTechUI.refreshIcons();
    }

    draw();
  }

  document.addEventListener("DOMContentLoaded", renderGamesCatalog);
})();
