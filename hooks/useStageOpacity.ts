export function stageOpacity(
  progress: number,
  start: number,
  holdStart: number,
  holdEnd: number,
  end: number
) {
  if (progress <= start || progress >= end) return 0;
  if (progress >= holdStart && progress <= holdEnd) return 1;
  if (progress < holdStart) {
    const t = (progress - start) / Math.max(holdStart - start, 0.0001);
    return t * t * (3 - 2 * t);
  }
  const t = (progress - holdEnd) / Math.max(end - holdEnd, 0.0001);
  const s = t * t * (3 - 2 * t);
  return 1 - s;
}

export function applyStageStyles(
  nodes: Array<HTMLElement | null>,
  progress: number,
  ranges: ReadonlyArray<readonly [number, number, number, number]>
) {
  nodes.forEach((node, i) => {
    if (!node) return;
    const opacity = stageOpacity(progress, ...ranges[i]);
    const translate = (1 - opacity) * 18;
    const isInteractive = opacity > 0.45;
    node.style.opacity = String(opacity);
    node.style.transform = `translateY(calc(-50% + ${translate}px))`;
    node.style.pointerEvents = isInteractive ? 'auto' : 'none';
    if (isInteractive) {
      node.removeAttribute('aria-hidden');
      (node as HTMLElement & { inert?: boolean }).inert = false;
    } else {
      node.setAttribute('aria-hidden', 'true');
      (node as HTMLElement & { inert?: boolean }).inert = true;
    }
  });
}
