// One-finger horizontal swipes browse only at fit size. Leave diagonal
// movement to scrolling and all enlarged gestures to native panning.
export function swipeStep(dx: number, dy: number, zoom: number): -1 | 0 | 1 {
  if (zoom !== 1 || Math.abs(dx) < 60 || Math.abs(dx) <= 2 * Math.abs(dy)) return 0;
  return dx < 0 ? 1 : -1;
}
