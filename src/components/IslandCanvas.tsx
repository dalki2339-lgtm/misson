/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Hammer, 
  Trash2, 
  RotateCcw, 
  Compass, 
  Lock, 
  Sparkles, 
  ChevronRight, 
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';
import { BuildingTemplate, PlacedBuilding, MaterialInventory } from '../types';
import { BUILDING_TEMPLATES } from '../data/presets';
import { BuildingRenderer } from './BuildingRenderer';

interface IslandCanvasProps {
  placedBuildings: PlacedBuilding[];
  inventory: MaterialInventory;
  level: number;
  onPlaceBuilding: (templateId: string, x: number, y: number) => void;
  onDemolishBuilding: (id: string) => void;
}

export const IslandCanvas: React.FC<IslandCanvasProps> = ({
  placedBuildings,
  inventory,
  level,
  onPlaceBuilding,
  onDemolishBuilding,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'nature' | 'housing' | 'utility' | 'landmark'>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<BuildingTemplate | null>(null);
  const [isPlacing, setIsPlacing] = useState(false);
  const [hoveredCell, setHoveredCell] = useState<{ x: number; y: number } | null>(null);
  const [selectedBuilding, setSelectedBuilding] = useState<PlacedBuilding | null>(null);

  const GRID_SIZE = 7; // 7x7 grid

  // Determine building unlock levels
  const getUnlockLevel = (templateId: string): number => {
    switch (templateId) {
      case 'oak_tree':
      case 'flower_garden':
        return 1;
      case 'cozy_cabin':
        return 2;
      case 'crystal_lake':
      case 'brick_house':
        return 3;
      case 'windmill':
      case 'fountain':
        return 4;
      case 'lighthouse':
        return 5;
      case 'wonder_castle':
      case 'gold_statue':
        return 6;
      default:
        return 1;
    }
  };

  // Check if player can afford the template
  const canAfford = (template: BuildingTemplate): boolean => {
    const cost = template.cost;
    return (
      (cost.wood ?? 0) <= inventory.wood &&
      (cost.stone ?? 0) <= inventory.stone &&
      (cost.brick ?? 0) <= inventory.brick &&
      (cost.gold ?? 0) <= inventory.gold
    );
  };

  // Check if cell is occupied
  const getBuildingAt = (x: number, y: number): PlacedBuilding | undefined => {
    return placedBuildings.find((b) => b.x === x && b.y === y);
  };

  // Handle cell click on grid
  const handleCellClick = (x: number, y: number) => {
    if (isPlacing && selectedTemplate) {
      // Placing mode
      if (level < getUnlockLevel(selectedTemplate.id)) return;
      if (!canAfford(selectedTemplate)) return;
      if (getBuildingAt(x, y)) return; // occupied

      onPlaceBuilding(selectedTemplate.id, x, y);
      setIsPlacing(false);
      setSelectedTemplate(null);
    } else {
      // Normal mode: select building
      const building = getBuildingAt(x, y);
      if (building) {
        setSelectedBuilding(building);
      } else {
        setSelectedBuilding(null);
      }
    }
  };

  // Demolish handler
  const handleDemolish = (buildingId: string) => {
    onDemolishBuilding(buildingId);
    setSelectedBuilding(null);
  };

  // Filter templates
  const filteredTemplates = BUILDING_TEMPLATES.filter((t) => {
    if (activeCategory === 'all') return true;
    return t.category === activeCategory;
  });

  return (
    <div id="island-canvas" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. Play Area: Interactive Island Grid (8 cols) */}
      <div className="lg:col-span-7 flex flex-col items-center">
        {/* Sky & Ocean Viewport Container */}
        <div className="relative w-full max-w-[480px] aspect-square rounded-[2.5rem] bg-gradient-to-b from-sky-200 via-sky-100 to-cyan-300 shadow-xl border-b-8 border-slate-200 overflow-hidden flex flex-col items-center justify-center p-4">
          {/* Drifting Clouds */}
          <motion.div
            animate={{ x: [-200, 500] }}
            transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
            className="absolute top-8 left-0 opacity-40 select-none pointer-events-none"
          >
            <span className="text-4xl text-white font-extrabold">☁️</span>
          </motion.div>
          <motion.div
            animate={{ x: [450, -250] }}
            transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
            className="absolute top-16 right-0 opacity-30 select-none pointer-events-none"
          >
            <span className="text-3xl text-white font-extrabold">☁️</span>
          </motion.div>
          
          {/* Animated Water Waves in background */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-cyan-400/20 backdrop-blur-[1px] rounded-t-full pointer-events-none animate-pulse" />

          {/* Isometric-style Island Plate */}
          <div className="relative w-11/12 h-11/12 bg-amber-100 border-b-[12px] border-amber-300 rounded-[2.5rem] shadow-lg flex items-center justify-center p-2.5 transition-transform">
            {/* Lush Grass Surface */}
            <div className="w-full h-full bg-gradient-to-br from-emerald-400 to-green-500 rounded-[2rem] border-4 border-emerald-300 p-2 shadow-inner relative">
              {/* Grid Layout */}
              <div className="grid grid-cols-7 grid-rows-7 gap-1 h-full w-full">
                {Array.from({ length: GRID_SIZE }).map((_, y) => (
                  <React.Fragment key={`row-${y}`}>
                    {Array.from({ length: GRID_SIZE }).map((_, x) => {
                      const building = getBuildingAt(x, y);
                      const isHovered = hoveredCell?.x === x && hoveredCell?.y === y;
                      const isOccupied = !!building;
                      const template = building ? BUILDING_TEMPLATES.find(t => t.id === building.templateId) : null;

                      return (
                        <div
                          key={`cell-${x}-${y}`}
                          onClick={() => handleCellClick(x, y)}
                          onMouseEnter={() => setHoveredCell({ x, y })}
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`relative rounded-lg flex items-center justify-center cursor-pointer transition-all ${
                            isPlacing
                              ? isOccupied
                                ? 'bg-rose-500/20 border-2 border-rose-400/50 cursor-not-allowed'
                                : 'bg-emerald-500/10 hover:bg-emerald-500/40 border-2 border-dashed border-emerald-400/60'
                              : isOccupied
                                ? selectedBuilding?.id === building.id
                                  ? 'bg-yellow-400/30 ring-4 ring-yellow-400 rounded-xl z-20 scale-105'
                                  : 'hover:bg-white/20'
                                : 'bg-green-600/10 hover:bg-white/10'
                          }`}
                        >
                          {/* Tile coordinates label for small display guide */}
                          {isPlacing && !isOccupied && isHovered && (
                            <div className="absolute -top-7 z-30 bg-slate-800 text-white font-black text-[10px] px-2 py-0.5 rounded shadow-lg pointer-events-none whitespace-nowrap">
                              이곳에 건설하기 🔨
                            </div>
                          )}

                          {/* Render Placed Building */}
                          {building && template && (
                            <motion.div
                              initial={{ scale: 0, y: 15 }}
                              animate={{ scale: 1, y: 0 }}
                              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                              className="w-full h-full flex items-center justify-center"
                            >
                              <BuildingRenderer templateId={building.templateId} size="md" />
                            </motion.div>
                          )}

                          {/* Blueprint Placement Preview */}
                          {isPlacing && selectedTemplate && isHovered && !isOccupied && (
                            <div className="opacity-60 scale-95 pointer-events-none">
                              <BuildingRenderer templateId={selectedTemplate.id} size="md" animated={false} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Place Mode Instructions Banner */}
          <AnimatePresence>
            {isPlacing && selectedTemplate && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                className="absolute bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur text-white p-3.5 rounded-2xl flex items-center justify-between shadow-xl z-30 border border-slate-700"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center p-1">
                    <BuildingRenderer templateId={selectedTemplate.id} size="sm" animated={false} />
                  </div>
                  <div>
                    <h4 className="font-black text-xs text-yellow-300">건설 위치 지정 중...</h4>
                    <p className="text-[10px] text-slate-300">지도의 빈 초록색 칸을 마우스로 클릭해 주세요!</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsPlacing(false);
                    setSelectedTemplate(null);
                  }}
                  className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-xl text-[10px] font-black transition-colors cursor-pointer"
                >
                  취소하기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Selected Building Detail Dialog */}
        <AnimatePresence>
          {selectedBuilding && (
            (() => {
              const template = BUILDING_TEMPLATES.find((t) => t.id === selectedBuilding.templateId);
              if (!template) return null;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="w-full max-w-[480px] mt-4 bg-white border-2 border-slate-200/80 rounded-[2rem] p-4 flex items-center gap-4 shadow-md"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-1 flex-shrink-0 shadow-inner">
                    <BuildingRenderer templateId={template.id} size="sm" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-black text-sm text-slate-700">{template.name}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">{template.description}</p>
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-black px-2 py-0.5 rounded-md mt-1.5 inline-block">
                      위치: ({selectedBuilding.x + 1}, {selectedBuilding.y + 1})
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => handleDemolish(selectedBuilding.id)}
                      className="flex items-center justify-center gap-1.5 px-3 py-2 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 rounded-xl font-black text-xs transition-colors cursor-pointer"
                      title="이 건물을 철거하여 100% 자재를 환불받습니다"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>철거/환불</span>
                    </button>
                    <button
                      onClick={() => setSelectedBuilding(null)}
                      className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded-xl text-slate-600 font-black text-[10px] transition-colors cursor-pointer"
                    >
                      창 닫기
                    </button>
                  </div>
                </motion.div>
              );
            })()
          )}
        </AnimatePresence>
      </div>

      {/* 2. Controls: Blueprint Shop/Catalog (5 cols) */}
      <div className="lg:col-span-5 flex flex-col h-full">
        <div className="bg-white rounded-[2.5rem] p-5 shadow-xl border-b-8 border-slate-200 flex flex-col flex-1 h-full">
          {/* Header */}
          <div className="mb-4">
            <h3 className="text-xl font-black text-slate-700 flex items-center gap-1.5">
              <span>🔨 섬나라 건설 카탈로그</span>
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            </h3>
            <p className="text-xs text-slate-400 mt-1 font-bold">모은 건설 자재로 아름다운 가구와 건물을 지어 세상을 꾸며봐요!</p>
          </div>

          {/* Category Filters */}
          <div className="flex gap-1 overflow-x-auto pb-2 mb-3">
            {[
              { id: 'all', label: '전체' },
              { id: 'nature', label: '자연 🌲' },
              { id: 'housing', label: '주택 🏠' },
              { id: 'utility', label: '시설 ⚙️' },
              { id: 'landmark', label: '특별 ⭐' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setSelectedTemplate(null);
                }}
                className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-white border-b-4 border-amber-600 shadow-md'
                    : 'bg-slate-100 text-slate-500 border-b-4 border-slate-300 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Blueprints Grid Scroll List */}
          <div className="space-y-3 overflow-y-auto flex-1 max-h-[400px] pr-1">
            {filteredTemplates.map((template) => {
              const unlockLevel = getUnlockLevel(template.id);
              const isLocked = level < unlockLevel;
              const affordable = canAfford(template);

              return (
                <div
                  key={template.id}
                  onClick={() => {
                    if (!isLocked) {
                      setSelectedTemplate(template);
                    }
                  }}
                  className={`p-3 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-3 relative ${
                    isLocked
                      ? 'bg-slate-50 border-slate-200 opacity-60'
                      : selectedTemplate?.id === template.id
                        ? 'bg-amber-50/50 border-amber-400 shadow-sm'
                        : 'bg-white border-slate-100 hover:border-amber-200 hover:shadow-md'
                  }`}
                >
                  {/* Building Preview Graphic */}
                  <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100/50 flex items-center justify-center p-1 flex-shrink-0">
                    {isLocked ? (
                      <Lock className="w-6 h-6 text-slate-400" />
                    ) : (
                      <BuildingRenderer templateId={template.id} size="sm" animated={false} />
                    )}
                  </div>

                  {/* Template description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-black text-sm text-slate-700 truncate">{template.name}</h4>
                      {isLocked && (
                        <span className="text-[9px] bg-rose-100 text-rose-700 font-black px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                          <Lock className="w-2.5 h-2.5" />
                          <span>레벨 {unlockLevel} 해제</span>
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 font-bold truncate mt-0.5">{template.description}</p>
                    
                    {/* Material cost row */}
                    {!isLocked && (
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-[9px] font-black text-slate-400 uppercase">필요한 자재:</span>
                        <div className="flex gap-1.5 items-center">
                          {Object.entries(template.cost).map(([mat, amt]) => {
                            if (!amt) return null;
                            const hasEnough = (inventory as any)[mat] >= amt;
                            const emoji = mat === 'wood' ? '🪵' : mat === 'stone' ? '🪨' : mat === 'brick' ? '🧱' : '✨';
                            return (
                              <span
                                key={mat}
                                className={`text-[10px] font-black flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border ${
                                  hasEnough 
                                    ? 'text-slate-700 bg-slate-100 border-slate-200' 
                                    : 'text-rose-600 bg-rose-50 border-rose-100'
                                }`}
                              >
                                <span>{emoji}</span>
                                <span>{amt}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Selection dot Indicator */}
                  {!isLocked && selectedTemplate?.id === template.id && (
                    <div className="w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center text-white p-0.5">
                      <ChevronRight className="w-3 h-3 stroke-[3px]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Build Placement Trigger Button */}
          <AnimatePresence>
            {selectedTemplate && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t-2 border-slate-100"
              >
                <div className="bg-amber-50 border border-amber-200/50 rounded-2xl p-3 flex items-center justify-between mb-2">
                  <div className="text-left">
                    <span className="text-[10px] font-black text-amber-600 block">선택한 가구</span>
                    <span className="font-black text-xs text-slate-700">{selectedTemplate.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-emerald-600 block">설치 보너스</span>
                    <span className="font-black text-xs text-emerald-700">+{selectedTemplate.xpReward} XP</span>
                  </div>
                </div>

                <button
                  disabled={!canAfford(selectedTemplate)}
                  onClick={() => setIsPlacing(true)}
                  className={`w-full py-3 rounded-2xl font-black text-sm shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    canAfford(selectedTemplate)
                      ? 'bg-amber-400 hover:bg-amber-500 border-b-4 border-amber-600 text-white cursor-pointer active:scale-95'
                      : 'bg-slate-100 border-b-4 border-slate-300 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Hammer className="w-4 h-4" />
                  <span>
                    {canAfford(selectedTemplate) 
                      ? '지도로 가서 가구 배치하기!' 
                      : '자재가 부족해서 지을 수 없어요'}
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
