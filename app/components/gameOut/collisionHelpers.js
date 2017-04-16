function hitTestRectangle(sprite1, sprite2, overlap) {
  let hit = false;

  const s1centerX = sprite1.x + (((sprite1.anchor.x * -2) + 1) * (sprite1.width / 2));
  const s1centerY = sprite1.y + (((sprite1.anchor.y * -2) + 1) * (sprite1.height / 2));
  const s2centerX = sprite2.x + (((sprite2.anchor.x * -2) + 1) * (sprite2.width / 2));
  const s2centerY = sprite2.y + (((sprite2.anchor.y * -2) + 1) * (sprite2.height / 2));
  const s1halfWidth = sprite1.width / 2;
  const s1halfHeight = sprite1.height / 2;
  const s2halfWidth = sprite2.width / 2;
  const s2halfHeight = sprite2.height / 2;

  const vx = s1centerX - s2centerX;
  const vy = s1centerY - s2centerY;
  const combinedHalfWidths = s1halfWidth + s2halfWidth;
  const combinedHalfHeights = s1halfHeight + s2halfHeight;

  if (
    Math.abs(vx) + overlap < combinedHalfWidths &&
    Math.abs(vy) + overlap < combinedHalfHeights
  ) { hit = true; }

  return hit;
}

export {
  hitTestRectangle
}
