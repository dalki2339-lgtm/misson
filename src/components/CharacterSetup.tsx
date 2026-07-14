/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AVATAR_PRESETS, AvatarPreset } from '../data/presets';
import { Compass, Sparkles, Smile, Landmark } from 'lucide-react';

interface CharacterSetupProps {
  onComplete: (name: string, islandName: string, avatarId: string) => void;
}

export const CharacterSetup: React.FC<CharacterSetupProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [islandName, setIslandName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarPreset>(AVATAR_PRESETS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    const finalIslandName = islandName.trim() || `${name}의 해피 섬`;
    onComplete(name.trim(), finalIslandName, selectedAvatar.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-100 flex items-center justify-center p-4">
      {/* Visual background floaters */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce delay-100 opacity-60">🎈</div>
      <div className="absolute top-24 right-16 text-4xl animate-bounce delay-500 opacity-60">⭐️</div>
      <div className="absolute bottom-16 left-20 text-4xl animate-bounce delay-300 opacity-60">🏝️</div>
      <div className="absolute bottom-24 right-12 text-4xl animate-bounce delay-700 opacity-60">☁️</div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', duration: 0.8 }}
        className="w-full max-w-lg bg-white rounded-[2.5rem] border-b-8 border-slate-200 shadow-xl p-8 text-center relative overflow-hidden"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-4xl">🏝️</span>
          <span className="text-4xl">✨</span>
        </div>
        <h1 className="text-3xl font-black text-slate-700 tracking-tight">쑥쑥 아일랜드</h1>
        <p className="text-slate-400 text-xs font-bold mt-1.5 leading-relaxed px-6">
          방과 후 스스로 할 일을 마칠 때마다 건설 자재를 얻고 레벨을 올려 나만의 아기자기한 섬마을을 만들어 보세요!
        </p>

        <form onSubmit={handleSubmit} className="mt-8 text-left space-y-6">
          {/* Kids Name */}
          <div>
            <label className="block text-sm font-black text-slate-700 mb-1.5 flex items-center gap-1">
              <Smile className="w-4 h-4 text-emerald-500" />
              <span>어린이 친구의 이름을 입력하세요</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: 민우, 서연, 찬이"
              maxLength={12}
              className="w-full px-5 py-3 text-slate-800 font-black bg-slate-50 border-2 border-slate-200/80 rounded-2xl focus:border-emerald-400 focus:outline-none transition-all placeholder-slate-400"
            />
          </div>

          {/* Island Name */}
          <div>
            <label className="block text-sm font-black text-slate-700 mb-1.5 flex items-center gap-1">
              <Landmark className="w-4 h-4 text-emerald-500" />
              <span>나만의 섬마을 이름을 지어주세요</span>
            </label>
            <input
              type="text"
              value={islandName}
              onChange={(e) => setIslandName(e.target.value)}
              placeholder="예: 초록 정원 섬, 레인보우 아일랜드 (기본: 이름의 해피 섬)"
              maxLength={15}
              className="w-full px-5 py-3 text-slate-800 font-black bg-slate-50 border-2 border-slate-200/80 rounded-2xl focus:border-emerald-400 focus:outline-none transition-all placeholder-slate-400"
            />
          </div>

          {/* Avatar Selector */}
          <div>
            <label className="block text-sm font-black text-slate-700 mb-2 flex items-center gap-1">
              <Compass className="w-4 h-4 text-emerald-500" />
              <span>나를 지켜줄 수호 동물 친구 고르기</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              {AVATAR_PRESETS.map((avatar) => {
                const isSelected = selectedAvatar.id === avatar.id;
                return (
                  <button
                    type="button"
                    key={avatar.id}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`p-3 rounded-2xl text-center transition-all flex flex-col items-center justify-center gap-1 cursor-pointer hover:shadow-sm ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50 border-b-4 border-indigo-600 shadow-inner'
                        : 'border-slate-200 bg-slate-50 border-b-4 border-slate-300 hover:border-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-4xl transform transition-transform hover:scale-110 active:scale-95">
                      {avatar.emoji}
                    </span>
                    <span className="text-[11px] font-black text-slate-600 block mt-1">
                      {avatar.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-indigo-500 hover:bg-indigo-600 border-b-4 border-indigo-700 text-white font-black text-base rounded-3xl shadow-lg transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 fill-white animate-pulse" />
            <span>나만의 섬마을 만들러 가기!</span>
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};
