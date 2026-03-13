import { useEffect, useState } from "react";

function ensureRuntimeSafelist() {
  let el = document.getElementById("tw-runtime-safelist");

  if (!el) {
    el = document.createElement("div");
    el.id = "tw-runtime-safelist";
    el.style.display = "none";
    document.body.appendChild(el);
  }

  return el;
}

export default function TailwindEditor() {
  const [selected, setSelected] = useState(null);
  const [classText, setClassText] = useState("");

  useEffect(() => {
    function clickHandler(e) {
      const panel = document.getElementById("tw-editor-panel");

      if (panel && panel.contains(e.target)) return;

      e.preventDefault();
      e.stopPropagation();

      const el = e.target;

      const classes = el.getAttribute("class") || "";

      setSelected(el);
      setClassText(classes);
    }

    document.addEventListener("click", clickHandler, true);

    return () => {
      document.removeEventListener("click", clickHandler, true);
    };
  }, []);

  function updateClasses(value) {
    setClassText(value);

    if (selected) {
      selected.setAttribute("class", value);
    }

    const safelist = ensureRuntimeSafelist();
    safelist.className = value;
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
        zIndex: 999999,
        fontFamily: "monospace",
      }}
    >
      <div style={{ fontSize: 12, marginBottom: 6 }}>
        Editing: {selected.tagName.toLowerCase()}
      </div>

      <textarea
        value={classText}
        onChange={(e) => updateClasses(e.target.value)}
        style={{
          width: "100%",
          height: 90,
          background: "#222",
          border: "none",
          color: "white",
          padding: 6,
        }}
      />
    </div>
  );
}
