type Point = { x: number; y: number };

function distance(a: Point, b: Point) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function normalize(x: number, y: number): Point {
  const length = Math.hypot(x, y) || 1;
  return { x: x / length, y: y / length };
}

export function roundedPolygonPath(points: Point[], radius: number) {
  const count = points.length;
  const commands: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const prev = points[(index - 1 + count) % count];
    const curr = points[index];
    const next = points[(index + 1) % count];
    const toPrev = normalize(prev.x - curr.x, prev.y - curr.y);
    const toNext = normalize(next.x - curr.x, next.y - curr.y);
    const cornerRadius = Math.min(radius, distance(prev, curr) / 2.15, distance(next, curr) / 2.15);
    const start = { x: curr.x + toPrev.x * cornerRadius, y: curr.y + toPrev.y * cornerRadius };
    const end = { x: curr.x + toNext.x * cornerRadius, y: curr.y + toNext.y * cornerRadius };
    const cross = (curr.x - prev.x) * (next.y - curr.y) - (curr.y - prev.y) * (next.x - curr.x);
    const sweep = cross >= 0 ? 1 : 0;

    commands.push(`${index === 0 ? "M" : "L"} ${start.x.toFixed(2)} ${start.y.toFixed(2)}`);
    commands.push(`A ${cornerRadius.toFixed(2)} ${cornerRadius.toFixed(2)} 0 0 ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`);
  }

  commands.push("Z");
  return commands.join(" ");
}

export function heroTrapezoidPath(width: number, height: number, radius = 32) {
  const topInset = Math.max(radius * 2.4, width * 0.2);
  return roundedPolygonPath(
    [
      { x: topInset, y: 0 },
      { x: width, y: 0 },
      { x: width, y: height },
      { x: 0, y: height },
    ],
    radius,
  );
}

export function roundedRectPath(width: number, height: number, radius = 22) {
  return roundedPolygonPath(
    [
      { x: 0, y: 0 },
      { x: width, y: 0 },
      { x: width, y: height },
      { x: 0, y: height },
    ],
    radius,
  );
}

export const HERO_CLIP_FALLBACK = heroTrapezoidPath(840, 612, 32);
