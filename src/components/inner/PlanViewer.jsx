import { useEffect, useRef, useState } from "react";

const MAX_ZOOM = 3;

/* Full-screen floor plan viewer: tabs to switch plans, zoom buttons or a click, drag to move around. */
export default function PlanViewer({ plans, index, onIndex, onClose }) {
  const dialog = useRef(null);
  const stage = useRef(null);
  const drag = useRef(null);
  const [zoom, setZoom] = useState(1);
  const open = index !== null;
  const plan = open ? plans[index] : null;

  useEffect(() => {
    const d = dialog.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    // the page behind stays where it is while the viewer is up
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setZoom(1), [index]);

  // zoom towards the middle of the plan
  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2;
    s.scrollTop = (s.scrollHeight - s.clientHeight) / 2;
  }, [zoom]);

  // mouse drag to pan; touch screens already scroll with a finger
  const down = (e) => {
    if (e.pointerType !== "mouse") return;
    const s = stage.current;
    drag.current = { x: e.clientX, y: e.clientY, left: s.scrollLeft, top: s.scrollTop, moved: false };
  };
  const move = (e) => {
    const from = drag.current;
    if (!from || !e.buttons) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) from.moved = true;
    stage.current.scrollLeft = from.left - dx;
    stage.current.scrollTop = from.top - dy;
  };
  const toggle = () => {
    const dragged = drag.current?.moved;
    drag.current = null;
    if (!dragged) setZoom((z) => (z === 1 ? 2 : 1));
  };

  return (
    <dialog ref={dialog} className="pv" aria-label="Floor plan viewer" data-lenis-prevent onClose={onClose}>
      {plan && (
        <>
          <div className="pv-bar">
            <div className="pv-tabs">
              {plans.map((p, i) => (
                <button
                  type="button"
                  key={p.src}
                  className={i === index ? "pv-tab pv-tab-on" : "pv-tab"}
                  aria-pressed={i === index}
                  onClick={() => onIndex(i)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="pv-tools">
              <button type="button" className="pv-btn" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - 0.5))}>−</button>
              <button type="button" className="pv-btn" aria-label="Zoom in" disabled={zoom >= MAX_ZOOM} onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.5))}>+</button>
              <button type="button" className="pv-btn" aria-label="Close" onClick={() => dialog.current.close()}>×</button>
            </div>
          </div>
          <div ref={stage} className="pv-stage" onPointerDown={down} onPointerMove={move}>
            <img
              src={plan.src}
              alt={plan.alt}
              draggable={false}
              className={zoom > 1 ? "pv-img pv-img-zoomed" : "pv-img"}
              style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
              onClick={toggle}
            />
          </div>
        </>
      )}
    </dialog>
  );
}
