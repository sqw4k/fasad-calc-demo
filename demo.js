/* Host page glue script for the hostile test polygon */
(() => {
  const hostileLink = document.getElementById("hostile-css");
  const toggleBtn = document.getElementById("toggle-hostile-css");
  const headerActions = document.querySelector(".header-actions");
  const diagPanel = document.getElementById("diag-panel");
  const widget = document.getElementById("facade-calculator");
  const form = document.getElementById("host-lead-form");
  const payloadBox = document.getElementById("lead-payload-preview");
  const payloadPre = document.getElementById("lead-payload-json");
  const pdnDialog = document.getElementById("pdn-dialog");
  const openPdnBtn = document.getElementById("open-pdn-policy");
  const closePdnBtn = document.getElementById("close-pdn-dialog");

  const diagStatus = document.getElementById("diag-pdf-status");
  const diagGen = document.getElementById("diag-pdf-gen");
  const diagMode = document.getElementById("diag-delivery-mode");
  const diagFallback = document.getElementById("diag-fallback");
  const diagAssetsList = document.getElementById("diag-assets-list");
  const diagRefreshBtn = document.getElementById("diag-refresh-btn");
  const diagSim500Btn = document.getElementById("diag-sim-500-btn");

  const pageMode = document.body?.dataset?.pageMode || "qa";
  const jurisdiction = (document.body?.dataset?.jurisdiction || "BY").toUpperCase();
  const params = typeof URLSearchParams !== "undefined" ? new URLSearchParams(window.location.search) : null;

  // In showcase mode keep hostile.css disabled by default; allow ?qa=1 to reveal diagnostics
  if (pageMode === "showcase") {
    if (hostileLink) {
      hostileLink.disabled = true;
    }
    if (params && params.get("qa") === "1") {
      if (diagPanel) {
        diagPanel.hidden = false;
        diagPanel.open = true;
      }
      if (headerActions) {
        headerActions.hidden = false;
      }
    }
  }

  // Forward QR deep-link query params (?dealer=..., ?sku=..., ?currency=...) into <eng-calc-widget>
  if (widget && params) {
    const dealerParam = params.get("dealer");
    const skuParam = params.get("sku");
    const currencyParam = params.get("currency");
    if (dealerParam && dealerParam.trim()) {
      widget.setAttribute("dealer-id", dealerParam.trim());
    }
    if (skuParam && skuParam.trim()) {
      widget.setAttribute("initial-sku", skuParam.trim());
    }
    if (currencyParam && currencyParam.trim()) {
      widget.setAttribute("currency", currencyParam.trim().toUpperCase());
    }
  }

  if (toggleBtn && hostileLink) {
    toggleBtn.addEventListener("click", () => {
      const nextDisabled = !hostileLink.disabled;
      const isHostileOn = !nextDisabled;
      hostileLink.media = isHostileOn ? "all" : "not all";
      hostileLink.disabled = nextDisabled;
      toggleBtn.setAttribute("aria-pressed", String(isHostileOn));
      toggleBtn.textContent = isHostileOn
        ? "Враждебный CSS заказчика: ВКЛ"
        : "Враждебный CSS заказчика: ВЫКЛ (Обычный CSS)";
    });
  }

  if (openPdnBtn && pdnDialog && typeof pdnDialog.showModal === "function") {
    openPdnBtn.addEventListener("click", () => pdnDialog.showModal());
  }
  if (closePdnBtn && pdnDialog) {
    closePdnBtn.addEventListener("click", () => pdnDialog.close());
  }

  if (form && payloadBox && payloadPre) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const rawSpec = fd.get("calc_spec");
      let parsedSpec = rawSpec;
      if (typeof rawSpec === "string" && rawSpec.trim()) {
        try {
          parsedSpec = JSON.parse(rawSpec);
        } catch {
          parsedSpec = rawSpec;
        }
      }
      const consentKey = jurisdiction === "RU" ? "pdn_consent_152fz" : "pdn_consent_99z";
      const preview = {
        submitted_at: new Date().toISOString(),
        transport: "host_native_form_hidden_field (zero api.telegram.org)",
        jurisdiction,
        client_name: fd.get("client_name"),
        client_phone: fd.get("client_phone"),
        client_comment: fd.get("client_comment"),
        [consentKey]: fd.get("pdn_consent") === "on",
        calc_spec: parsedSpec,
      };
      payloadPre.textContent = JSON.stringify(preview, null, 2);
      payloadBox.hidden = false;
    });
  }

  function refreshAssetsMetrics() {
    if (!diagAssetsList || typeof performance === "undefined") return;
    const entries = performance
      .getEntriesByType("resource")
      .filter((r) => /widget\.iife\.js|pdf-engine\.iife\.js|EngCalcInter|manifest\.json|catalog_core/.test(r.name));
    diagAssetsList.innerHTML = "";
    for (const entry of entries) {
      const li = document.createElement("li");
      const name = entry.name.split("/").pop();
      const transferKb = entry.transferSize ? `${(entry.transferSize / 1024).toFixed(1)} КБ transfer` : "кэш/0";
      const decodedKb = entry.decodedBodySize ? `${(entry.decodedBodySize / 1024).toFixed(1)} КБ raw` : "";
      li.textContent = `${name} — ${transferKb}${decodedKb ? ` (${decodedKb})` : ""}, ${Math.round(entry.duration)} мс`;
      diagAssetsList.appendChild(li);
    }
  }

  if (widget) {
    widget.addEventListener("eng-calc:diagnostics", (e) => {
      const d = e.detail;
      if (!d) return;
      if (diagStatus) {
        diagStatus.textContent =
          d.pdfLoadTimeMs !== null ? `${d.pdfEngineStatus} (${d.pdfLoadTimeMs} мс)` : d.pdfEngineStatus;
      }
      if (diagGen) {
        diagGen.textContent =
          d.lastPdfGenerateMs !== null
            ? `${d.lastPdfGenerateMs} мс (${((d.lastPdfSizeBytes || 0) / 1024).toFixed(1)} КБ)`
            : "—";
      }
      if (diagMode) diagMode.textContent = d.deliveryMode;
      if (diagFallback) {
        diagFallback.textContent = d.isFallback
          ? `АКТИВЕН (прайс от ${d.priceDate})`
          : `Нет (онлайн, прайс от ${d.priceDate})`;
      }
      refreshAssetsMetrics();
    });
  }

  if (diagRefreshBtn) {
    diagRefreshBtn.addEventListener("click", refreshAssetsMetrics);
  }

  if (diagSim500Btn && widget) {
    diagSim500Btn.addEventListener("click", () => {
      if (typeof widget.reloadCatalog === "function") {
        // Relative path so subpath GitHub Pages deployments work cleanly
        widget.reloadCatalog("./__simulate-500/manifest.json", widget.getAttribute("manifest-url"));
      }
    });
  }

  window.addEventListener("load", () => {
    window.setTimeout(refreshAssetsMetrics, 300);
  });
})();
