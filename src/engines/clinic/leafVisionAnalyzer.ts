/**
 * CANVAS LEAF ANALYZER & IMAGE QUALITY GATE (~5KB, 0MB model download, <30ms)
 * Pure client-side computer vision pre-screening on clean (unwatermarked) leaf images:
 * 1. Image Quality Gate: Laplacian blur variance, luminance exposure, foliage presence.
 * 2. HSV Color & Lesion Telemetry: chlorosis (yellow), necrosis (brown/black),
 *    white powdery/cottony patches, rust orange pustules, fine stippling density, edge scorch.
 */

import type {
  DiseaseCategory,
  LeafVisualAnalysis,
  LeafVisualMetrics,
} from '../../features/clinic/types.ts';

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta > 1e-5) {
    if (max === rn) {
      h = 60 * (((gn - bn) / delta) % 6);
    } else if (max === gn) {
      h = 60 * ((bn - rn) / delta + 2);
    } else {
      h = 60 * ((rn - gn) / delta + 4);
    }
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : delta / max;
  const v = max;
  return [h, s, v];
}

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

function round3(val: number): number {
  return Math.round(val * 1000) / 1000;
}

interface SingleImageAnalysis {
  blurScore: number;
  brightness: number;
  foliageRatio: number;
  metrics: LeafVisualMetrics;
}

function analyzePixelBuffer(
  data: Uint8ClampedArray,
  width: number,
  height: number
): SingleImageAnalysis {
  const totalPixels = width * height;
  const gray = new Float32Array(totalPixels);
  const isFoliageMask = new Uint8Array(totalPixels);

  let luminanceSum = 0;
  let foliagePixels = 0;
  let chlorosisPixels = 0;
  let necrosisPixels = 0;
  let whitePatchPixels = 0;
  let rustOrangePixels = 0;
  let edgeScorchPixels = 0;
  let edgeFoliagePixels = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      gray[idx] = lum;
      luminanceSum += lum;

      const [h, s, v] = rgbToHsv(r, g, b);

      // Healthy green leaf
      const isGreen = h >= 62 && h <= 165 && s >= 0.16 && v >= 0.14 && v <= 0.96;
      // Yellow / chlorotic leaf
      const isYellow = h >= 36 && h < 62 && s >= 0.22 && v >= 0.30;
      // Rust / orange pustule
      const isRust = h >= 14 && h < 36 && s >= 0.38 && v >= 0.28 && v <= 0.85;
      // Brown / dark necrotic spot
      const isNecrotic =
        (h >= 8 && h < 42 && s >= 0.18 && v >= 0.08 && v < 0.42) ||
        (s < 0.25 && v >= 0.05 && v < 0.19);
      // Powdery white / cottony wax / bleached patch
      const isWhitePatch = s <= 0.14 && v >= 0.78;

      if (isGreen || isYellow || isRust || isNecrotic) {
        foliagePixels++;
        isFoliageMask[idx] = 1;
        if (isYellow) chlorosisPixels++;
        if (isRust) rustOrangePixels++;
        if (isNecrotic) necrosisPixels++;
      } else if (isWhitePatch) {
        // Count white patch only if inside central 75% frame (avoid bright sky borders)
        if (
          x > width * 0.12 &&
          x < width * 0.88 &&
          y > height * 0.12 &&
          y < height * 0.88
        ) {
          whitePatchPixels++;
        }
      }
    }
  }

  // Pass 2: Laplacian variance for blur + fine stippling & edge scorch detection
  let lapSum = 0;
  let lapSqSum = 0;
  let lapCount = 0;
  let stippleHits = 0;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      const lap =
        gray[idx - width] +
        gray[idx + width] +
        gray[idx - 1] +
        gray[idx + 1] -
        4 * gray[idx];
      lapSum += lap;
      lapSqSum += lap * lap;
      lapCount++;

      if (isFoliageMask[idx] === 1) {
        // Check if pixel is near foliage boundary (marginal scorch)
        const nearBoundary =
          isFoliageMask[idx - 1] === 0 ||
          isFoliageMask[idx + 1] === 0 ||
          isFoliageMask[idx - width] === 0 ||
          isFoliageMask[idx + width] === 0;
        if (nearBoundary) {
          edgeFoliagePixels++;
          const p = idx * 4;
          const [h, s, v] = rgbToHsv(data[p], data[p + 1], data[p + 2]);
          if ((h >= 10 && h < 52 && s >= 0.20 && v < 0.62) || (s < 0.25 && v < 0.22)) {
            edgeScorchPixels++;
          }
        }

        // High-frequency bright pinpoint stippling (spider mites / thrips)
        if (lap < -32 && gray[idx] > 115) {
          stippleHits++;
        }
      }
    }
  }

  const lapMean = lapCount > 0 ? lapSum / lapCount : 0;
  const lapVariance = lapCount > 0 ? Math.max(0, lapSqSum / lapCount - lapMean * lapMean) : 0;
  const brightness = totalPixels > 0 ? luminanceSum / totalPixels : 128;
  const foliageRatio = totalPixels > 0 ? foliagePixels / totalPixels : 0;
  const denom = Math.max(1, foliagePixels);

  return {
    blurScore: Math.round(lapVariance),
    brightness: Math.round(brightness),
    foliageRatio: round3(foliageRatio),
    metrics: {
      chlorosisRatio: round3(clamp01(chlorosisPixels / denom)),
      necrosisRatio: round3(clamp01(necrosisPixels / denom)),
      whitePatchRatio: round3(clamp01(whitePatchPixels / Math.max(1, foliagePixels + whitePatchPixels))),
      rustOrangeRatio: round3(clamp01(rustOrangePixels / denom)),
      stippleDensity: round3(clamp01((stippleHits / denom) * 4)),
      edgeScorchRatio: round3(clamp01(edgeScorchPixels / Math.max(1, edgeFoliagePixels))),
    },
  };
}

