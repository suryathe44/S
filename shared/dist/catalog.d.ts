import type { MapId } from './types.js';
export interface SkinDefinition {
    id: string;
    name: string;
    description: string;
    primaryColor: string;
    secondaryColor: string;
    glowColor: string;
    eyeColor: string;
    pattern: 'solid' | 'striped' | 'cyber' | 'scales' | 'galaxy' | 'pixel' | 'custom';
    unlockLevel: number;
    cost: number;
}
export interface TrailDefinition {
    id: string;
    name: string;
    description: string;
    color: string;
    style: 'none' | 'spark' | 'neon' | 'frost' | 'ember' | 'star' | 'rainbow';
    unlockLevel: number;
    cost: number;
}
export interface FoodSkinDefinition {
    id: string;
    name: string;
    description: string;
    shape: 'orb' | 'apple' | 'gem' | 'star' | 'candy' | 'pixel';
    primaryColor: string;
    glowColor: string;
    unlockLevel: number;
    cost: number;
}
export interface AchievementDefinition {
    id: string;
    title: string;
    description: string;
    xpReward: number;
    coinReward: number;
    icon: string;
}
export interface MissionDefinition {
    id: string;
    title: string;
    description: string;
    metric: 'gamesPlayed' | 'totalKills' | 'totalFoodEaten' | 'wins' | 'bestClassicScore';
    target: number;
    xpReward: number;
    coinReward: number;
}
export declare const SNAKE_SKINS: SkinDefinition[];
export declare const SNAKE_TRAILS: TrailDefinition[];
export declare const FOOD_SKINS: FoodSkinDefinition[];
export declare const ACHIEVEMENTS: AchievementDefinition[];
export declare const MISSIONS: MissionDefinition[];
export declare const INITIAL_UNLOCKED_MAPS: MapId[];
export declare function xpRequiredForLevel(level: number): number;
