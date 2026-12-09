import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SUBMIT_URL =
  'https://mcp.figma.com/mcp/html_to_figma/ae43029e-2eec-4830-9125-02542990fb51/submit?promptId=b9f4e712-3d1c-4e82-9a51-4c28f091b744&cssSelector=.figma-artboard';
const BASE_URL = 'http://127.0.0.1:3001';
const PUBLIC_DIR = path.resolve('public');

const imageCache = new Map();

async function imageToDataUri(relPath) {
  if (imageCache.has(relPath)) return imageCache.get(relPath);
  const cleanRel = relPath.replace(/^\/+/, '');
  const fullPath = path.join(PUBLIC_DIR, cleanRel);
  try {
    const ext = path.extname(fullPath).toLowerCase();
    // Re-encode slightly smaller for Figma payload efficiency while keeping crispness
    let buf;
    let mime = 'image/webp';
    if (ext === '.png') {
      buf = await sharp(fullPath).png({ compressionLevel: 9 }).toBuffer();
      mime = 'image/png';
    } else {
      buf = await sharp(fullPath)
        .resize({ width: 1280, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toBuffer();
      mime = 'image/webp';
    }
    const uri = `data:${mime};base64,${buf.toString('base64')}`;
    imageCache.set(relPath, uri);
    return uri;
  } catch {
    return '';
  }
}

function extractMainAndHeader(html) {
  const headerMatch = html.match(/<header class="site-header[\s\S]*?<\/header>/);
  const mainMatch = html.match(/<main id="main-content">([\s\S]*?)<\/main>/);
  const footerMatch = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/);
  return {
    header: headerMatch ? headerMatch[0] : '',
    main: mainMatch ? mainMatch[1] : '',
    footer: footerMatch ? footerMatch[0] : '',
  };
}

function extractMenuMarkup(html) {
  const match = html.match(/<div class="exhibition-menu-shell">([\s\S]*?)<\/dialog>/);
  if (!match) return '';
  return `<div class="exhibition-menu-shell" style="background:#FAF6EE;color:#1E1B18;">${match[1]}`;
}

async function inlineImages(fragment) {
  // Replace Next.js /_next/image?url=...&w=...&q=... or direct /images/... references
  const imgRegex = /src="([^"]+)"/g;
  const matches = [...fragment.matchAll(imgRegex)];
  let result = fragment;
  for (const m of matches) {
    const rawSrc = m[1];
    let targetRel = null;
    if (rawSrc.startsWith('/_next/image')) {
      const urlMatch = rawSrc.match(/url=([^&]+)/);
      if (urlMatch) {
        targetRel = decodeURIComponent(urlMatch[1]);
      }
    } else if (rawSrc.startsWith('/images/')) {
      targetRel = rawSrc;
    }
    if (targetRel) {
      const dataUri = await imageToDataUri(targetRel);
      if (dataUri) {
        result = result.replace(m[0], `src="${dataUri}"`);
      }
    }
  }
  // Remove srcSet so Figma uses the inlined base64 src directly
  result = result.replace(/\s+srcSet="[^"]*"/g, '');
  result = result.replace(/\s+srcset="[^"]*"/g, '');
  return result;
}

async function fetchRouteFragment(route) {
  const res = await fetch(`${BASE_URL}${route}`);
  const html = await res.text();
  return extractMainAndHeader(html);
}

