const columns = 64;
const rows = 36;
const tau = Math.PI * 2;
const radius = 1.13;
const halfWidth = 0.39;
const glyphs = ".:;-=+*#%@";

// Sample a Möbius strip and store its surface normals for lighting.
const surface = Array.from({ length: 192 }, (_, index) => {
  const turn = (index * tau) / 192;
  const cx = Math.cos(turn);
  const cy = Math.sin(turn);
  const twistX = Math.cos(turn / 2);
  const twistZ = Math.sin(turn / 2);

  return Array.from({ length: 31 }, (_, step) => {
    const across = halfWidth * (step / 15 - 1);
    const distance = radius + across * twistX;
    const normalLength = Math.hypot(distance, across / 2);

    return {
      x: distance * cx,
      y: distance * cy,
      z: across * twistZ,
      nx: (distance * twistZ * cx - (across / 2) * cy) / normalLength,
      ny: (distance * twistZ * cy + (across / 2) * cx) / normalLength,
      nz: (-distance * twistX) / normalLength,
      rim: 0.19 * Math.pow(Math.abs(across) / halfWidth, 9),
    };
  });
}).flat();

export function drawRibbon(time: number) {
  const phase = (time * tau) / 13200;
  const roll = 0.12 + 0.51 * Math.sin(phase);
  const pitch = 0.73 + 0.21 * Math.sin(phase + 0.7);
  const yaw = -0.34 + 0.23 * Math.sin(phase - 0.25);
  const bank = -0.32 + 0.1 * Math.sin(phase + 1);
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cb = Math.cos(bank);
  const sb = Math.sin(bank);

  // Move the light into the ribbon's coordinates so the stored normals stay fixed.
  const lightX = -0.46 * cy - 0.8 * sy;
  const lightDepth = -0.46 * sy + 0.8 * cy;
  const lightY = 0.38 * cp + lightDepth * sp;
  const localLightX = cr * lightX + sr * lightY;
  const localLightY = -sr * lightX + cr * lightY;
  const localLightZ = -0.38 * sp + lightDepth * cp;

  const depth = new Float32Array(columns * rows).fill(-Infinity);
  const levels = new Uint8Array(depth.length);
  const layers = [
    Array<string>(depth.length).fill(" "),
    Array<string>(depth.length).fill(" "),
    Array<string>(depth.length).fill(" "),
  ];

  for (const point of surface) {
    // Rotate around the strip's center, then apply a fixed camera perspective.
    const rolledX = cr * point.x - sr * point.y;
    const rolledY = sr * point.x + cr * point.y;
    const vertical = cp * rolledY - sp * point.z;
    const pitchedZ = sp * rolledY + cp * point.z;
    const horizontal = cy * rolledX + sy * pitchedZ;
    const z = -sy * rolledX + cy * pitchedZ;
    const scale = 19.5 / (1 - z * 0.16);
    const column = Math.round(
      (columns - 1) / 2 + (cb * horizontal - sb * vertical) * scale,
    );
    const row = Math.round(
      (rows - 1) / 2 - (sb * horizontal + cb * vertical) * scale * 0.61,
    );

    if (column < 0 || column >= columns || row < 0 || row >= rows) continue;
    const cell = row * columns + column;
    if (z <= depth[cell]) continue;

    const light = Math.abs(
      localLightX * point.nx + localLightY * point.ny + localLightZ * point.nz,
    );
    const brightness = 0.23 + 0.6 * light + 0.085 * z + point.rim;

    depth[cell] = z;
    levels[cell] = Math.max(
      1,
      Math.min(glyphs.length, Math.round(brightness * glyphs.length)),
    );
  }

  for (let cell = 0; cell < levels.length; cell++) {
    const level = levels[cell];
    if (!level) continue;
    const layer = level < 5 ? 0 : level < 8 ? 1 : 2;
    layers[layer][cell] = glyphs[level - 1];
  }

  return layers.map((layer) =>
    Array.from({ length: rows }, (_, row) =>
      layer.slice(row * columns, (row + 1) * columns).join(""),
    ).join("\n"),
  );
}
