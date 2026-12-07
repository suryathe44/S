export * from './types.js';
export * from './catalog.js';
export * from './maps.js';
export * from './challenges.js';
export declare function clamp(value: number, min: number, max: number): number;
export declare function normalizeAngle(angle: number): number;
export declare function lerpAngle(current: number, target: number, maxDelta: number): number;
export declare function distanceSq(ax: number, ay: number, bx: number, by: number): number;