function loadFileToCanvasMetrics(file: File): Promise<SingleImageAnalysis | null> {
  if (typeof document === 'undefined' || typeof FileReader === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        const targetSize = 256;
        const scale = Math.min(1, targetSize / Math.max(img.width, img.height));
        const width = Math.max(32, Math.round(img.width * scale));
        const height = Math.max(32, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          const imgData = ctx.getImageData(0, 0, width, height);
          resolve(analyzePixelBuffer(imgData.data, width, height));
        } catch {
          resolve(null);
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Analyze 1..3 clean leaf images in the browser (<30ms) and aggregate metrics.
 */
export async function analyzeLeafImages(files: File[]): Promise<LeafVisualAnalysis | undefined> {
  if (!files || files.length === 0) return undefined;
  const results = (
    await Promise.all(files.slice(0, 3).map((f) => loadFileToCanvasMetrics(f)))
  ).filter((r): r is SingleImageAnalysis => r !== null);

  if (results.length === 0) return undefined;

  // Use best sharpness and max-pooled lesion ratios across angles
  const bestBlur = Math.max(...results.map((r) => r.blurScore));
  const avgBrightness = Math.round(
    results.reduce((acc, r) => acc + r.brightness, 0) / results.length
  );
  const maxFoliage = Math.max(...results.map((r) => r.foliageRatio));

  const metrics: LeafVisualMetrics = {
    chlorosisRatio: Math.max(...results.map((r) => r.metrics.chlorosisRatio)),
    necrosisRatio: Math.max(...results.map((r) => r.metrics.necrosisRatio)),
    whitePatchRatio: Math.max(...results.map((r) => r.metrics.whitePatchRatio)),
    rustOrangeRatio: Math.max(...results.map((r) => r.metrics.rustOrangeRatio)),
    stippleDensity: Math.max(...results.map((r) => r.metrics.stippleDensity)),
    edgeScorchRatio: Math.max(...results.map((r) => r.metrics.edgeScorchRatio)),
  };

  const isBlurry = bestBlur < 55;
  const isTooDark = avgBrightness < 48;
  const isOverexposed = avgBrightness > 224;
  const isLikelyPlant = maxFoliage >= 0.08;

  const qualityFlags: string[] = [];
  if (isBlurry) qualityFlags.push('blurry');
  else qualityFlags.push('sharp');

  if (isTooDark) qualityFlags.push('too_dark');
  else if (isOverexposed) qualityFlags.push('overexposed');
  else qualityFlags.push('good_lighting');

  if (!isLikelyPlant) qualityFlags.push('low_foliage_signal');
  else qualityFlags.push('foliage_detected');

  let qualityScore = 1.0;
  if (isBlurry) qualityScore -= 0.35;
  if (isTooDark || isOverexposed) qualityScore -= 0.25;
  if (!isLikelyPlant) qualityScore -= 0.35;
  qualityScore = round3(clamp01(qualityScore));

  return {
    photoCount: results.length,
    blurScore: bestBlur,
    brightness: avgBrightness,
    foliageRatio: round3(maxFoliage),
    isBlurry,
    isTooDark,
    isOverexposed,
    isLikelyPlant,
    qualityScore,
    qualityFlags,
    metrics,
  };
}

/**
 * Pure scoring helper: compute visual alignment score (0..1) for a disease
 * given Canvas HSV/Lab lesion telemetry. Works in both Browser and Node tests.
 */
export function scoreVisualFitForDisease(
  diseaseId: string,
  category: DiseaseCategory,
  analysis?: LeafVisualAnalysis
): { score: number; matchedVisualClues: string[] } {
  if (!analysis || !analysis.isLikelyPlant) {
    return { score: 0, matchedVisualClues: [] };
  }

  const m = analysis.metrics;
  let score = 0;
  const clues: string[] = [];

  // Disease-specific visual color signatures
  if (diseaseId === 'powdery_mildew' || diseaseId === 'mealybug' || diseaseId === 'whitefly') {
    if (m.whitePatchRatio >= 0.08) {
      score += Math.min(0.75, m.whitePatchRatio * 3.0);
      clues.push('visual:white_patch');
    }
  }

  if (diseaseId === 'rust_fungus') {
    if (m.rustOrangeRatio >= 0.04) {
      score += Math.min(0.85, m.rustOrangeRatio * 5.0);
      clues.push('visual:rust_orange');
    }
  }

  if (diseaseId === 'spider_mites' || diseaseId === 'thrips') {
    if (m.stippleDensity >= 0.14) {
      score += Math.min(0.72, m.stippleDensity * 1.4);
      clues.push('visual:fine_stippling');
    }
    if (m.chlorosisRatio >= 0.12) {
      score += 0.18;
      clues.push('visual:chlorosis');
    }
  }

  if (
    diseaseId === 'black_spot_rose' ||
    diseaseId === 'anthracnose' ||
    diseaseId === 'bacterial_leaf_spot' ||
    diseaseId === 'sooty_mold' ||
    diseaseId === 'calcium_blossom_end_rot'
  ) {
    if (m.necrosisRatio >= 0.06) {
      score += Math.min(0.75, m.necrosisRatio * 2.8);
      clues.push('visual:dark_necrosis');
    }
  }

  if (
    diseaseId === 'iron_magnesium_chlorosis' ||
    diseaseId === 'nitrogen_deficiency' ||
    diseaseId === 'root_rot' ||
    diseaseId === 'leaf_curl_virus' ||
    diseaseId === 'citrus_greening'
  ) {
    if (m.chlorosisRatio >= 0.15) {
      score += Math.min(0.78, m.chlorosisRatio * 1.8);
      clues.push('visual:chlorosis');
    }
  }

  if (
    diseaseId === 'sunburn_heat_stress' ||
    diseaseId === 'fertilizer_burn' ||
    diseaseId === 'underwatering' ||
    diseaseId === 'potassium_deficiency'
  ) {
    if (m.edgeScorchRatio >= 0.16) {
      score += Math.min(0.75, m.edgeScorchRatio * 1.6);
      clues.push('visual:edge_scorch');
    }
    if (diseaseId === 'sunburn_heat_stress' && m.whitePatchRatio >= 0.08) {
      score += 0.22;
      clues.push('visual:bleached_patch');
    }
  }

  // Category-level fallback alignment
  if (score === 0) {
    if (category === 'nutrient' && m.chlorosisRatio >= 0.18) {
      score = Math.min(0.45, m.chlorosisRatio * 1.1);
      clues.push('visual:general_yellowing');
    } else if (category === 'fungal' && (m.necrosisRatio >= 0.08 || m.whitePatchRatio >= 0.1)) {
      score = Math.min(0.45, Math.max(m.necrosisRatio, m.whitePatchRatio) * 1.5);
      clues.push('visual:fungal_lesion');
    } else if (category === 'environmental' && m.edgeScorchRatio >= 0.2) {
      score = Math.min(0.45, m.edgeScorchRatio * 1.1);
      clues.push('visual:stress_margin');
    }
  }

  // Scale down by image quality score so blurry/dark images never dominate
  const calibrated = round3(clamp01(score * (0.4 + 0.6 * analysis.qualityScore)));
  return { score: calibrated, matchedVisualClues: clues };
}
