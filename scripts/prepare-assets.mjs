import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const assetsRoot = path.resolve('../VHT_Asset_Downloader/Vrindavan_Heritage_Tower_Assets');
const fallbackAssetsRoot = path.resolve('D:/VHT concept 2/VHT_Asset_Downloader/Vrindavan_Heritage_Tower_Assets');
const illustrationsRoot = path.resolve('../illustrations/originals');
const outDir = path.resolve('public/images');
const outIllusDir = path.resolve('public/images/illustrations');
const outDrawingsDir = path.resolve('public/images/drawings');

async function resolveAssetSource() {
  try {
    await fs.access(assetsRoot);
    return assetsRoot;
  } catch {
    return fallbackAssetsRoot;
  }
}

/**
 * Converts a white-paper architectural drawing or engraving into a crisp,
 * trimmed, alpha-transparent ink derivative for light sandstone/alabaster canvases.
 */
async function createTransparentEngraving(inputPath, outputPath, rgb, opts = {}) {
  const { maxWidth = 1400, threshold = 240, gamma = 1.25, trim = true, cropBottomPct = 0 } = opts;
  let pipeline = sharp(inputPath);
  const meta = await pipeline.metadata();
  if (cropBottomPct > 0 && meta.width && meta.height) {
    pipeline = pipeline.extract({
      left: 0,
      top: 0,
      width: meta.width,
      height: Math.round(meta.height * (1 - cropBottomPct)),
    });
  }
  pipeline = pipeline.ensureAlpha();
  if (meta.width && meta.width > maxWidth) {
    pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
  }
  const { data, info } = await pipeline.raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const aOrig = data[i + 3] / 255;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const rawDensity = Math.max(0, Math.min(1, (threshold - lum) / threshold));
    const alpha = Math.pow(rawDensity, 1 / gamma) * aOrig;
    out[i] = rgb[0];
    out[i + 1] = rgb[1];
    out[i + 2] = rgb[2];
    out[i + 3] = Math.round(alpha * 255);
  }

  let img = sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });

  if (trim) {
    img = img.trim({ threshold: 5 });
  }

  await img.webp({ quality: 92, alphaQuality: 95 }).toFile(outputPath);
}

/**
 * Extracts a crisp terracotta/sandstone circular emblem for light canvases.
 */
