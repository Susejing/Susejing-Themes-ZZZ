// Pantalla «Aplicar tema» de Susejing ZZZ — con portadas
const THEMES = [
  { id: "zzz-jane-doe", nombre: "ZZZ • Jane Doe", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/jane-doe.webp" },
  { id: "zzz-nicole-pink", nombre: "ZZZ • Nicole Neon", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/nicole-pink.webp" },
  { id: "zzz-cunning-hares", nombre: "ZZZ • Cunning Hares", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/cunning-hares.webp" },
  { id: "zzz-hoshimi-miyabi", nombre: "ZZZ • Hoshimi Miyabi", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/hoshimi-miyabi.webp" },
  { id: "zzz-proxy-bench", nombre: "ZZZ • Proxy Bench", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/proxy-bench.webp" },
  { id: "zzz-anby-neon", nombre: "ZZZ • Anby Neon", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/anby-neon.webp" },
  { id: "zzz-soukaku", nombre: "ZZZ • Soukaku", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/soukaku.webp" },
  { id: "zzz-victoria-night", nombre: "ZZZ • Victoria Night", cover: "https://raw.githubusercontent.com/Susejing-Themes-ZZZ/main/victoria-night.webp" },
];
const PACK_TITLE = "Susejing ZZZ";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    var kids = [];
    if (t.cover) {
      kids.push({ type: "Image", url: t.cover, aspect: "16:9", fit: "cover", key: "cover_" + t.id });
    }
    kids.push({ type: "Row", mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", children: [
      { type: "Text", text: t.nombre, style: "h3" },
      { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
    ] });
    kids.push({
      type: "ElevatedButton",
      labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
      labelTextEn: on ? "Back to Kino theme" : "Apply theme",
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
    });
    return { type: "Card", key: "t_" + t.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    { type: "Text", text: es ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia." : "Tap Apply to use the theme across the app. Also in Settings > Appearance.", style: "body", color: "muted" }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton", icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: PACK_TITLE,
      leading: { type: "IconButton", icon: "close", labelText: es ? "Cerrar" : "Close", onPressed: { close: true } } },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: children }] }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
