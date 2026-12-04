// Interactive before / after slider. Works for any element with class .ba-slider.
function initBeforeAfter(root) {
  const after = root.querySelector(".ba-after");
  const handle = root.querySelector(".ba-handle");
  if (!after || !handle) return;

  const setPos = (pct) => {
    const clamped = Math.max(0, Math.min(100, pct));
    after.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    handle.style.left = clamped + "%";
  };

  let dragging = false;
  const moveTo = (clientX) => {
    const rect = root.getBoundingClientRect();
    setPos(((clientX - rect.left) / rect.width) * 100);
  };

  root.addEventListener("mousedown", (e) => { dragging = true; moveTo(e.clientX); });
  window.addEventListener("mouseup", () => dragging = false);
  window.addEventListener("mousemove", (e) => { if (dragging) moveTo(e.clientX); });
  root.addEventListener("touchstart", (e) => { dragging = true; moveTo(e.touches[0].clientX); }, { passive: true });
  window.addEventListener("touchend", () => dragging = false);
  window.addEventListener("touchmove", (e) => { if (dragging) moveTo(e.touches[0].clientX); }, { passive: true });

  setPos(50);
}