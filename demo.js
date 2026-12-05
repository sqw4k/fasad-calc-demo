/* Host page glue script for the Atelier demo & hostile QA polygon */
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

  const leadSpecMode = document.getElementById("lead-spec-mode");
  const leadSpecItems = document.getElementById("lead-spec-items");
  const leadSpecArea = document.getElementById("lead-spec-area");
  const leadSpecWeight = document.getElementById("lead-spec-weight");
  const leadSpecLead = document.getElementById("lead-spec-lead");
  const leadSpecTotal = document.getElementById("lead-spec-total");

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
  // Light-dismiss fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
  if (pdnDialog && typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype)) {
    pdnDialog.addEventListener("click", (event) => {
      if (event.target !== pdnDialog) return;
      const rect = pdnDialog.getBoundingClientRect();
      const isContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isContent) {
        pdnDialog.close();
      }
    });
  }

  function renderLeadSpecSummary(payload) {
    if (!payload || !leadSpecItems) return;
    const items = Array.isArray(payload.items) ? payload.items : [];
    if (leadSpecMode) {
      leadSpecMode.textContent =
        payload.mode === "cart" ? `Спецификация: ${items.length} поз.` : "Текущий расчёт";
    }

    leadSpecItems.textContent = "";
    if (items.length === 0) {
      const li = document.createElement("li");
      li.className = "lead-spec-empty";
      li.textContent = "Выберите параметры в калькуляторе";
      leadSpecItems.appendChild(li);
    } else {
      const shown = items.slice(0, 4);
      for (const item of shown) {
        const li = document.createElement("li");
        const left = document.createElement("div");
        left.className = "lead-spec-item-name";
        left.textContent = item.name || item.sku;

        const meta = document.createElement("span");
        meta.className = "lead-spec-item-meta";
        const optsCount = Array.isArray(item.options) ? item.options.length : 0;
        meta.textContent = `${item.width_mm}×${item.height_mm} мм · ${item.quantity} шт.${optsCount > 0 ? ` · опций: ${optsCount}` : ""}`;
        left.appendChild(meta);

        const right = document.createElement("span");
        right.className = "lead-spec-item-price";
        right.textContent = `${Number(item.area_m2 || 0).toFixed(2)} м²`;

        li.appendChild(left);
        li.appendChild(right);
        leadSpecItems.appendChild(li);
      }
      if (items.length > shown.length) {
        const more = document.createElement("li");
        more.className = "lead-spec-empty";
        more.textContent = `+ ещё ${items.length - shown.length} поз. в спецификации`;
        leadSpecItems.appendChild(more);
      }
    }

    if (leadSpecArea) {
      leadSpecArea.textContent = `${Number(payload.total_area_m2 || 0).toFixed(2)} м²`;
    }
    if (leadSpecWeight) {
      leadSpecWeight.textContent = `~${Number(payload.total_weight_kg || 0).toFixed(1)} кг`;
    }
    if (leadSpecLead) {
      leadSpecLead.textContent = payload.lead_time_days ? `от ${payload.lead_time_days} дн.` : "—";
    }
    if (leadSpecTotal) {
      leadSpecTotal.textContent = payload.total_formatted || "—";
    }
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
    widget.addEventListener("eng-calc:spec-change", (e) => {
      renderLeadSpecSummary(e.detail);
    });

    if (typeof widget.getLastSpec === "function") {
      const initialSpec = widget.getLastSpec();
      if (initialSpec) renderLeadSpecSummary(initialSpec);
    }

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
    if (widget && typeof widget.getLastSpec === "function") {
      const lastSpec = widget.getLastSpec();
      if (lastSpec) renderLeadSpecSummary(lastSpec);
    }
    window.setTimeout(refreshAssetsMetrics, 300);
  });
})();
