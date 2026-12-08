/**
 * RubelTech Studio — Core UI Interactions
 * Handles Dark/Light theme toggle, sticky header state, accessible mobile
 * drawer, FAQ accordion, shared detail modal (with short & full descriptions),
 * and Lucide icon hydration.
 */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "rubeltech-theme";

  function getSystemTheme() {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }
    return "light";
  }

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {
      /* ignore storage errors */
    }
    return null;
  }

  function applyTheme(theme, persist) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (e) {
        /* ignore storage errors */
      }
    }

    document.querySelectorAll(".js-theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.innerHTML = isDark
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';
    });

    if (window.RubelTechUI) {
      window.RubelTechUI.refreshIcons();
    }
  }

  function initThemeToggle() {
    var saved = getSavedTheme();
    applyTheme(saved || getSystemTheme(), false);

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onSystemChange = function (event) {
        if (!getSavedTheme()) {
          applyTheme(event.matches ? "dark" : "light", false);
        }
      };
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onSystemChange);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(onSystemChange);
      }
    }

    document.querySelectorAll(".js-theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var current =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "dark"
            : "light";
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    });
  }

  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    var progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    function onScroll() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(1) + "%";
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollReveal() {
    var targets = document.querySelectorAll(
      ".section-header, .card, .app-card, .game-card, .pillar-card, .contact-card, .faq-item, .philosophy-box, .prose-card"
    );
    if (!targets.length) return;

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    targets.forEach(function (el, idx) {
      el.setAttribute("data-reveal", "");
      el.style.setProperty("--reveal-delay", ((idx % 4) * 70) + "ms");
    });

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initCardSpotlight() {
    document.addEventListener("mousemove", function (event) {
      var card = event.target.closest(".card, .app-card, .contact-card");
      if (!card) return;
      var rect = card.getBoundingClientRect();
      var x = event.clientX - rect.left;
      var y = event.clientY - rect.top;
      card.style.setProperty("--mouse-x", x + "px");
      card.style.setProperty("--mouse-y", y + "px");
    });
  }

  function initHeroTilt() {
    var visual = document.querySelector(".hero-visual");
    var phone = document.querySelector(".phone-mockup");
    if (!visual || !phone) return;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    visual.addEventListener("mousemove", function (event) {
      var rect = visual.getBoundingClientRect();
      var relX = (event.clientX - rect.left) / rect.width - 0.5;
      var relY = (event.clientY - rect.top) / rect.height - 0.5;
      var rotY = relX * 14;
      var rotX = -relY * 12;
      phone.style.animation = "none";
      phone.style.transform =
        "rotateX(" + rotX.toFixed(2) + "deg) rotateY(" + rotY.toFixed(2) + "deg)";
    });

    visual.addEventListener("mouseleave", function () {
      phone.style.transform = "";
      phone.style.animation = "";
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.contains("is-open");
      setOpen(!isOpen);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initFaqAccordion() {
    var items = document.querySelectorAll(".faq-item");
    if (!items.length) return;

    items.forEach(function (item) {
      var btn = item.querySelector(".faq-question");
      if (!btn) return;

      btn.addEventListener("click", function () {
        var willOpen = !item.classList.contains("is-open");
        items.forEach(function (other) {
          other.classList.remove("is-open");
          var otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  function initDetailModal() {
    var backdrop = document.getElementById("detail-modal");
    var closeBtn = document.getElementById("detail-modal-close");
    if (!backdrop) return;

    function closeModal() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      var lb = document.getElementById("screenshot-lightbox");
      if (lb && lb.classList.contains("is-open")) return;
      if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  var lightboxState = {
    images: [],
    index: 0,
    title: ""
  };

  function ensureLightbox() {
    var existing = document.getElementById("screenshot-lightbox");
    if (existing) return existing;

    var el = document.createElement("div");
    el.id = "screenshot-lightbox";
    el.className = "lightbox-backdrop";
    el.setAttribute("aria-hidden", "true");
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Screenshot viewer");
    el.innerHTML =
      '<button type="button" class="lightbox-close" id="lightbox-close" aria-label="Close screenshot viewer"><i data-lucide="x"></i></button>' +
      '<div class="lightbox-stage">' +
        '<button type="button" class="lightbox-nav" id="lightbox-prev" aria-label="Previous screenshot"><i data-lucide="chevron-left"></i></button>' +
        '<img id="lightbox-img" class="lightbox-img" src="" alt="Screenshot preview">' +
        '<button type="button" class="lightbox-nav" id="lightbox-next" aria-label="Next screenshot"><i data-lucide="chevron-right"></i></button>' +
      "</div>" +
      '<div id="lightbox-counter" class="lightbox-counter"></div>';

    document.body.appendChild(el);

    function closeLb() {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    }

    function stepLb(delta) {
      if (!lightboxState.images.length) return;
      lightboxState.index =
        (lightboxState.index + delta + lightboxState.images.length) %
        lightboxState.images.length;
      renderLightbox();
    }

    el.querySelector("#lightbox-close").addEventListener("click", closeLb);
    el.querySelector("#lightbox-prev").addEventListener("click", function () {
      stepLb(-1);
    });
    el.querySelector("#lightbox-next").addEventListener("click", function () {
      stepLb(1);
    });
    el.addEventListener("click", function (event) {
      if (event.target === el) closeLb();
    });

    document.addEventListener("keydown", function (event) {
      if (!el.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLb();
      else if (event.key === "ArrowLeft") stepLb(-1);
      else if (event.key === "ArrowRight") stepLb(1);
    });

    return el;
  }

  function renderLightbox() {
    var lb = ensureLightbox();
    var img = lb.querySelector("#lightbox-img");
    var counter = lb.querySelector("#lightbox-counter");
    var src = lightboxState.images[lightboxState.index] || "";
    img.src = src;
    img.alt = (lightboxState.title || "App") + " screenshot " + (lightboxState.index + 1);
    counter.textContent =
      (lightboxState.index + 1) + " / " + lightboxState.images.length;
  }

  function openLightbox(images, startIndex, title) {
    if (!Array.isArray(images) || !images.length) return;
    lightboxState.images = images;
    lightboxState.index = startIndex || 0;
    lightboxState.title = title || "App";
    var lb = ensureLightbox();
    renderLightbox();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    window.RubelTechUI.refreshIcons();
  }

  function formatLongDescription(longDesc, esc) {
    if (!longDesc) return "";
    var blocks = Array.isArray(longDesc) ? longDesc : [String(longDesc)];

    return blocks
      .map(function (block) {
        var lines = String(block)
          .split("\n")
          .map(function (line) {
            return line.trim();
          })
          .filter(Boolean);

        var html = "";
        var listItems = [];

        lines.forEach(function (line) {
          if (line.indexOf("•") === 0 || line.indexOf("- ") === 0) {
            listItems.push(line.replace(/^[•-]\s*/, ""));
          } else {
            if (listItems.length) {
              html +=
                '<ul class="modal-feature-list">' +
                listItems
                  .map(function (li) {
                    return "<li>" + esc(li) + "</li>";
                  })
                  .join("") +
                "</ul>";
              listItems = [];
            }
            html += '<p class="modal-desc-paragraph">' + esc(line) + "</p>";
          }
        });

        if (listItems.length) {
          html +=
            '<ul class="modal-feature-list">' +
            listItems
              .map(function (li) {
                return "<li>" + esc(li) + "</li>";
              })
              .join("") +
            "</ul>";
        }

        return html;
      })
      .join("");
  }

  window.RubelTechUI = {
    refreshIcons: function () {
      if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
      }
    },
    isValidPlayStoreUrl: function (url) {
      if (typeof url !== "string") return false;
      var trimmed = url.trim();
      return /^https:\/\/play\.google\.com\/store\/apps\//.test(trimmed);
    },
    escapeHtml: function (str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },
    openDetailModal: function (item, kind) {
      var backdrop = document.getElementById("detail-modal");
      var body = document.getElementById("detail-modal-body");
      if (!backdrop || !body || !item) return;

      var esc = window.RubelTechUI.escapeHtml;
      var hasPlayUrl = window.RubelTechUI.isValidPlayStoreUrl(item.playStoreUrl);
      var screenshots = Array.isArray(item.screenshots) ? item.screenshots : [];

      var screenshotsHtml = screenshots.length
        ? '<div class="modal-screenshots">' +
            screenshots
              .map(function (src, index) {
                return (
                  '<button type="button" class="modal-screenshot-btn js-open-lightbox" data-index="' +
                  index +
                  '" aria-label="Zoom ' +
                  esc(item.name) +
                  " screenshot " +
                  (index + 1) +
                  '">' +
                    '<img class="modal-screenshot-img" loading="lazy" src="' +
                    esc(src) +
                    '" alt="' +
                    esc(item.name) +
                    " preview " +
                    (index + 1) +
                    '" onerror="this.onerror=null;this.src=\'assets/screenshots/app-screen-1.svg\';">' +
                  "</button>"
                );
              })
              .join("") +
          "</div>"
        : '<p class="card-text" style="margin-top:12px;">Preview screenshots will be added soon.</p>';

      var playAction = hasPlayUrl
        ? '<a href="' +
          esc(item.playStoreUrl) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">' +
          '<i data-lucide="external-link"></i> View on Google Play</a>'
        : '<span class="status-badge status-badge--dev"><i data-lucide="clock"></i> ' +
          esc(item.status || "Coming Soon") +
          "</span>";

      var paramName = kind === "game" ? "game" : "app";
      var shareUrl =
        window.location.origin +
        window.location.pathname +
        "?" +
        paramName +
        "=" +
        encodeURIComponent(item.id);
      var privacyHref =
        kind === "app"
          ? "privacy.html?app=" + encodeURIComponent(item.id)
          : "privacy.html";

      var longDescHtml = formatLongDescription(item.longDescription, esc);
      var fullDescSection = longDescHtml
        ? '<div class="modal-desc-section">' +
            '<h3 class="modal-section-heading">Full Description</h3>' +
            longDescHtml +
          "</div>"
        : "";

      body.innerHTML =
        '<div class="app-card-top" style="margin-bottom:14px;">' +
          '<img class="app-icon" src="' +
          esc(item.icon || "assets/icons/app-fallback.svg") +
          '" alt="' +
          esc(item.name) +
          ' icon" onerror="this.onerror=null;this.src=\'assets/icons/app-fallback.svg\';">' +
          '<div class="app-meta">' +
            '<span class="app-category">' +
            esc(kind === "game" ? "Mobile Game · " + item.category : item.category) +
            "</span>" +
            '<h2 id="detail-modal-title" class="app-name" style="font-size:1.35rem;">' +
            esc(item.name) +
            "</h2>" +
            '<p class="modal-package-id">' +
            esc(item.packageName || "") +
            "</p>" +
          "</div>" +
        "</div>" +
        '<div class="modal-actions-bar">' +
          playAction +
          '<button type="button" class="btn btn-outline btn-sm js-copy-share" data-url="' +
          esc(shareUrl) +
          '">' +
          '<i data-lucide="share-2"></i> <span>Copy Link</span></button>' +
          '<a href="' +
          esc(privacyHref) +
          '" class="btn btn-outline btn-sm">' +
          '<i data-lucide="shield"></i> <span>Privacy Policy</span></a>' +
        "</div>" +
        '<div class="modal-short-box">' +
          '<h3 class="modal-section-heading">Short Description</h3>' +
          '<p class="modal-desc-paragraph" style="margin-bottom:0;">' +
          esc(item.description) +
          "</p>" +
        "</div>" +
        fullDescSection +
        '<h3 class="modal-section-heading" style="margin-top:18px;">Preview Screenshots (Click to Zoom)</h3>' +
        screenshotsHtml;

      body.querySelectorAll(".js-open-lightbox").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = parseInt(btn.getAttribute("data-index"), 10) || 0;
          openLightbox(screenshots, idx, item.name);
        });
      });

      var copyBtn = body.querySelector(".js-copy-share");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          var urlToCopy = copyBtn.getAttribute("data-url") || window.location.href;
          var label = copyBtn.querySelector("span");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(urlToCopy).catch(function () {});
          }
          if (label) {
            label.textContent = "Copied!";
            setTimeout(function () {
              label.textContent = "Copy Link";
            }, 1800);
          }
        });
      }

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      window.RubelTechUI.refreshIcons();
    }
  };

  function initHeroDock() {
    var dockBtns = document.querySelectorAll(".js-dock-open");
    if (!dockBtns.length || !Array.isArray(window.RUBELTECH_APPS)) return;

    dockBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var appId = btn.getAttribute("data-app-id");
        var found = window.RUBELTECH_APPS.find(function (item) {
          return item.id === appId;
        });
        if (found) {
          window.RubelTechUI.openDetailModal(found, "app");
        }
      });
    });
  }

  function initAnimatedBackground() {
    if (!document.body || document.querySelector(".bg-fx-layer")) return;

    var layer = document.createElement("div");
    layer.className = "bg-fx-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      '<div class="bg-aurora-blob bg-aurora-blob--1"></div>' +
      '<div class="bg-aurora-blob bg-aurora-blob--2"></div>' +
      '<div class="bg-aurora-blob bg-aurora-blob--3"></div>' +
      '<canvas id="bg-particles-canvas" class="bg-particles-canvas"></canvas>';

    document.body.insertBefore(layer, document.body.firstChild);

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    var canvas = document.getElementById("bg-particles-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");

    var width = 0;
    var height = 0;
    var particles = [];
    var pointer = { x: -9999, y: -9999 };
    var rafId = 0;

    function createParticles() {
      var count = width < 640 ? 22 : 42;
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.2 + Math.random() * 1.8,
          isMint: i % 3 !== 0
        });
      }
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) createParticles();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      var isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      var linkDist = width < 640 ? 95 : 130;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.isMint) {
          ctx.fillStyle = isLight
            ? "rgba(0, 143, 104, 0.24)"
            : "rgba(0, 229, 163, 0.48)";
        } else {
          ctx.fillStyle = isLight
            ? "rgba(124, 92, 255, 0.2)"
            : "rgba(124, 92, 255, 0.45)";
        }
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            var alpha = (1 - dist / linkDist) * (isLight ? 0.08 : 0.16);
            ctx.strokeStyle = "rgba(0, 229, 163, " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        var pdx = p.x - pointer.x;
        var pdy = p.y - pointer.y;
        var pdist = Math.sqrt(pdx * pdx + pdy * pdy);
        if (pdist < 140) {
          var pAlpha = (1 - pdist / 140) * (isLight ? 0.14 : 0.28);
          ctx.strokeStyle = "rgba(24, 201, 255, " + pAlpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "mousemove",
      function (event) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      },
      { passive: true }
    );
    window.addEventListener("mouseleave", function () {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    });

    resize();
    rafId = window.requestAnimationFrame(drawFrame);
  }

  function initDeepLink() {
    if (!window.URLSearchParams) return;
    var params = new URLSearchParams(window.location.search);
    var appId = params.get("app");
    var gameId = params.get("game");

    if (appId && Array.isArray(window.RUBELTECH_APPS)) {
      var foundApp = window.RUBELTECH_APPS.find(function (item) {
        return item.id === appId || item.packageName === appId;
      });
      if (foundApp) {
        window.RubelTechUI.openDetailModal(foundApp, "app");
        return;
      }
    }

    if (gameId && Array.isArray(window.RUBELTECH_GAMES)) {
      var foundGame = window.RUBELTECH_GAMES.find(function (item) {
        return item.id === gameId || item.packageName === gameId;
      });
      if (foundGame) {
        window.RubelTechUI.openDetailModal(foundGame, "game");
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initAnimatedBackground();
    initHeaderScroll();
    initMobileMenu();
    initFaqAccordion();
    initDetailModal();
    initCardSpotlight();
    initHeroTilt();
    initHeroDock();
    initScrollReveal();
    initDeepLink();
    window.RubelTechUI.refreshIcons();
  });
})();
