export function radius(x:number, y:number): number {
  return Math.sqrt(x * x + y * y);
}

export function score(x: number, y: number): number {
  const r = radius(x, y);
  if (r <= 1) {
    return 10;
  }
  if (r <= 5) {
    return 5;
  }
  if (r <= 10) {
    return 1;
  }
  return 0;
}