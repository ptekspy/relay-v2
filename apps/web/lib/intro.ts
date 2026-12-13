export const SEEN_KEY = "relay-intro-seen";

// Decide before paint. If hydration fails, release the static page.
export const introBootstrap = `
(() => {
  if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (sessionStorage.getItem("${SEEN_KEY}") === "1") return;
  } catch {}
  document.documentElement.setAttribute("data-intro", "");
  setTimeout(() => document.documentElement.removeAttribute("data-intro"), 10000);
})();
`;
