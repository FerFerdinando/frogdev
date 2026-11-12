const script = `(function(){try{
  var raw = localStorage.getItem("frogdev");
  var theme = "everforest-dark";
  if (raw) {
    var parsed = JSON.parse(raw);
    if (parsed && parsed.state && parsed.state.theme) theme = parsed.state.theme;
  }
  document.documentElement.setAttribute("data-theme", theme);
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) document.documentElement.setAttribute("data-motion", "reduced");
}catch(e){document.documentElement.setAttribute("data-theme","everforest-dark");}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
