import fs from "fs";

const W = 941;
const H = 1672;
const NW = 1200;
const PAD = Math.floor((NW - W) / 2); // 129

const src = fs.readFileSync(
  "c:/Users/Jebril/my-video/projects/personal-brand-intro/analysis/sil.rgba",
);
const out = Buffer.alloc(NW * H * 4, 0);

// Copy original image centered into NW x H
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const si = (y * W + x) * 4;
    const di = (y * NW + (x + PAD)) * 4;
    out[di] = src[si];
    out[di + 1] = src[si + 1];
    out[di + 2] = src[si + 2];
    out[di + 3] = src[si + 3];
  }
}

// Find original top Y for each column in [0..W-1]
const origTop = new Int32Array(W).fill(H);
for (let x = 0; x < W; x++) {
  for (let y = 0; y < H; y++) {
    if (src[(y * W + x) * 4 + 3] > 128) {
      origTop[x] = y;
      break;
    }
  }
}

// Sample the subtle rim color profile just inside the shoulder edge at x=80 and x=860
const sampleRim = (sx) => {
  const ty = origTop[sx];
  const prof = [];
  for (let dy = 0; dy < 16; dy++) {
    const i = ((ty + dy) * W + sx) * 4;
    prof.push([src[i], src[i + 1], src[i + 2]]);
  }
  return prof;
};
const leftRim = sampleRim(80);
const rightRim = sampleRim(860);

// Cubic bezier evaluator
const cubic = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

// Build natural outer shoulder -> deltoid -> upper arm X boundary for y >= startY
// Left side starts smoothly from x_orig = 25 (in new coords: PAD + 25 = 154)
// Right side starts smoothly from x_orig = 915 (in new coords: PAD + 915 = 1044)
const buildArmBoundary = (startX, startY, dir) => {
  // Match the exact ~0.47 shoulder slope at (startX, startY) for a C1-continuous transition
  // P1 lies along the exact tangent vector (dir * 44, +21)
  const pts = [];
  const p0 = [startX, startY];
  const p1 = [startX + dir * 44, startY + 21];
  const p2 = [startX + dir * 82, startY + 66];
  const p3 = [startX + dir * 84, startY + 150];

  for (let i = 0; i <= 400; i++) {
    pts.push(cubic(p0, p1, p2, p3, i / 400));
  }

  // Natural upper arm / torso contour tapering gently inward toward bottom
  const q0 = p3;
  const q1 = [startX + dir * 85, startY + 265];
  const q2 = [startX + dir * 68, H - 180];
  const q3 = [startX + dir * 52, H - 1];
  for (let i = 1; i <= 400; i++) {
    pts.push(cubic(q0, q1, q2, q3, i / 400));
  }

  // Convert polyline to boundary X per integer row y
  const boundX = new Float32Array(H).fill(NaN);
  for (let y = Math.ceil(startY); y < H; y++) {
    // find segment spanning y
    for (let k = 0; k < pts.length - 1; k++) {
      const y0 = pts[k][1];
      const y1 = pts[k + 1][1];
      if (y >= y0 && y <= y1 && y1 > y0) {
        const t = (y - y0) / (y1 - y0);
        boundX[y] = pts[k][0] + t * (pts[k + 1][0] - pts[k][0]);
        break;
      }
    }
  }
  return boundX;
};

const lx0 = 25;
const ly0 = origTop[lx0]; // ~1136
const rx0 = 915;
const ry0 = origTop[rx0]; // ~1128

const leftBound = buildArmBoundary(PAD + lx0, ly0, -1);
const rightBound = buildArmBoundary(PAD + rx0, ry0, +1);

// Fill natural arm shoulders outside [PAD + lx0 .. PAD + rx0] for y >= startY
const BASE_R = 4;
const BASE_G = 10;
const BASE_B = 26;

for (let y = 0; y < H; y++) {
  // Left shoulder/arm extension
  const lb = leftBound[y];
  if (!Number.isNaN(lb)) {
    const minX = Math.max(0, Math.floor(lb) - 2);
    const maxX = PAD + lx0;
    for (let x = minX; x <= maxX; x++) {
      const distIn = x - lb; // >0 inside silhouette, <0 outside
      if (distIn <= -1.0) continue;
      const alpha = distIn >= 1.0 ? 255 : Math.round(((distIn + 1.0) / 2.0) * 255);
      // Subtle fading cyan rim light on the deltoid curve, tapering softly down the arm
      const rimFade = Math.max(0, 1 - (y - ly0) / 360);
      const rimIdx = Math.min(15, Math.max(0, Math.round(distIn)));
      const [rr, rg, rb] = leftRim[rimIdx];
      const r = Math.round(BASE_R + (rr - BASE_R) * rimFade);
      const g = Math.round(BASE_G + (rg - BASE_G) * rimFade);
      const b = Math.round(BASE_B + (rb - BASE_B) * rimFade);

      const di = (y * NW + x) * 4;
      // Blend smoothly with existing original pixels near x = PAD + lx0
      if (x >= PAD && out[di + 3] > 200) continue;
      out[di] = r;
      out[di + 1] = g;
      out[di + 2] = b;
      out[di + 3] = Math.max(out[di + 3], alpha);
    }
  }

  // Right shoulder/arm extension
  const rbX = rightBound[y];
  if (!Number.isNaN(rbX)) {
    const minX = PAD + rx0;
    const maxX = Math.min(NW - 1, Math.ceil(rbX) + 2);
    for (let x = minX; x <= maxX; x++) {
      const distIn = rbX - x;
      if (distIn <= -1.0) continue;
      const alpha = distIn >= 1.0 ? 255 : Math.round(((distIn + 1.0) / 2.0) * 255);
      const rimFade = Math.max(0, 1 - (y - ry0) / 360);
      const rimIdx = Math.min(15, Math.max(0, Math.round(distIn)));
      const [rr, rg, rb] = rightRim[rimIdx];
      const r = Math.round(BASE_R + (rr - BASE_R) * rimFade);
      const g = Math.round(BASE_G + (rg - BASE_G) * rimFade);
      const b = Math.round(BASE_B + (rb - BASE_B) * rimFade);

      const di = (y * NW + x) * 4;
      if (x < PAD + W && out[di + 3] > 200) continue;
      out[di] = r;
      out[di + 1] = g;
      out[di + 2] = b;
      out[di + 3] = Math.max(out[di + 3], alpha);
    }
  }
}

// Smoothly taper bottom alpha? No, bottom reaches y=1671 cleanly and in composition extends past y=1920!
// Also check: ensure NO pixels exist outside the natural silhouette (clean 0 alpha)
fs.writeFileSync(
  "c:/Users/Jebril/my-video/projects/personal-brand-intro/analysis/sil-clean.rgba",
  out,
);
console.log("Generated clean silhouette RGBA:", NW, "x", H);
