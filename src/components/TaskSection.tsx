/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  Plus, 
  Trash2, 
  Flame, 
  BookOpen, 
  Sparkles, 
  Home, 
  Dumbbell, 
  FileText, 
  Star,
  Hammer
} from 'lucide-react';
import { Task, TaskCategory, MaterialInventory } from '../types';

interface TaskSectionProps {
  tasks: Task[];
  onCompleteTask: (id: string) => void;
  onAddTask: (title: string, category: TaskCategory, rewards: Partial<MaterialInventory>) => void;
  onDeleteTask: (id: string) => void;
}

export const TaskSection: React.FC<TaskSectionProps> = ({
  tasks,
  onCompleteTask,
  onAddTask,
  onDeleteTask,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<TaskCategory>('custom');
  
  // Custom rewards selection
  const [woodReward, setWoodReward] = useState(1);
  const [stoneReward, setStoneReward] = useState(0);
  const [brickReward, setBrickReward] = useState(0);
  const [goldReward, setGoldReward] = useState(0);

  const getCategoryIcon = (category: TaskCategory) => {
    switch (category) {
      case 'homework':
        return <FileText className="w-5 h-5 text-purple-500" />;
      case 'hygiene':
        return <Sparkles className="w-5 h-5 text-blue-500" />;
      case 'cleaning':
        return <Home className="w-5 h-5 text-amber-600" />;
      case 'reading':
        return <BookOpen className="w-5 h-5 text-emerald-500" />;
      case 'exercise':
        return <Dumbbell className="w-5 h-5 text-rose-500" />;
      default:
        return <Star className="w-5 h-5 text-orange-500" />;
    }
  };

  const getCategoryLabel = (category: TaskCategory) => {
    switch (category) {
      case 'homework': return '숙제와 학습';
      case 'hygiene': return '깨끗한 위생';
      case 'cleaning': return '정리와 청소';
      case 'reading': return '책 읽기';
      case 'exercise': return '신나는 운동';
      default: return '착한 일/기타';
    }
  };

  const getCategoryBg = (category: TaskCategory) => {
    switch (category) {
      case 'homework': return 'bg-purple-50 border-purple-100';
      case 'hygiene': return 'bg-blue-50 border-blue-100';
      case 'cleaning': return 'bg-amber-50 border-amber-100';
      case 'reading': return 'bg-emerald-50 border-emerald-100';
      case 'exercise': return 'bg-rose-50 border-rose-100';
      default: return 'bg-orange-50 border-orange-100';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const rewards: Partial<MaterialInventory> = {};
    if (woodReward > 0) rewards.wood = woodReward;
    if (stoneReward > 0) rewards.stone = stoneReward;
    if (brickReward > 0) rewards.brick = brickReward;
    if (goldReward > 0) rewards.gold = goldReward;

    onAddTask(newTitle, newCategory, rewards);
    setNewTitle('');
    setNewCategory('custom');
    setWoodReward(1);
    setStoneReward(0);
    setBrickReward(0);
    setGoldReward(0);
    setShowAddForm(false);
  };

  // Quick preset loader
  const handleSelectPreset = (title: string, category: TaskCategory, wood: number, stone: number, brick: number, gold: number) => {
    setNewTitle(title);
    setNewCategory(category);
    setWoodReward(wood);
    setStoneReward(stone);
    setBrickReward(brick);
    setGoldReward(gold);
  };

  return (
    <div id="task-section" className="bg-white rounded-[2.5rem] p-6 shadow-xl border-b-8 border-slate-200 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-700 tracking-tight flex items-center gap-2">
            <span>📝 오늘의 미션</span>
            <span className="text-xs font-black bg-pink-500 text-white px-2.5 py-1 rounded-full">
              오늘 할 일 {tasks.length}개
            </span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">완료할 때마다 신비한 섬 건설 자재를 듬뿍 얻을 수 있어요!</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddForm(!showAddForm)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-black text-xs shadow-md transition-all cursor-pointer ${
            showAddForm 
              ? 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-2 border-slate-200' 
              : 'bg-indigo-500 text-white hover:bg-indigo-600 border-b-4 border-indigo-700'
          }`}
        >
          {showAddForm ? '돌아가기' : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>할 일 추가</span>
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {showAddForm ? (
          <motion.form
            key="add-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            onSubmit={handleSubmit}
            className="space-y-4 bg-slate-50 p-4 rounded-2xl border-2 border-slate-200"
          >
            {/* Title Input */}
            <div>
              <label className="block text-sm font-black text-slate-700 mb-1">📝 무엇을 할 건가요?</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="예: 태권도 다녀와서 도복 정리하기"
                maxLength={40}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-400 focus:outline-none bg-white text-slate-800 text-sm font-black"
                required
              />
            </div>

            {/* Category Select */}
            <div>
              <label className="block text-sm font-black text-slate-700 mb-1.5">🏷️ 카테고리 선택</label>
              <div className="grid grid-cols-3 gap-2">
                {(['homework', 'hygiene', 'cleaning', 'reading', 'exercise', 'custom'] as TaskCategory[]).map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setNewCategory(cat)}
                    className={`p-2 rounded-xl border-2 text-center text-xs font-black transition-all flex flex-col items-center gap-1 cursor-pointer ${
                      newCategory === cat
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {getCategoryIcon(cat)}
                    <span>{getCategoryLabel(cat).split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Presets shortcut */}
            <div className="bg-white p-2.5 rounded-xl border border-slate-100">
              <span className="text-[11px] font-black text-slate-400 block mb-1">✨ 인기 추천 과제 선택하기:</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectPreset('수학 학습지 풀기 ✏️', 'homework', 1, 2, 0, 0)}
                  className="px-2 py-1 bg-purple-50 text-purple-700 text-[10px] font-black rounded-lg hover:bg-purple-100 transition-colors cursor-pointer"
                >
                  + 수학 학습지
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPreset('영어 단어 소리 내어 읽기 🗣️', 'reading', 2, 0, 1, 0)}
                  className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-lg hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  + 영어 단어 읽기
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPreset('내 방 서랍 장난감 정리 🧸', 'cleaning', 2, 1, 0, 0)}
                  className="px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-black rounded-lg hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  + 장난감 정리
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPreset('저녁 먹고 꼼꼼히 이 닦기 🪥', 'hygiene', 1, 0, 1, 0)}
                  className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-black rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  + 이 닦기
                </button>
              </div>
            </div>

            {/* Material Rewards Configurer */}
            <div className="bg-amber-50/50 p-3.5 rounded-xl border border-amber-100/50">
              <label className="block text-xs font-black text-amber-800 mb-2 flex items-center gap-1">
                <Hammer className="w-3.5 h-3.5" />
                <span>성공 보상 자재 설정하기</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                  <span className="block text-lg">🪵</span>
                  <span className="text-[10px] font-black text-slate-500">나무</span>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <button type="button" onClick={() => setWoodReward(Math.max(0, woodReward - 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">-</button>
                    <span className="text-xs font-black text-slate-800">{woodReward}</span>
                    <button type="button" onClick={() => setWoodReward(Math.min(5, woodReward + 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">+</button>
                  </div>
                </div>

                <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                  <span className="block text-lg">🪨</span>
                  <span className="text-[10px] font-black text-slate-500">돌</span>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <button type="button" onClick={() => setStoneReward(Math.max(0, stoneReward - 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">-</button>
                    <span className="text-xs font-black text-slate-800">{stoneReward}</span>
                    <button type="button" onClick={() => setStoneReward(Math.min(5, stoneReward + 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">+</button>
                  </div>
                </div>

                <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                  <span className="block text-lg">🧱</span>
                  <span className="text-[10px] font-black text-slate-500">벽돌</span>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <button type="button" onClick={() => setBrickReward(Math.max(0, brickReward - 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">-</button>
                    <span className="text-xs font-black text-slate-800">{brickReward}</span>
                    <button type="button" onClick={() => setBrickReward(Math.min(5, brickReward + 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">+</button>
                  </div>
                </div>

                <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                  <span className="block text-lg">✨</span>
                  <span className="text-[10px] font-black text-slate-500">황금</span>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <button type="button" onClick={() => setGoldReward(Math.max(0, goldReward - 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">-</button>
                    <span className="text-xs font-black text-slate-800">{goldReward}</span>
                    <button type="button" onClick={() => setGoldReward(Math.min(5, goldReward + 1))} className="text-xs font-bold w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">+</button>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-black py-2.5 rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2 cursor-pointer border-b-4 border-indigo-700"
            >
              <Plus className="w-4 h-4" />
              <span>새로운 할 일 등록하기!</span>
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="task-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3 flex-1 overflow-y-auto pr-1 max-h-[500px]"
          >
            {tasks.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-200">
                <span className="text-4xl">🎉</span>
                <p className="text-slate-500 font-black mt-2">오늘 할 일이 없어요!</p>
                <p className="text-slate-400 text-xs font-bold mt-1">새로운 도전 과제를 등록해보세요.</p>
              </div>
            ) : (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  layoutId={`task-${task.id}`}
                  className={`relative overflow-hidden rounded-3xl p-4 border-2 flex items-center justify-between shadow-sm transition-all ${
                    task.completedToday
                      ? 'bg-slate-50 border-slate-100 opacity-60'
                      : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-md'
                  }`}
                >
                  {/* Category Border Decorator */}
                  <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${
                    task.category === 'homework' ? 'bg-purple-400' :
                    task.category === 'hygiene' ? 'bg-blue-400' :
                    task.category === 'cleaning' ? 'bg-amber-400' :
                    task.category === 'reading' ? 'bg-emerald-400' :
                    task.category === 'exercise' ? 'bg-rose-400' : 'bg-orange-400'
                  }`} />

                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {/* Complete Checkbox Button */}
                    <button
                      onClick={() => onCompleteTask(task.id)}
                      disabled={task.completedToday}
                      className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.completedToday
                          ? 'bg-emerald-400 border-emerald-400 text-white font-black cursor-default'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-transparent hover:text-slate-400 active:scale-90 cursor-pointer'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3px]" />
                    </button>

                    {/* Task Text Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-black text-sm tracking-tight truncate ${
                        task.completedToday ? 'text-slate-400 line-through' : 'text-slate-700'
                      }`}>
                        {task.title}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        {/* Category tag */}
                        <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md border ${getCategoryBg(task.category)}`}>
                          {getCategoryLabel(task.category)}
                        </span>

                        {/* Streak badge */}
                        {task.streak > 0 && (
                          <span className="text-[9px] font-black bg-orange-50 border border-orange-100 text-orange-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <Flame className="w-3 h-3 fill-orange-500 text-orange-500" />
                            <span>{task.streak}일 연속</span>
                          </span>
                        )}

                        {/* Rewards Badge preview */}
                        <div className="flex items-center gap-1 text-[9px] font-black text-slate-500 bg-slate-50 border border-slate-200/50 px-1.5 py-0.5 rounded-md">
                          <span className="text-[9px] text-emerald-600 font-extrabold">+{task.xpReward} XP</span>
                          {Object.entries(task.materialRewards).map(([mat, amt]) => {
                            if (!amt) return null;
                            const icon = mat === 'wood' ? '🪵' : mat === 'stone' ? '🪨' : mat === 'brick' ? '🧱' : '✨';
                            return (
                              <span key={mat} className="flex items-center ml-0.5">
                                <span>{icon}</span>
                                <span className="text-slate-700 ml-0.5">{amt}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {/* Quick Complete Action Button (if NOT completed) */}
                    {!task.completedToday && (
                      <button
                        onClick={() => onCompleteTask(task.id)}
                        className={`text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-md active:scale-95 transition-all cursor-pointer ${
                          task.category === 'homework' ? 'bg-purple-500 hover:bg-purple-600' :
                          task.category === 'hygiene' ? 'bg-blue-500 hover:bg-blue-600' :
                          task.category === 'cleaning' ? 'bg-amber-500 hover:bg-amber-600' :
                          task.category === 'reading' ? 'bg-emerald-500 hover:bg-emerald-600' :
                          task.category === 'exercise' ? 'bg-rose-500 hover:bg-rose-600' : 'bg-orange-500 hover:bg-orange-600'
                        }`}
                      >
                        완료!
                      </button>
                    )}

                    {/* Delete Button (only if custom task) */}
                    {!task.isDefault && (
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="text-slate-300 hover:text-rose-500 p-1.5 rounded-lg transition-colors cursor-pointer"
                        title="할 일 삭제하기"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
