import type { MapId, Obstacle } from './types.js';
export interface MapTheme {
    id: MapId;
    name: string;
    subtitle: string;
    bgPrimary: string;
    bgSecondary: string;
    gridColor: string;
    borderColor: string;
    borderGlow: string;
    accentColor: string;
    obstacleColor: string;
    obstacleGlow: string;
    ambientParticleColor: string;
    ambientStyle: 'none' | 'cyber' | 'embers' | 'snow' | 'spores' | 'stars' | 'sparkles' | 'scanlines';
    unlockLevel: number;
}
export declare const MAP_THEMES: Record<MapId, MapTheme>;
export declare const MAP_LIST: MapTheme[];
export declare function generateArenaObstacles(mapId: MapId, width: number, height: number): Obstacle[];