async function createLightThemeLogoMark(inputPath, outputPath) {
  const origMeta = await sharp(inputPath).metadata();
  const cropHeight = Math.round((origMeta.height || 112) * 0.72);
  const { data, info } = await sharp(inputPath)
    .extract({
      left: 0,
      top: 0,
      width: origMeta.width || 98,
      height: cropHeight,
    })
    .resize({ width: 160, height: 160, fit: 'inside' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (a < 20) {
      out[i] = 0;
      out[i + 1] = 0;
      out[i + 2] = 0;
      out[i + 3] = 0;
    } else if (lum > 180) {
      // Tower silhouette -> warm alabaster (#FAF6EE)
      out[i] = 250;
      out[i + 1] = 246;
      out[i + 2] = 238;
      out[i + 3] = a;
    } else {
      // Circle backing -> Gerua Red Sandstone (#9E3D26)
      out[i] = 158;
      out[i + 1] = 61;
      out[i + 2] = 38;
      out[i + 3] = a;
    }
  }

  await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .trim({ threshold: 4 })
    .png()
    .toFile(outputPath);
}

async function run() {
  const src = await resolveAssetSource();
  await fs.mkdir(outDir, { recursive: true });
  await fs.mkdir(outIllusDir, { recursive: true });
  await fs.mkdir(outDrawingsDir, { recursive: true });

  const photos = [
    ['Tower_Renders/Illuminated Temple Complex by Night.png', 'vht-hero-night.webp', 1600, 88],
    ['Tower_Renders/Untitled_design_(1).jpg', 'vht-night-aerial.webp', 1600, 88],
    ['Skyscraper/temple-image2.jpg', 'vht-night-portrait.webp', 1200, 88],
    ['Tower_Renders/share_img_new.jpg', 'tower-day.webp', 1400, 90],
    ['Tower_Renders/archi_small-img.jpg', 'campus-day.webp', 1000, 88],
    ['Milestones/milestoneimg3.jpg', 'campus-aerial-day.webp', 1200, 88],
    ['Tower_Renders/Ammenities.jpg', 'tower-dusk.webp', 1000, 88],
    ['Accommodation/ban15.jpg', 'guest-exterior.webp', 1595, 86],
    ['Accommodation/ban25.jpg', 'guest-garden.webp', 1595, 86],
    ['Accommodation/guest_img_5.jpg', 'guest-room.webp', 640, 88],
    ['Accommodation/img1.jpg', 'guest-row.webp', 800, 86],
    ['Education/110.jpg', 'culture-dance.webp', 1080, 86],
    ['Homepage/20250610_105354.jpg', 'culture-learning.webp', 1600, 86],
    ['Education/cul_g3.jpg', 'culture-group.webp', 800, 86],
    ['Homepage/Ashtakala-Aaradhana.jpg', 'culture-ashtakala.webp', 900, 86],
    ['Homepage/Hariyali_Teej.jpg', 'braj-water.webp', 1200, 86],
    ['Biodiversity/18.jpg', 'landscape.webp', 1080, 86],
    ['Biodiversity/103.jpg', 'forest.webp', 1080, 86],
    ['Biodiversity/63.jpg', 'butterfly.webp', 1080, 86],
    ['Biodiversity/134.jpg', 'grove.webp', 1080, 86],
    ['Architecture/prabhupada.png', 'prabhupada.webp', 720, 88],
    ['Milestones/i1.jpg', 'old-temple.webp', 800, 86],
    ['Milestones/i6.jpg', 'temple-night.webp', 800, 86],
    ['Homepage/braj-scriptures.jpg', 'gita-books.webp', 800, 86],
    ['Homepage/gaushala.jpg', 'cow-care.webp', 900, 86],
    ['Homepage/community-empowerment.jpg', 'community.webp', 800, 86],
    ['Exhibitions/performing-arts.jpg', 'performing-arts.webp', 900, 86],
    ['Exhibitions/bhagvat-gita-museum.jpg', 'gita-museum-concept.webp', 900, 86],
    ['Exhibitions/convention-center.jpg', 'convention-concept.webp', 900, 86],
    ['Architecture/a161.jpg', 'concept-study.webp', 600, 88],
  ];

  for (const [rel, target, width, quality] of photos) {
    await sharp(path.join(src, rel))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(path.join(outDir, target));
  }

  await sharp(path.join(src, 'Architecture/archi_img_two.png'))
    .webp({ quality: 90 })
    .toFile(path.join(outDir, 'braj-temple-inspirations.webp'));

  // Primary high-res tower elevation plates in Charcoal Ink (#1E1B18) and Sandstone Red (#9E3D26)
  await createTransparentEngraving(
    path.join(src, 'Architectural_Drawings/holy-2.png'),
    path.join(outIllusDir, 'tower-elevation-charcoal.webp'),
    [30, 27, 24],
    { maxWidth: 1400, threshold: 238, gamma: 1.3 }
  );

  await createTransparentEngraving(
    path.join(src, 'Architectural_Drawings/holy-2.png'),
    path.join(outIllusDir, 'tower-elevation-terracotta.webp'),
    [158, 61, 38],
    { maxWidth: 1400, threshold: 238, gamma: 1.3 }
  );

  await createTransparentEngraving(
    path.join(src, 'Architectural_Drawings/holy-2.png'),
    path.join(outIllusDir, 'tower-elevation-alabaster.webp'),
    [250, 246, 238],
    { maxWidth: 1200, threshold: 238, gamma: 1.3 }
  );

  // Historic temple architectural engravings in Deep Vermilion (#7B291B) and Charcoal (#2E2722)
  await createTransparentEngraving(
    path.join(src, 'Architectural_Drawings/temple-1-left.jpg'),
    path.join(outIllusDir, 'govindji-sandstone.webp'),
    [123, 41, 27],
    { maxWidth: 900, threshold: 245, gamma: 1.55 }
  );

  await createTransparentEngraving(
    path.join(src, 'Architectural_Drawings/temple-1-right.jpg'),
    path.join(outIllusDir, 'madanmohan-sandstone.webp'),
    [123, 41, 27],
    { maxWidth: 900, threshold: 245, gamma: 1.55 }
  );

  // Braj riverfront panoramic engravings for light & terracotta bands
  await createTransparentEngraving(
    path.join(illustrationsRoot, 'braj-river-engraving.png'),
    path.join(outIllusDir, 'braj-river-sandstone.webp'),
    [123, 41, 27],
    { maxWidth: 2200, threshold: 246, gamma: 1.35 }
  );

  await createTransparentEngraving(
    path.join(illustrationsRoot, 'braj-river-engraving.png'),
    path.join(outIllusDir, 'braj-river-charcoal.webp'),
    [34, 29, 25],
    { maxWidth: 2200, threshold: 246, gamma: 1.3 }
  );

  await createTransparentEngraving(
    path.join(illustrationsRoot, 'braj-river-engraving.png'),
    path.join(outIllusDir, 'braj-river-alabaster.webp'),
    [250, 246, 238],
    { maxWidth: 2200, threshold: 246, gamma: 1.35 }
  );

  // ALL 17 architectural concept drawings from Architectural_Drawings & Architecture folders
  const architecturalStudies = [
    ['Architectural_Drawings/a18.jpg', 'study-a18.webp', [42, 36, 32], 0],
    ['Architectural_Drawings/a21.jpg', 'study-a21.webp', [123, 41, 27], 0],
    ['Architectural_Drawings/a31.jpg', 'study-a31.webp', [42, 36, 32], 0],
    ['Architectural_Drawings/a41.jpg', 'study-a41.webp', [31, 78, 91], 0], // Peacock Mineral Indigo
    ['Architectural_Drawings/a52.jpg', 'study-a52.webp', [42, 36, 32], 0],
    ['Architectural_Drawings/a6.jpg', 'study-a6.webp', [158, 61, 38], 0],
    ['Architectural_Drawings/a71.jpg', 'study-a71.webp', [42, 36, 32], 0],
    ['Architectural_Drawings/a81.jpg', 'study-a81.webp', [42, 36, 32], 0],
    ['Architectural_Drawings/a91.jpg', 'study-a91.webp', [123, 41, 27], 0],
    ['Architectural_Drawings/a101.jpg', 'study-a101.webp', [42, 36, 32], 0],
    ['Architecture/a111.jpg', 'study-a111.webp', [31, 78, 91], 0],
    ['Architecture/a121.jpg', 'study-a121.webp', [42, 36, 32], 0],
    ['Architecture/a131.jpg', 'study-a131.webp', [158, 61, 38], 0],
    ['Architecture/a141.jpg', 'study-a141.webp', [42, 36, 32], 0],
    ['Architecture/a151.jpg', 'study-a151.webp', [42, 36, 32], 0],
    ['Architecture/a161.jpg', 'study-a161.webp', [123, 41, 27], 0],
    ['Architecture/a172.jpg', 'study-a172.webp', [30, 27, 24], 0.22], // crop "FINAL VERSION" bottom caption
  ];

  for (const [rel, outName, rgb, cropBottomPct] of architecturalStudies) {
    await createTransparentEngraving(
      path.join(src, rel),
      path.join(outDrawingsDir, outName),
      rgb,
      { maxWidth: 800, threshold: 235, gamma: 1.4, cropBottomPct }
    );
  }

  await createLightThemeLogoMark(path.join(src, 'Logos/logo.png'), path.join(outDir, 'vht-logo-light.png'));

  // Exact Hero Reference Layers (1672x941 locked coordinate space so text sits behind tower cutout)
  const heroBgSrc = path.join(src, 'Ornate Temple Pavilion at Twilight.png');
  const heroFgSrc = path.join(src, 'Ornate Vrindavan Marble Temple Tower.png');

  await sharp(heroBgSrc)
    .webp({ quality: 92 })
    .toFile(path.join(outDir, 'hero-pavilion-backdrop.webp'));

  const fgAligned = await sharp(heroFgSrc)
    .trim({ threshold: 5 })
    .resize({ height: 624 })
    .toBuffer();

  await sharp({
    create: {
      width: 1672,
      height: 941,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fgAligned, left: 612, top: 208 }])
    .webp({ quality: 92, alphaQuality: 96 })
    .toFile(path.join(outDir, 'hero-tower-overlay.webp'));

  // Vrindavan Temple at Twilight (portrait + seamless 16:9 widescreen sky/water extension)
  const twilightSrc = path.join(src, 'Vrindavan Temple at Twilight.png');
  await sharp(twilightSrc)
    .resize({ width: 941, height: 1672 })
    .webp({ quality: 92 })
    .toFile(path.join(outDir, 'vrindavan-twilight-portrait.webp'));

  // Build seamless 2972x1672 widescreen frame at FULL native 1672px height so 2x scroll zoom stays razor-sharp
  const targetH = 1672;
  const targetW = 2972;
  const centerImgBuf = await sharp(twilightSrc)
    .resize({ width: 941, height: targetH })
    .toBuffer({ resolveWithObject: true });
  const cW = centerImgBuf.info.width; // 941px
  const centerLeft = Math.floor((targetW - cW) / 2);

  // Take ONLY the outer 100px sky/tree/water strip (never touching the tower!) and mirror-stretch smoothly
  const stripW = 100;
  const extW = centerLeft + 140;
  const leftMirror = await sharp(centerImgBuf.data)
    .extract({ left: 0, top: 0, width: stripW, height: targetH })
    .flop()
    .resize(extW, targetH, { fit: 'fill' })
    .blur(28)
    .toBuffer();

  const rightMirror = await sharp(centerImgBuf.data)
    .extract({ left: cW - stripW, top: 0, width: stripW, height: targetH })
    .flop()
    .resize(extW, targetH, { fit: 'fill' })
    .blur(28)
    .toBuffer();

  // Smooth cosine feather across 96px on both left & right outer sky/water edges
  const featheredCenter = await sharp(centerImgBuf.data)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const fc = featheredCenter.data;
  const fadePx = 96;
  for (let y = 0; y < targetH; y++) {
    for (let x = 0; x < cW; x++) {
      let t = 1;
      if (x < fadePx) t = 0.5 - 0.5 * Math.cos((Math.PI * x) / fadePx);
      else if (x > cW - fadePx) t = 0.5 - 0.5 * Math.cos((Math.PI * (cW - 1 - x)) / fadePx);
      fc[(y * cW + x) * 4 + 3] = Math.round(t * 255);
    }
  }
  const centerPng = await sharp(fc, {
    raw: { width: cW, height: targetH, channels: 4 },
  })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: targetW,
      height: targetH,
      channels: 3,
      background: { r: 22, g: 51, b: 95 },
    },
  })
    .composite([
      { input: leftMirror, left: 0, top: 0 },
      { input: rightMirror, left: targetW - extW, top: 0 },
      { input: centerPng, left: centerLeft, top: 0 },
    ])
    .webp({ quality: 92 })
    .toFile(path.join(outDir, 'vrindavan-twilight-wide.webp'));

  console.log(`Prepared ${photos.length} photos, 8 heritage plates, ${architecturalStudies.length} architectural drawings, hero & twilight layers, and light sandstone logo.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