async function buildDesignSystemArtboard() {
  const elevUri = await imageToDataUri('/images/illustrations/tower-elevation-charcoal.webp');
  const riverUri = await imageToDataUri('/images/illustrations/braj-river-sandstone.webp');
  const logoUri = await imageToDataUri('/images/vht-logo-light.png');

  const swatches = [
    ['Alabaster', '#FAF6EE', '#1E1B18'],
    ['Sandstone Cream', '#F1E8D8', '#1E1B18'],
    ['Chunar Ochre', '#E6D6BC', '#1E1B18'],
    ['Gerua Sandstone', '#9E3D26', '#FAF6EE'],
    ['Kumkum Ink', '#7B291B', '#FAF6EE'],
    ['Temple Brass', '#B58238', '#FAF6EE'],
    ['Peacock Indigo', '#1F4E5B', '#FAF6EE'],
    ['Charcoal Ink', '#1E1B18', '#FAF6EE'],
    ['Stone Slate', '#594F45', '#FAF6EE'],
  ]
    .map(
      ([name, hex, fg]) => `
      <div style="border:1px solid rgba(158,61,38,0.28);background:${hex};color:${fg};padding:20px;display:flex;flex-direction:column;justify-content:space-between;height:132px;">
        <span style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;">${hex}</span>
        <span style="font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:600;">${name}</span>
      </div>`
    )
    .join('');

  return `
  <div class="figma-artboard" style="width:1440px;background:#FAF6EE;color:#1E1B18;padding:64px;font-family:'Manrope',sans-serif;">
    <div style="border-bottom:1px solid rgba(158,61,38,0.28);padding-bottom:28px;margin-bottom:44px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <div style="font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:0.16em;color:#9E3D26;margin-bottom:10px;">00 / DESIGN SYSTEM · LIGHT INDIAN ARCHITECTURAL EDITION</div>
        <h1 style="font-family:'Space Grotesk',sans-serif;font-size:52px;font-weight:700;line-height:0.98;margin:0;">MONUMENT OF LIVING HERITAGE</h1>
      </div>
      <div style="display:flex;align-items:center;gap:14px;">
        <img src="${logoUri}" alt="VHT Emblem" style="width:42px;height:42px;object-fit:contain;" />
        <span style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#594F45;letter-spacing:0.14em;">VRINDAVAN HERITAGE TOWER</span>
      </div>
    </div>

    <div style="margin-bottom:48px;">
      <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.16em;color:#9E3D26;margin-bottom:18px;">01 · INDIAN ARCHITECTURAL COLOUR SYSTEM</div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;">${swatches}</div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-bottom:48px;border-top:1px solid rgba(158,61,38,0.25);padding-top:36px;">
      <div>
        <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.16em;color:#9E3D26;margin-bottom:16px;">02 · TYPOGRAPHY HIERARCHY</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:64px;font-weight:700;line-height:0.95;margin-bottom:14px;">Space Grotesk Display</div>
        <div style="font-family:'Manrope',sans-serif;font-size:18px;color:#594F45;line-height:1.6;margin-bottom:14px;">Manrope Body — Monumental scale expressed through contemporary architectural proportion and living cultural memory.</div>
        <div style="font-family:'IBM Plex Mono',monospace;font-size:13px;letter-spacing:0.14em;color:#9E3D26;margin-bottom:14px;">IBM PLEX MONO · 01 / CHAPTER METADATA · 700 FT PROPOSED</div>
        <div style="font-family:'Tiro Devanagari Hindi',serif;font-size:28px;color:#FAF6EE;background:#9E3D26;padding:12px 18px;display:inline-block;">ब्रज की जीवंत परंपरा · वृन्दावन</div>
      </div>

      <div style="border:1px solid #9E3D26;padding:24px;background:#F1E8D8;">
        <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.16em;color:#9E3D26;margin-bottom:16px;">03 · ARCHITECTURAL ILLUSTRATIONS & MOTIFS</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;">
          <img src="${elevUri}" alt="Elevation Plate" style="width:100%;max-height:220px;object-fit:contain;" />
          <div style="background:#FAF6EE;padding:14px;border:1px solid rgba(158,61,38,0.25);">
            <img src="${riverUri}" alt="Braj Riverfront Panorama" style="width:100%;height:auto;" />
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

async function run() {
  const globalsCss = await fs.readFile(path.resolve('src/app/globals.css'), 'utf8');
  const editorialCss = await fs.readFile(path.resolve('src/app/editorial.css'), 'utf8');
  const cleanCss = `${globalsCss.replace('@import "tailwindcss";', '')}\n${editorialCss}\n.arch-reveal-item { opacity: 1 !important; transform: none !important; }\n.site-header { position: relative !important; }`;

  const homeHtmlRes = await fetch(`${BASE_URL}/`);
  const homeRawHtml = await homeHtmlRes.text();
  const homeParts = extractMainAndHeader(homeRawHtml);
  const menuMarkup = extractMenuMarkup(homeRawHtml);

  const designSystemBoard = await buildDesignSystemArtboard();
  const menuBoard = `<div class="figma-artboard" style="width:1440px;background:#FAF6EE;color:#1E1B18;">${menuMarkup}</div>`;
  const desktopHomeBoard = `<div class="figma-artboard" style="width:1440px;background:#FAF6EE;color:#1E1B18;">${homeParts.header}${homeParts.main}${homeParts.footer}</div>`;
  const mobileHomeBoard = `<div class="figma-artboard" style="width:390px;background:#FAF6EE;color:#1E1B18;overflow:hidden;">${homeParts.header}${homeParts.main}${homeParts.footer}</div>`;

  const internalRoutes = [
    ['/about', '04 — About'],
    ['/vision', '05 — Vision'],
    ['/architecture', '06 — Architecture'],
    ['/heritage', '07 — Living Heritage'],
    ['/campus', '08 — Campus & Masterplan'],
    ['/experiences', '09 — Experiences'],
    ['/exhibitions', '10 — Exhibitions'],
    ['/hospitality', '11 — Hospitality'],
    ['/gallery', '12 — The Archive'],
    ['/development', '13 — Development'],
    ['/contact', '14 — Contact'],
  ];

  const internalBoards = [];
  for (const [route] of internalRoutes) {
    const parts = await fetchRouteFragment(route);
    internalBoards.push(
      `<div class="figma-artboard" style="width:1440px;background:#FAF6EE;color:#1E1B18;">${parts.header}${parts.main}${parts.footer}</div>`
    );
  }

  let fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&family=Tiro+Devanagari+Hindi&display=swap');
  :root {
    --font-display: 'Space Grotesk', sans-serif;
    --font-body: 'Manrope', sans-serif;
    --font-mono: 'IBM Plex Mono', monospace;
    --font-devanagari: 'Tiro Devanagari Hindi', serif;
  }
  body { margin: 0; background: #0a0c0b; display: flex; flex-direction: column; gap: 80px; }
  ${cleanCss}
</style>
</head>
<body>
${designSystemBoard}
${menuBoard}
${desktopHomeBoard}
${mobileHomeBoard}
${internalBoards.join('\n')}
</body>
</html>`;

  fullHtml = await inlineImages(fullHtml);
  const sizeMb = (Buffer.byteLength(fullHtml, 'utf8') / (1024 * 1024)).toFixed(2);
  console.log(`Prepared Figma export HTML (${sizeMb} MB); posting to Figma...`);

  const postRes = await fetch(SUBMIT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/html' },
    body: fullHtml,
  });

  const text = await postRes.text();
  console.log(`Figma response (${postRes.status}):`, text);
  if (!postRes.ok) process.exit(1);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
