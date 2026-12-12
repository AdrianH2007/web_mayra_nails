const CATALOG_THEMES = {
  rosado: {
    id: "rosado",
    nombre: "Rosado Glam (Por defecto)",
    bodyClass: "theme-rosado",
    renderDecor: () => {
      limpiarDecoracionesTema();
    }
  },
  navidad: {
    id: "navidad",
    nombre: "Navideño (Nieve y Árbol)",
    bodyClass: "theme-navidad",
    renderDecor: () => {
      limpiarDecoracionesTema();
      const container = document.createElement("div");
      container.id = "theme-decor-layer";

      // Árbol navideño al costado
      const tree = document.createElement("div");
      tree.className = "christmas-tree-decor";
      tree.innerHTML = "🎄";
      container.appendChild(tree);

      // Copos de nieve cayendo
      const copos = ["❄", "❅", "❆", "•"];
      for (let i = 0; i < 32; i++) {
        const flake = document.createElement("div");
        flake.className = "snowflake";
        flake.textContent = copos[i % copos.length];
        flake.style.left = `${Math.random() * 100}vw`;
        flake.style.fontSize = `${Math.random() * 14 + 10}px`;
        flake.style.animationDuration = `${Math.random() * 6 + 5}s`;
        flake.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(flake);
      }

      document.body.appendChild(container);
    }
  }
};

function limpiarDecoracionesTema() {
  const existing = document.getElementById("theme-decor-layer");
  if (existing) existing.remove();
}

async function aplicarTemaActivo() {
  try {
    const themeId = await getTemaActivo();
    const theme = CATALOG_THEMES[themeId] || CATALOG_THEMES.rosado;
    document.body.className = theme.bodyClass;
    theme.renderDecor();
  } catch (e) {
    document.body.className = "theme-rosado";
  }
}