(() => {
  const styleEl = document.getElementById('elvoryn-preview-style');

  function extractBody(html) {
    const match = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(html || '');
    return match ? match[1] : (html || '<h1>Empty Project</h1>');
  }

  function renderPreview(payload) {
    if (!payload) return;
    if (styleEl) {
      styleEl.textContent = typeof payload.css === 'string' ? payload.css : '';
    }

    // Clear previous dynamic preview script before updating DOM
    const oldScripts = document.querySelectorAll('script[data-elvoryn-preview]');
    oldScripts.forEach((s) => s.remove());

    document.body.innerHTML = extractBody(payload.html);

    if (typeof payload.js === 'string' && payload.js.trim()) {
      const script = document.createElement('script');
      script.setAttribute('data-elvoryn-preview', 'true');
      script.textContent = payload.js;
      document.body.appendChild(script);
    }
  }

  window.addEventListener('message', (event) => {
    if (event.source !== window.parent) return;
    if (event.data && event.data.type === 'elvoryn-preview-render') {
      renderPreview(event.data);
    }
  });

  window.parent.postMessage({ type: 'elvoryn-preview-ready' }, '*');
})();
