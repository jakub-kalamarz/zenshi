(() => {
  if (location.protocol !== "https:" || navigator.webdriver || navigator.globalPrivacyControl) return;
  if (!/^\/[a-z-]+\/(site|account)(\/|$)/.test(location.pathname)) return;
  const event = "zenshi_web_nps";
  try {
    const now = Date.now();
    const last = Number(localStorage.getItem(event + ".last"));
    if (now - last < 1800000) return;
    const visits = Number(localStorage.getItem(event)) + 1;
    localStorage.setItem(event + ".last", String(now));
    localStorage.setItem(event, String(visits));
    if (visits < 5) return;
  } catch { return; }
  setTimeout(() => {
    if (document.hidden || document.querySelector("dialog[open], [aria-modal=true]")) return;
    const promptSurvey = () => window._sva.invokeEvent(event);
    if (window._sva?.invokeEvent) return promptSurvey();
    window.addEventListener("SurvicateReady", promptSurvey, { once: true });
    const script = document.createElement("script");
    script.src = "https://survey.survicate.com/workspaces/8c715c67dcb3c685d9358d951aa508b2/web_surveys.js";
    script.referrerPolicy = "no-referrer";
    document.head.append(script);
  }, 15000);
})();
