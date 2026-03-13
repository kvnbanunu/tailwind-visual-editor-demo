import { useEffect, useState } from "react";

function getPath(el) {
  const names = [];

  while (el && el.tagName) {
    names.unshift(el.tagName.toLowerCase());
    el = el.parentElement;
  }

  return names.join(" > ");
}

export default function TailwindEditor() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const hoverBox = document.createElement("div");
    const selectBox = document.createElement("div");

    hoverBox.style.position = "absolute";
    hoverBox.style.border = "2px dashed red";
    hoverBox.style.pointerEvents = "none";
    hoverBox.style.zIndex = 999998;

    selectBox.style.position = "absolute";
    selectBox.style.border = "2px solid blue";
    selectBox.style.pointerEvents = "none";
    selectBox.style.zIndex = 999999;

    document.body.appendChild(hoverBox);
    document.body.appendChild(selectBox);

    function updateBox(el, box) {
      if (!el) {
        box.style.display = "none";
        return;
      }

      const rect = el.getBoundingClientRect();

      box.style.display = "block";
      box.style.left = rect.left + window.scrollX + "px";
      box.style.top = rect.top + window.scrollY + "px";
      box.style.width = rect.width + "px";
      box.style.height = rect.height + "px";
    }

    function onMouseMove(e) {
      const panel = document.getElementById("tw-editor-panel");
      if (panel && panel.contains(e.target)) return;

      setHovered(e.target);
      updateBox(e.target, hoverBox);
    }

    function onClick(e) {
      const panel = document.getElementById("tw-editor-panel");
      if (panel && panel.contains(e.target)) return;

      e.preventDefault();
      e.stopPropagation();

      const el = e.target;

      setSelected(el);
      setClasses((el.getAttribute("class") || "").split(/\s+/).filter(Boolean));

      updateBox(el, selectBox);
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("click", onClick, true);

      hoverBox.remove();
      selectBox.remove();
    };
  }, []);

  function applyClasses(list) {
    if (!selected) return;

    const value = list.join(" ");

    selected.setAttribute("class", value);
    setClasses(list);
  }

  function removeClass(cls) {
    applyClasses(classes.filter((c) => c !== cls));
  }

  function addClass(cls) {
    if (!cls) return;
    applyClasses([...classes, cls]);
  }

  if (!selected) return null;

  return (
    <div
      id="tw-editor-panel"
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        width: 320,
        background: "#111",
        color: "white",
        padding: 12,
        borderRadius: 8,
        zIndex: 1000000,
        fontFamily: "monospace",
      }}
    >
      <div style={{ fontSize: 11, opacity: 0.7 }}>{getPath(selected)}</div>

      <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 4 }}>
        {classes.map((c) => (
          <span
            key={c}
            onClick={() => removeClass(c)}
            style={{
              background: "#333",
              padding: "3px 6px",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            {c} ×
          </span>
        ))}
      </div>

      <input
        placeholder="add class..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addClass(e.target.value.trim());
            e.target.value = "";
          }
        }}
        style={{
          marginTop: 8,
          width: "100%",
          background: "#222",
          border: "none",
          color: "white",
          padding: 6,
        }}
      />
    </div>
  );
}
