// Google Analytics 4 bootstrap (loaded only when GA_ID is set at build time).
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', document.currentScript.dataset.ga);
