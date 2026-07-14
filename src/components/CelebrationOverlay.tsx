/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Star } from 'lucide-react';
import { MaterialInventory } from '../types';

interface CelebrationOverlayProps {
  reward: {
    taskTitle: string;
    xp: number;
    materials: Partial<MaterialInventory>;
  } | null;
  onClose: () => void;
}

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
  reward,
  onClose,
}) => {
  if (!reward) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        {/* Particle Backdrop / Star bursts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => {
            const randomX = Math.random() * 100;
            const randomDelay = Math.random() * 1.5;
            const randomSize = Math.random() * 20 + 10;
            return (
              <motion.div
                key={i}
                initial={{ y: '100%', x: `${randomX}vw`, opacity: 0, scale: 0.5 }}
                animate={{ 
                  y: '-10vh', 
                  opacity: [0, 1, 1, 0],
                  scale: [0.5, 1.2, 1],
                  rotate: [0, 360]
                }}
                transition={{ 
                  duration: 3 + Math.random() * 2, 
                  repeat: Infinity, 
                  delay: randomDelay,
                  ease: 'easeOut'
                }}
                className="absolute text-yellow-300 font-extrabold select-none"
                style={{ fontSize: randomSize }}
              >
                ⭐
              </motion.div>
            );
          })}
        </div>

        {/* Modal Card */}
        <motion.div
          initial={{ scale: 0.3, y: 100, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.5, y: -50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="relative bg-white rounded-[32px] border-8 border-yellow-300 p-8 max-w-md w-full shadow-2xl text-center overflow-hidden"
        >
          {/* Confetti Ribbon Background */}
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400" />

          {/* Trophy Graphic */}
          <motion.div
            animate={{ 
              rotate: [-5, 5, -5],
              scale: [1, 1.1, 1]
            }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-amber-300 rounded-full mx-auto flex items-center justify-center shadow-lg border-4 border-white mb-4"
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>

          {/* Congrats text */}
          <span className="text-xs font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full uppercase tracking-wider">
            참 잘했어요! 대단해요 🎉
          </span>
          <h3 className="text-xl font-extrabold text-slate-800 mt-3 px-2 line-clamp-2">
            "{reward.taskTitle}" 완료!
          </h3>
          <p className="text-slate-500 text-xs mt-1">오늘의 멋진 습관을 실천해 냈어요!</p>

          {/* Rewards List */}
          <div className="bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 my-5 flex flex-col gap-2">
            <span className="text-[11px] font-bold text-slate-400 block border-b pb-1.5 mb-1">
              획득한 성공 보상
            </span>
            <div className="flex justify-center items-center gap-4">
              {/* XP reward */}
              <div className="flex flex-col items-center">
                <span className="text-2xl animate-bounce">🌟</span>
                <span className="text-xs font-black text-emerald-600 mt-1">+{reward.xp} XP</span>
                <span className="text-[10px] text-slate-400">경험치</span>
              </div>

              {/* Material rewards */}
              {Object.entries(reward.materials).map(([mat, amt]) => {
                if (!amt) return null;
                const emoji = mat === 'wood' ? '🪵' : mat === 'stone' ? '🪨' : mat === 'brick' ? '🧱' : '✨';
                const label = mat === 'wood' ? '나무' : mat === 'stone' ? '돌' : mat === 'brick' ? '벽돌' : '황금';
                return (
                  <div key={mat} className="flex flex-col items-center">
                    <span className="text-2xl">{emoji}</span>
                    <span className="text-xs font-black text-slate-700 mt-1">+{amt}개</span>
                    <span className="text-[10px] text-slate-400">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-900 font-extrabold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 fill-slate-900" />
            <span>신난다! 자재 받으러 가기</span>
          </motion.button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
