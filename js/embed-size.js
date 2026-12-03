export function reportHeight(name) {
  if (parent === window) return;
  const send = () => {
    const h = Math.ceil(document.documentElement.getBoundingClientRect().height);
    parent.postMessage({ bobEmbed: name, height: h }, location.origin);
  };
  new ResizeObserver(send).observe(document.body);
  addEventListener("load", send);
}
