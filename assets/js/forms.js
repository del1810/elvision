/**
 * ELVISION 2027 – Dropdown Populator & HTML Form Handler
 * Forms live directly in HTML (currently hidden/commented out as requested).
 * Only <select data-dropdown="..."> options are loaded dynamically from assets/data/dropdowns.json.
 */
(function () {
  const STORAGE_KEY = 'elvision_2027_submissions';

  async function initHtmlForms() {
    if (!window.ELVISION_LOADER) return;
    const dropdowns = await window.ELVISION_LOADER.loadJson('dropdowns');

    // 1. Populate ONLY dropdown <select data-dropdown="..."> fields from dropdowns.json
    if (dropdowns) {
      document.querySelectorAll('select[data-dropdown]').forEach((selectEl) => {
        const key = selectEl.getAttribute('data-dropdown');
        const options = dropdowns[key];
        if (!Array.isArray(options)) return;

        const placeholder = selectEl.getAttribute('data-placeholder') || 'Select an option...';
        selectEl.innerHTML =
          `<option value="">${placeholder}</option>` +
          options.map((opt) => `<option value="${opt}">${opt}</option>`).join('');
      });
    }

    // 2. Bind client-side validation & confirmation to any visible HTML form with [data-elv-form]
    document.querySelectorAll('form[data-elv-form]').forEach((formEl) => {
      formEl.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!formEl.checkValidity()) {
          formEl.reportValidity();
          return;
        }
        const formName = formEl.getAttribute('data-elv-form') || 'Enquiry';
        const fd = new FormData(formEl);
        const payload = Object.fromEntries(fd.entries());
        const refId = 'ELV27-' + Math.random().toString(36).substring(2, 7).toUpperCase();

        try {
          const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
          prev.unshift({ refId, formName, ...payload, submittedAt: new Date().toISOString() });
          localStorage.setItem(STORAGE_KEY, JSON.stringify(prev.slice(0, 50)));
        } catch (_) {}

        formEl.reset();
        const feedback = formEl.parentElement.querySelector('[data-form-feedback]');
        if (feedback) {
          feedback.classList.remove('d-none');
          feedback.innerHTML = `
            <div class="form-success-box mt-3">
              <h5 class="mb-1" style="color:#15803D;">Thank you! Your ${formName} has been received.</h5>
              <p class="small mb-1" style="color:#166534;">Reference ID: <strong>${refId}</strong></p>
              <p class="small mb-0" style="color:#166534;">Our FAIR CONNECTS INDIA LLP team will reach out shortly.</p>
            </div>
          `;
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHtmlForms);
  } else {
    initHtmlForms();
  }
})();
