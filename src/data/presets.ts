/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BuildingTemplate, Task, TaskCategory } from '../types';

export interface AvatarPreset {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  { id: 'bunny', name: '토순이 (Bunny)', emoji: '🐰', color: 'text-pink-500', bgColor: 'bg-pink-100' },
  { id: 'bear', name: '곰돌이 (Bear)', emoji: '🐻', color: 'text-amber-600', bgColor: 'bg-amber-100' },
  { id: 'cat', name: '야옹이 (Cat)', emoji: '🐱', color: 'text-orange-500', bgColor: 'bg-orange-100' },
  { id: 'dino', name: '공룡이 (Dino)', emoji: '🦖', color: 'text-emerald-500', bgColor: 'bg-emerald-100' },
  { id: 'fox', name: '여우 (Fox)', emoji: '🦊', color: 'text-red-500', bgColor: 'bg-red-100' },
  { id: 'koala', name: '코알라 (Koala)', emoji: '🐨', color: 'text-gray-500', bgColor: 'bg-gray-100' },
];

export const DEFAULT_TASKS: Omit<Task, 'id' | 'completedToday' | 'streak' | 'history'>[] = [
  {
    title: '알림장 확인하고 숙제하기 📝',
    category: 'homework',
    xpReward: 30,
    materialRewards: { wood: 2, stone: 1 },
    isDefault: true,
  },
  {
    title: '집에 와서 비누로 손발 씻고 양치하기 🧼',
    category: 'hygiene',
    xpReward: 20,
    materialRewards: { wood: 1, brick: 1 },
    isDefault: true,
  },
  {
    title: '다 먹은 식기 싱크대에 두고 가방 정리하기 🎒',
    category: 'cleaning',
    xpReward: 25,
    materialRewards: { stone: 2 },
    isDefault: true,
  },
  {
    title: '스스로 책 20분 이상 재미있게 읽기 📚',
    category: 'reading',
    xpReward: 40,
    materialRewards: { wood: 1, gold: 1 },
    isDefault: true,
  },
  {
    title: '바른 자세로 스트레칭 하거나 줄넘기 하기 🏃',
    category: 'exercise',
    xpReward: 30,
    materialRewards: { stone: 1, brick: 1 },
    isDefault: true,
  },
];

export const BUILDING_TEMPLATES: BuildingTemplate[] = [
  {
    id: 'oak_tree',
    name: '싱그러운 나무',
    description: '섬에 맑은 공기를 전해주는 커다란 친환경 나무예요.',
    category: 'nature',
    cost: { wood: 2 },
    xpReward: 15,
    size: { width: 1, height: 1 },
    color: '#10b981',
  },
  {
    id: 'flower_garden',
    name: '알록달록 꽃밭',
    description: '나비와 꿀벌들이 좋아하는 향기 가득한 예쁜 꽃밭이에요.',
    category: 'nature',
    cost: { wood: 1, stone: 1 },
    xpReward: 20,
    size: { width: 1, height: 1 },
    color: '#ec4899',
  },
  {
    id: 'crystal_lake',
    name: '반짝이는 요정 호수',
    description: '귀여운 오리가 헤엄치는 투명하고 시원한 호수예요.',
    category: 'nature',
    cost: { stone: 3, gold: 1 },
    xpReward: 45,
    size: { width: 1, height: 1 },
    color: '#06b6d4',
  },
  {
    id: 'cozy_cabin',
    name: '아늑한 통나무 오두막',
    description: '나무 향기가 솔솔 나는 아늑하고 따뜻한 쉼터예요.',
    category: 'housing',
    cost: { wood: 5, stone: 2 },
    xpReward: 50,
    size: { width: 1, height: 1 },
    color: '#8b5cf6',
  },
  {
    id: 'brick_house',
    name: '튼튼한 빨간 벽돌집',
    description: '늑대가 불어도 끄떡없는 아주 튼튼하고 예쁜 집이에요.',
    category: 'housing',
    cost: { stone: 2, brick: 6 },
    xpReward: 80,
    size: { width: 1, height: 1 },
    color: '#f43f5e',
  },
  {
    id: 'windmill',
    name: '미풍 바람 풍차',
    description: '바람이 불면 사르르 돌아가며 섬에 에너지를 주어요.',
    category: 'utility',
    cost: { wood: 8, stone: 4 },
    xpReward: 110,
    size: { width: 1, height: 1 },
    color: '#3b82f6',
  },
  {
    id: 'fountain',
    name: '시원한 물빛 분수대',
    description: '음악에 맞춰 시원한 물줄기가 뿜어져 나오는 광장 분수대예요.',
    category: 'utility',
    cost: { stone: 8, brick: 4 },
    xpReward: 120,
    size: { width: 1, height: 1 },
    color: '#06b6d4',
  },
  {
    id: 'lighthouse',
    name: '꿈꾸는 무지개 등대',
    description: '바다 멀리 배들에게 따뜻한 길잡이 불빛을 비춰주어요.',
    category: 'utility',
    cost: { brick: 12, gold: 2 },
    xpReward: 180,
    size: { width: 1, height: 1 },
    color: '#f59e0b',
  },
  {
    id: 'wonder_castle',
    name: '빛나는 꿈의 요정 성',
    description: '아름답게 반짝이는 성이자 섬을 수호해 주는 마법 성이에요.',
    category: 'landmark',
    cost: { stone: 15, brick: 15, gold: 8 },
    xpReward: 400,
    size: { width: 1, height: 1 },
    color: '#a855f7',
  },
  {
    id: 'gold_statue',
    name: '황금 행운 고양이상',
    description: '매일매일 섬에 가득한 행운을 가져다주는 전설의 황금상이에요.',
    category: 'landmark',
    cost: { gold: 12 },
    xpReward: 350,
    size: { width: 1, height: 1 },
    color: '#fbbf24',
  },
];
