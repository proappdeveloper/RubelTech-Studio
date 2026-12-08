/**
 * RubelTech Studio — Per-App Privacy Policy Selector
 * Supports ?app=<id> or ?app=<packageName> for Google Play Console links.
 */
(function () {
  "use strict";

  function initPrivacySelector() {
    var select = document.getElementById("privacy-app-select");
    var summaryBox = document.getElementById("privacy-selected-app");
    if (!select || !summaryBox) return;

    var apps = Array.isArray(window.RUBELTECH_APPS) ? window.RUBELTECH_APPS : [];
    var esc = window.RubelTechUI.escapeHtml;

    apps.forEach(function (app) {
      var opt = document.createElement("option");
      opt.value = app.id;
      opt.textContent = app.name + " (" + app.packageName + ")";
      select.appendChild(opt);
    });

    function renderSelected(appId) {
      var found = apps.find(function (item) {
        return item.id === appId || item.packageName === appId;
      });

      if (!found) {
        select.value = "";
        summaryBox.style.display = "none";
        summaryBox.innerHTML = "";
        return;
      }

      select.value = found.id;
      summaryBox.style.display = "block";
      var hasPlayUrl = window.RubelTechUI.isValidPlayStoreUrl(found.playStoreUrl);
      var playLink = hasPlayUrl
        ? '<a href="' +
          esc(found.playStoreUrl) +
          '" target="_blank" rel="noopener noreferrer" style="color:var(--color-accent-text);font-weight:600;">View Google Play Listing</a>'
        : "<span>Status: " + esc(found.status || "In Development") + "</span>";

      summaryBox.innerHTML =
        "<strong>Application:</strong> " +
        esc(found.name) +
        "<br><strong>Package ID:</strong> <code>" +
        esc(found.packageName) +
        "</code><br><strong>Category:</strong> " +
        esc(found.category) +
        " · " +
        playLink +
        "<br><br>This disclosure applies alongside the Google Play Data Safety declaration for <strong>" +
        esc(found.name) +
        "</strong>. Please review the app's Google Play Store Data Safety section for exact permissions, third-party SDKs, and data-handling details for this release.";
    }

    select.addEventListener("change", function () {
      var val = select.value;
      renderSelected(val);
      if (window.history && window.history.replaceState) {
        var nextUrl = val
          ? window.location.pathname + "?app=" + encodeURIComponent(val)
          : window.location.pathname;
        window.history.replaceState(null, "", nextUrl);
      }
    });

    if (window.URLSearchParams) {
      var paramApp = new URLSearchParams(window.location.search).get("app");
      if (paramApp) {
        renderSelected(paramApp);
      }
    }
  }

  document.addEventListener("DOMContentLoaded", initPrivacySelector);
})();
