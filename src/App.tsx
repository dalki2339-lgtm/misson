/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Trophy, 
  Calendar, 
  RotateCcw, 
  Sun, 
  Compass, 
  TrendingUp,
  Award,
  BookOpen,
  ArrowRight,
  Hammer
} from 'lucide-react';

import { UserStats, Task, PlacedBuilding, MaterialInventory, TaskCategory } from './types';
import { DEFAULT_TASKS, AVATAR_PRESETS, BUILDING_TEMPLATES } from './data/presets';
import { CharacterSetup } from './components/CharacterSetup';
import { TaskSection } from './components/TaskSection';
import { IslandCanvas } from './components/IslandCanvas';
import { CelebrationOverlay } from './components/CelebrationOverlay';
import { LevelUpModal } from './components/LevelUpModal';

const STATS_STORAGE_KEY = 'ss_island_user_stats_v1';
const TASKS_STORAGE_KEY = 'ss_island_tasks_v1';
const BUILDINGS_STORAGE_KEY = 'ss_island_buildings_v1';

export default function App() {
  // --- Game Core States ---
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [placedBuildings, setPlacedBuildings] = useState<PlacedBuilding[]>([]);
  
  // --- Notification / Overlay States ---
  const [celebration, setCelebration] = useState<{
    taskTitle: string;
    xp: number;
    materials: Partial<MaterialInventory>;
  } | null>(null);
  const [levelUpToShow, setLevelUpToShow] = useState<number | null>(null);

  // --- Load Initial State from LocalStorage ---
  useEffect(() => {
    const savedStats = localStorage.getItem(STATS_STORAGE_KEY);
    const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);
    const savedBuildings = localStorage.getItem(BUILDINGS_STORAGE_KEY);

    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
    
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      // Load default pre-set chores for first time
      const initialTasks = DEFAULT_TASKS.map((t, idx) => ({
        ...t,
        id: `default-${idx}`,
        completedToday: false,
        streak: 0,
        history: [],
      }));
      setTasks(initialTasks);
    }

    if (savedBuildings) {
      setPlacedBuildings(JSON.parse(savedBuildings));
    } else {
      // Place a free starter tree on the island!
      setPlacedBuildings([
        { id: 'starter-tree-1', templateId: 'oak_tree', x: 3, y: 3, placedAt: Date.now() }
      ]);
    }
  }, []);

  // --- Save states to LocalStorage on updates ---
  useEffect(() => {
    if (userStats) {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(userStats));
    }
  }, [userStats]);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks]);

  useEffect(() => {
    if (placedBuildings.length > 0) {
      localStorage.setItem(BUILDINGS_STORAGE_KEY, JSON.stringify(placedBuildings));
    }
  }, [placedBuildings]);

  // --- Core Handlers ---

  // 1. Initial character setup
  const handleSetupComplete = (name: string, islandName: string, avatarId: string) => {
    const initialStats: UserStats = {
      name,
      avatar: avatarId,
      level: 1,
      xp: 0,
      xpNeeded: 100,
      inventory: { wood: 4, stone: 2, brick: 0, gold: 0 }, // friendly starter materials
      totalTasksCompleted: 0,
      islandName,
    };
    setUserStats(initialStats);
  };

  // 2. Add custom task
  const handleAddTask = (title: string, category: TaskCategory, rewards: Partial<MaterialInventory>) => {
    const newTask: Task = {
      id: `custom-${Date.now()}`,
      title,
      category,
      xpReward: Math.max(15, 15 + (rewards.wood ?? 0) * 5 + (rewards.stone ?? 0) * 5 + (rewards.brick ?? 0) * 10 + (rewards.gold ?? 0) * 15),
      materialRewards: rewards,
      completedToday: false,
      streak: 0,
      history: [],
    };
    setTasks([newTask, ...tasks]);
  };

  // 3. Delete task
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // 4. Complete a task and receive rewards
  const handleCompleteTask = (id: string) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        if (task.completedToday) return task; // Already completed today

        const todayStr = new Date().toISOString().split('T')[0];
        
        // 1. Calculate new streak
        let newStreak = task.streak + 1;

        // 2. Add rewards and XP
        if (userStats) {
          const woodAdd = task.materialRewards.wood ?? 0;
          const stoneAdd = task.materialRewards.stone ?? 0;
          const brickAdd = task.materialRewards.brick ?? 0;
          const goldAdd = task.materialRewards.gold ?? 0;

          let newXp = userStats.xp + task.xpReward;
          let newLevel = userStats.level;
          let newXpNeeded = userStats.xpNeeded;
          let leveledUp = false;

          // Levelling formula: XP threshold increases with level
          while (newXp >= newXpNeeded) {
            newXp -= newXpNeeded;
            newLevel += 1;
            newXpNeeded = newLevel * 100;
            leveledUp = true;
          }

          setUserStats({
            ...userStats,
            level: newLevel,
            xp: newXp,
            xpNeeded: newXpNeeded,
            totalTasksCompleted: userStats.totalTasksCompleted + 1,
            inventory: {
              wood: userStats.inventory.wood + woodAdd,
              stone: userStats.inventory.stone + stoneAdd,
              brick: userStats.inventory.brick + brickAdd,
              gold: userStats.inventory.gold + goldAdd,
            }
          });

          // Show celebration overlays
          setCelebration({
            taskTitle: task.title,
            xp: task.xpReward,
            materials: task.materialRewards,
          });

          if (leveledUp) {
            setLevelUpToShow(newLevel);
          }
        }

        return {
          ...task,
          completedToday: true,
          streak: newStreak,
          lastCompletedDate: todayStr,
          history: [...task.history, todayStr],
        };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  // 5. Placing a building from blueprint
  const handlePlaceBuilding = (templateId: string, x: number, y: number) => {
    if (!userStats) return;

    // Retrieve blueprint template
    const template = BUILDING_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;

    // Deduct materials
    const cost = template.cost;
    const woodDeduct = cost.wood ?? 0;
    const stoneDeduct = cost.stone ?? 0;
    const brickDeduct = cost.brick ?? 0;
    const goldDeduct = cost.gold ?? 0;

    const newInventory = {
      wood: userStats.inventory.wood - woodDeduct,
      stone: userStats.inventory.stone - stoneDeduct,
      brick: userStats.inventory.brick - brickDeduct,
      gold: userStats.inventory.gold - goldDeduct,
    };

    // Calculate XP reward for building placement
    let newXp = userStats.xp + template.xpReward;
    let newLevel = userStats.level;
    let newXpNeeded = userStats.xpNeeded;
    let leveledUp = false;

    while (newXp >= newXpNeeded) {
      newXp -= newXpNeeded;
      newLevel += 1;
      newXpNeeded = newLevel * 100;
      leveledUp = true;
    }

    setUserStats({
      ...userStats,
      level: newLevel,
      xp: newXp,
      xpNeeded: newXpNeeded,
      inventory: newInventory,
    });

    if (leveledUp) {
      setLevelUpToShow(newLevel);
    }

    // Add building to grid
    const newBuilding: PlacedBuilding = {
      id: `building-${Date.now()}`,
      templateId,
      x,
      y,
      placedAt: Date.now(),
    };

    setPlacedBuildings([...placedBuildings, newBuilding]);
  };

  // 6. Demolish building (100% material refund)
  const handleDemolishBuilding = (id: string) => {
    if (!userStats) return;

    const building = placedBuildings.find(b => b.id === id);
    if (!building) return;

    const template = BUILDING_TEMPLATES.find((t) => t.id === building.templateId);
    if (!template) return;

    // Refund materials
    const cost = template.cost;
    const woodRefund = cost.wood ?? 0;
    const stoneRefund = cost.stone ?? 0;
    const brickRefund = cost.brick ?? 0;
    const goldRefund = cost.gold ?? 0;

    setUserStats({
      ...userStats,
      inventory: {
        wood: userStats.inventory.wood + woodRefund,
        stone: userStats.inventory.stone + stoneRefund,
        brick: userStats.inventory.brick + brickRefund,
        gold: userStats.inventory.gold + goldRefund,
      }
    });

    setPlacedBuildings(placedBuildings.filter(b => b.id !== id));
  };

  // 7. Simulated New Day Reset (increments streaks or breaks them, resets checkboxes)
  const handleNewDayReset = () => {
    const updatedTasks = tasks.map((task) => {
      // If task was not completed today, streak breaks to 0
      const newStreak = task.completedToday ? task.streak : 0;
      return {
        ...task,
        completedToday: false,
        streak: newStreak,
      };
    });

    setTasks(updatedTasks);
    
    // Add brief visual feedback
    alert("☀️ 기분 좋은 새 아침이 밝았어요! 어제 완료한 할 일은 저장이 완료되고, 오늘 하루 힘내서 연속 달성을 이어가 봐요!");
  };

  // 8. Full reset app (clear localstorage)
  const handleFullReset = () => {
    if (window.confirm("정말로 나의 예쁜 섬과 모든 진행 기록을 지우고 처음부터 새로 시작할까요?")) {
      localStorage.removeItem(STATS_STORAGE_KEY);
      localStorage.removeItem(TASKS_STORAGE_KEY);
      localStorage.removeItem(BUILDINGS_STORAGE_KEY);
      window.location.reload();
    }
  };

  // Render onboarding setup if no stats
  if (!userStats) {
    return <CharacterSetup onComplete={handleSetupComplete} />;
  }

  // Find kid's active avatar emoji
  const activeAvatar = AVATAR_PRESETS.find(a => a.id === userStats.avatar) || AVATAR_PRESETS[0];

  return (
    <div className="min-h-screen bg-sky-100 font-sans text-slate-800 pb-16 p-4 md:p-6 select-none">
      
      {/* Header Section: Stats & Level */}
      <header className="max-w-7xl mx-auto bg-white rounded-[2rem] p-5 shadow-xl border-b-8 border-slate-200 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left Side: Avatar, Name & Island Name */}
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-md border-4 border-white ${activeAvatar.bgColor}`}
          >
            {activeAvatar.emoji}
          </motion.div>
          <div>
            <h1 className="text-2xl font-black text-slate-700 leading-tight">{userStats.islandName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-pink-500 text-white text-xs font-black px-2 py-0.5 rounded-full whitespace-nowrap">LV. {String(userStats.level).padStart(2, '0')}</span>
              <div className="w-36 sm:w-48 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(userStats.xp / userStats.xpNeeded) * 100}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="bg-gradient-to-r from-pink-400 to-rose-500 h-full rounded-full"
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">{userStats.xp} / {userStats.xpNeeded} XP</span>
            </div>
          </div>
        </div>

        {/* Right: Construction Materials Inventory & Reset/Fast Action controls */}
        <div className="flex flex-wrap gap-2.5 items-center">
          <div className="bg-orange-50 px-4 py-2 rounded-2xl border-2 border-orange-200 flex items-center gap-2 shadow-sm" title="나무">
            <span className="text-xl">🪵</span>
            <span className="font-black text-orange-600">{userStats.inventory.wood}</span>
          </div>
          <div className="bg-blue-50 px-4 py-2 rounded-2xl border-2 border-blue-200 flex items-center gap-2 shadow-sm" title="돌">
            <span className="text-xl">🪨</span>
            <span className="font-black text-blue-600">{userStats.inventory.stone}</span>
          </div>
          <div className="bg-rose-50 px-4 py-2 rounded-2xl border-2 border-rose-200 flex items-center gap-2 shadow-sm" title="벽돌">
            <span className="text-xl">🧱</span>
            <span className="font-black text-rose-600">{userStats.inventory.brick}</span>
          </div>
          <div className="bg-yellow-50 px-4 py-2 rounded-2xl border-2 border-yellow-200 flex items-center gap-2 shadow-sm" title="황금">
            <span className="text-xl">✨</span>
            <span className="font-black text-amber-600">{userStats.inventory.gold}</span>
          </div>
          
          <div className="flex items-center gap-1.5 ml-2">
            <button
              onClick={handleNewDayReset}
              className="flex items-center gap-1 px-4 py-2.5 bg-gradient-to-br from-yellow-300 to-orange-400 hover:from-yellow-400 hover:to-orange-500 text-white font-black rounded-2xl text-xs shadow-md active:scale-95 transition-all cursor-pointer border-b-4 border-orange-600"
              title="다음날 시뮬레이션을 진행하여 새로운 미션을 합니다"
            >
              <Sun className="w-4 h-4 text-white fill-white" />
              <span>☀️ 다음날</span>
            </button>
            <button
              onClick={handleFullReset}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-2xl text-slate-500 hover:text-slate-700 transition-colors border-2 border-slate-200 shadow-sm cursor-pointer active:scale-95"
              title="섬 초기화"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

      </header>

      {/* Main Workspace Layout (Bento structure) */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Habit Stats & Task Checklist (4 cols) */}
        <div className="md:col-span-4 flex flex-col gap-6">

          {/* Child's Task Section */}
          <TaskSection
            tasks={tasks}
            onAddTask={handleAddTask}
            onCompleteTask={handleCompleteTask}
            onDeleteTask={handleDeleteTask}
          />

          {/* Stats Summary Card */}
          <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border-b-8 border-slate-200">
            <h4 className="font-black text-slate-700 text-lg flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              <span>{userStats.name} 어린이의 습관 일지 📝</span>
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-3xl">
                <span className="text-xs font-bold text-slate-500">완료한 과제 총 개수</span>
                <span className="font-black text-slate-700 text-sm">{userStats.totalTasksCompleted}회 완료 🎉</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 border-2 border-slate-100 px-4 py-3 rounded-3xl">
                <span className="text-xs font-bold text-slate-500">배치된 섬 가구 개수</span>
                <span className="font-black text-slate-700 text-sm">{placedBuildings.length}개 설치 🔨</span>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-100/50 rounded-3xl p-4 shadow-sm">
                <span className="block text-xs font-black text-indigo-800 tracking-wider uppercase">성실 꿀팁 💡</span>
                <p className="text-xs font-bold leading-relaxed mt-1 text-slate-600">
                  매일 밤 꼼꼼하게 이 닦기나 숙제를 빠짐없이 실천하면 연속 달성 불꽃(🔥)이 활활 타올라요! 보상을 많이 모아 '빛나는 요정 성'에 도전해 봐요!
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Island Viewport & Material Catalog (8 cols) */}
        <div className="md:col-span-8 flex flex-col gap-6">
          <IslandCanvas
            placedBuildings={placedBuildings}
            inventory={userStats.inventory}
            level={userStats.level}
            onPlaceBuilding={handlePlaceBuilding}
            onDemolishBuilding={handleDemolishBuilding}
          />
        </div>

      </main>

      {/* --- Overlay Celebration / Level Up Modals --- */}
      <CelebrationOverlay
        reward={celebration}
        onClose={() => setCelebration(null)}
      />

      <LevelUpModal
        level={levelUpToShow ?? 1}
        onClose={() => setLevelUpToShow(null)}
      />
    </div>
  );
}
