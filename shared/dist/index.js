export * from './types.js';
export * from './catalog.js';
export * from './maps.js';
export * from './challenges.js';
export function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
export function normalizeAngle(angle) {
    let a = angle;
    while (a > Math.PI)
        a -= Math.PI * 2;
    while (a < -Math.PI)
        a += Math.PI * 2;
    return a;
}
export function lerpAngle(current, target, maxDelta) {
    const diff = normalizeAngle(target - current);
    if (Math.abs(diff) <= maxDelta)
        return normalizeAngle(target);
    return normalizeAngle(current + Math.sign(diff) * maxDelta);
}
export function distanceSq(ax, ay, bx, by) {
    const dx = ax - bx;
    const dy = ay - by;
    return dx * dx + dy * dy;
}
