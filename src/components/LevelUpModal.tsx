/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, ArrowRight, Star, Heart } from 'lucide-react';
import { BUILDING_TEMPLATES } from '../data/presets';
import { BuildingRenderer } from './BuildingRenderer';

interface LevelUpModalProps {
  level: number;
  onClose: () => void;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  level,
  onClose,
}) => {
  if (level <= 1) return null; // No level up show for level 1 initial

  // Determine what was unlocked at this specific level
  const getUnlockedItems = (lvl: number) => {
    switch (lvl) {
      case 2:
        return BUILDING_TEMPLATES.filter(t => t.id === 'cozy_cabin');
      case 3:
        return BUILDING_TEMPLATES.filter(t => t.id === 'crystal_lake' || t.id === 'brick_house');
      case 4:
        return BUILDING_TEMPLATES.filter(t => t.id === 'windmill' || t.id === 'fountain');
      case 5:
        return BUILDING_TEMPLATES.filter(t => t.id === 'lighthouse');
      case 6:
        return BUILDING_TEMPLATES.filter(t => t.id === 'wonder_castle' || t.id === 'gold_statue');
      default:
        return [];
    }
  };

  const unlockedItems = getUnlockedItems(level);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/80 backdrop-blur-md">
        {/* Confetti Explosion background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {Array.from({ length: 25 }).map((_, i) => {
            const randomX = Math.random() * 100;
            const randomY = Math.random() * 100;
            const randomRotation = Math.random() * 360;
            const delay = Math.random() * 2;
            const colors = ['bg-pink-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-orange-400'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            return (
              <motion.div
                key={i}
                initial={{ y: '110vh', x: `${randomX}vw`, rotate: 0, opacity: 0.9 }}
                animate={{ 
                  y: '-10vh', 
                  x: `${randomX + (Math.random() * 20 - 10)}vw`,
                  rotate: randomRotation + 360,
                  opacity: [0.9, 1, 1, 0]
                }}
                transition={{ 
                  duration: 4 + Math.random() * 3, 
                  repeat: Infinity, 
                  delay: delay,
                  ease: 'easeOut'
                }}
                className={`absolute w-3 h-3 rounded-sm ${randomColor}`}
              />
            );
          })}
        </div>

        {/* Modal Main Content */}
        <motion.div
          initial={{ scale: 0.4, rotate: -5, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 0.6, rotate: 5, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="relative bg-white rounded-[36px] border-8 border-purple-400 p-8 max-w-lg w-full shadow-2xl text-center overflow-hidden"
        >
          {/* Sparkly corner stars */}
          <div className="absolute top-4 left-4 text-purple-400 animate-pulse">✨</div>
          <div className="absolute top-4 right-4 text-purple-400 animate-pulse delay-300">✨</div>

          {/* Level Up Badge badge */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full mx-auto flex flex-col items-center justify-center shadow-lg border-4 border-white mb-3"
          >
            <Star className="w-8 h-8 text-yellow-300 fill-yellow-300 animate-pulse" />
            <span className="text-xs font-black text-purple-100">LEVEL UP!</span>
          </motion.div>

          <span className="text-xs font-bold text-purple-700 bg-purple-100 px-3 py-1 rounded-full inline-block">
            축하합니다! 레벨업 달성 🥳
          </span>

          {/* Old level -> New level visualizer */}
          <div className="flex items-center justify-center gap-4 my-4">
            <span className="text-2xl font-black text-slate-400">Lv.{level - 1}</span>
            <ArrowRight className="w-6 h-6 text-purple-400 stroke-[3px] animate-pulse" />
            <motion.span
              initial={{ scale: 0.5 }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-4xl font-extrabold text-purple-600 bg-purple-50 border-2 border-purple-200 px-4 py-1.5 rounded-2xl shadow-inner inline-block"
            >
              Lv.{level}
            </motion.span>
          </div>

          <h3 className="text-xl font-black text-slate-800">
            정말 멋져요! 스스로 해내는 챔피언! 🏆
          </h3>
          <p className="text-slate-500 text-xs mt-1 px-4 leading-relaxed">
            방과 후 스스로 해야 할 일들을 완벽하게 마쳤기 때문에 지혜와 성실의 힘으로 섬나라가 더욱 넓고 강력해졌어요!
          </p>

          {/* Unlocked items block */}
          {unlockedItems.length > 0 ? (
            <div className="bg-purple-50/50 border-2 border-purple-100 rounded-2xl p-4 my-5">
              <span className="text-xs font-bold text-purple-800 block mb-3 flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-bounce" />
                <span>새롭게 건설할 수 있는 가구가 늘어났어요!</span>
              </span>
              <div className="flex justify-center gap-6">
                {unlockedItems.map(item => (
                  <div key={item.id} className="flex flex-col items-center bg-white p-3 rounded-xl border border-purple-100 shadow-sm max-w-[140px]">
                    <div className="w-14 h-14 flex items-center justify-center p-1">
                      <BuildingRenderer templateId={item.id} size="sm" />
                    </div>
                    <span className="font-extrabold text-xs text-slate-800 mt-2 text-center block truncate w-full">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-purple-600 font-bold mt-0.5">
                      잠금 해제! ✨
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 my-5 flex items-center justify-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              <span className="text-xs font-bold text-slate-600">
                다음 레벨업 때도 멋진 신상 가구가 찾아옵니다!
              </span>
            </div>
          )}

          {/* Action closing button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-extrabold text-sm rounded-2xl shadow-lg transition-all"
          >
            멋진 섬 꾸미러 출발하기!
          </motion.button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
