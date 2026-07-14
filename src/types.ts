/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MaterialType = 'wood' | 'stone' | 'brick' | 'gold';

export interface MaterialInventory {
  wood: number;
  stone: number;
  brick: number;
  gold: number;
}

export type BuildingCategory = 'nature' | 'housing' | 'utility' | 'landmark';

export interface BuildingTemplate {
  id: string;
  name: string;
  description: string;
  category: BuildingCategory;
  cost: Partial<MaterialInventory>;
  xpReward: number;
  size: { width: number; height: number }; // Grid tiles occupied
  color: string; // Theme color for SVG representation
}

export interface PlacedBuilding {
  id: string;
  templateId: string;
  x: number; // grid x coordinate
  y: number; // grid y coordinate
  placedAt: number;
}

export type TaskCategory = 'homework' | 'hygiene' | 'cleaning' | 'reading' | 'exercise' | 'custom';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  xpReward: number;
  materialRewards: Partial<MaterialInventory>;
  completedToday: boolean;
  streak: number;
  lastCompletedDate?: string; // YYYY-MM-DD
  history: string[]; // List of YYYY-MM-DD completion dates
  isDefault?: boolean;
}

export interface UserStats {
  name: string;
  avatar: string; // Avatar model ID
  level: number;
  xp: number;
  xpNeeded: number;
  inventory: MaterialInventory;
  totalTasksCompleted: number;
  islandName: string;
}
