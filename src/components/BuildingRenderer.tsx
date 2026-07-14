/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface BuildingRendererProps {
  templateId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
}

export const BuildingRenderer: React.FC<BuildingRendererProps> = ({
  templateId,
  size = 'md',
  animated = true,
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
    xl: 'w-40 h-40',
  };

  const getAnimationProps = (type: 'sway' | 'spin' | 'float' | 'pulse' | 'glow' | 'bounce') => {
    if (!animated) return {};
    switch (type) {
      case 'sway':
        return {
          animate: { rotate: [-1, 2, -2, 1, -1] },
          transition: { repeat: Infinity, duration: 6, ease: 'easeInOut' },
        };
      case 'spin':
        return {
          animate: { rotate: 360 },
          transition: { repeat: Infinity, duration: 15, ease: 'linear' },
        };
      case 'float':
        return {
          animate: { y: [0, -3, 0] },
          transition: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
        };
      case 'pulse':
        return {
          animate: { scale: [1, 1.03, 1] },
          transition: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        };
      case 'glow':
        return {
          animate: { opacity: [0.4, 0.9, 0.4] },
          transition: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
        };
      case 'bounce':
        return {
          animate: { y: [0, -4, 0] },
          transition: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' },
        };
      default:
        return {};
    }
  };

  // Render SVG based on building type
  const renderSVG = () => {
    switch (templateId) {
      case 'oak_tree':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Trunk */}
            <rect x="46" y="60" width="8" height="25" rx="3" fill="#854d0e" />
            <path d="M 46 75 C 40 78, 38 82, 35 85 L 65 85 C 62 82, 60 78, 54 75 Z" fill="#713f12" />
            
            {/* Leaves Layers */}
            <motion.g {...getAnimationProps('sway')} style={{ transformOrigin: '50px 75px' }}>
              {/* Back leaves */}
              <circle cx="50" cy="38" r="28" fill="#065f46" />
              <circle cx="34" cy="46" r="22" fill="#047857" />
              <circle cx="66" cy="46" r="22" fill="#047857" />
              
              {/* Front leaves */}
              <circle cx="50" cy="34" r="24" fill="#10b981" />
              <circle cx="36" cy="42" r="18" fill="#34d399" />
              <circle cx="64" cy="42" r="18" fill="#34d399" />
              <circle cx="50" cy="44" r="16" fill="#6ee7b7" />
              
              {/* Cute Little Apples */}
              <circle cx="42" cy="35" r="3" fill="#ef4444" />
              <circle cx="60" cy="48" r="3" fill="#ef4444" />
              <circle cx="50" cy="25" r="3" fill="#ef4444" />
            </motion.g>
          </svg>
        );

      case 'flower_garden':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
            {/* Ground Soil Patch */}
            <ellipse cx="50" cy="75" rx="38" ry="15" fill="#78350f" />
            <ellipse cx="50" cy="73" rx="34" ry="12" fill="#a16207" opacity="0.6" />

            {/* Flowers */}
            <g>
              {/* Stem 1 (Pink) */}
              <path d="M 30 75 Q 26 55 28 42" stroke="#059669" strokeWidth="3" fill="none" />
              <path d="M 28 62 Q 22 62 25 58" stroke="#059669" strokeWidth="2.5" fill="none" />
              <motion.g {...getAnimationProps('sway')} style={{ transformOrigin: '28px 42px' }}>
                <circle cx="28" cy="42" r="10" fill="#ec4899" />
                <circle cx="28" cy="32" r="7" fill="#f472b6" />
                <circle cx="38" cy="42" r="7" fill="#f472b6" />
                <circle cx="28" cy="52" r="7" fill="#f472b6" />
                <circle cx="18" cy="42" r="7" fill="#f472b6" />
                <circle cx="28" cy="42" r="4.5" fill="#fef08a" />
              </motion.g>

              {/* Stem 2 (Yellow) */}
              <path d="M 52 75 Q 54 50 52 35" stroke="#059669" strokeWidth="3" fill="none" />
              <path d="M 52 58 Q 58 56 55 52" stroke="#059669" strokeWidth="2.5" fill="none" />
              <motion.g {...getAnimationProps('sway')} style={{ transformOrigin: '52px 35px' }}>
                <circle cx="52" cy="35" r="8" fill="#eab308" />
                <circle cx="52" cy="27" r="6" fill="#fde047" />
                <circle cx="60" cy="35" r="6" fill="#fde047" />
                <circle cx="52" cy="43" r="6" fill="#fde047" />
                <circle cx="44" cy="35" r="6" fill="#fde047" />
                <circle cx="52" cy="35" r="4.5" fill="#ea580c" />
              </motion.g>

              {/* Stem 3 (Purple) */}
              <path d="M 72 75 Q 76 60 70 48" stroke="#059669" strokeWidth="3" fill="none" />
              <motion.g {...getAnimationProps('sway')} style={{ transformOrigin: '70px 48px' }}>
                <circle cx="70" cy="48" r="9" fill="#8b5cf6" />
                <circle cx="70" cy="39" r="6.5" fill="#a78bfa" />
                <circle cx="79" cy="48" r="6.5" fill="#a78bfa" />
                <circle cx="70" cy="57" r="6.5" fill="#a78bfa" />
                <circle cx="61" cy="48" r="6.5" fill="#a78bfa" />
                <circle cx="70" cy="48" r="4" fill="#fef08a" />
              </motion.g>
            </g>

            {/* Fluttering Butterfly */}
            {animated && (
              <motion.g
                animate={{
                  x: [0, 15, -10, 0],
                  y: [0, -12, -5, 0],
                  rotate: [0, 15, -10, 0],
                }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                style={{ transformOrigin: '35px 25px' }}
              >
                <ellipse cx="35" cy="25" rx="1.5" ry="4" fill="#1e293b" />
                {/* Wings */}
                <ellipse cx="32" cy="22" rx="3.5" ry="3" fill="#f97316" />
                <ellipse cx="38" cy="22" rx="3.5" ry="3" fill="#f97316" />
                <ellipse cx="32" cy="27" rx="2.5" ry="2" fill="#fb923c" />
                <ellipse cx="38" cy="27" rx="2.5" ry="2" fill="#fb923c" />
              </motion.g>
            )}
          </svg>
        );

      case 'crystal_lake':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
            {/* Shimmering Pond Base */}
            <ellipse cx="50" cy="65" rx="42" ry="24" fill="#0891b2" />
            <ellipse cx="48" cy="63" rx="38" ry="20" fill="#06b6d4" />
            <ellipse cx="46" cy="61" rx="34" ry="16" fill="#22d3ee" />

            {/* Sparkles / Shiny Water lines */}
            {animated && (
              <g>
                <motion.line
                  x1="30" y1="58" x2="45" y2="58"
                  stroke="#ffffff" strokeWidth="2" strokeLinecap="round"
                  animate={{ opacity: [0.2, 0.8, 0.2] }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                />
                <motion.line
                  x1="52" y1="68" x2="68" y2="68"
                  stroke="#ffffff" strokeWidth="2" strokeLinecap="round"
                  animate={{ opacity: [0.8, 0.2, 0.8] }}
                  transition={{ repeat: Infinity, duration: 2.2 }}
                />
                <motion.line
                  x1="40" y1="64" x2="55" y2="64"
                  stroke="#e0f7fa" strokeWidth="1.5" strokeLinecap="round"
                  animate={{ opacity: [0.4, 0.9, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </g>
            )}

            {/* Swimming Little Duck */}
            <motion.g
              animate={animated ? {
                x: [-15, 15, -15],
                scaleX: [1, -1, 1],
              } : {}}
              transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
              style={{ transformOrigin: '50px 58px' }}
            >
              {/* Duck Body */}
              <ellipse cx="50" cy="58" rx="8" ry="5.5" fill="#fbbf24" />
              {/* Head */}
              <circle cx="56" cy="51" r="4.5" fill="#fbbf24" />
              {/* Beak */}
              <polygon points="59,50 63,51 59,53" fill="#f97316" />
              {/* Eye */}
              <circle cx="56.5" cy="50" r="0.6" fill="#0f172a" />
              {/* Wing */}
              <path d="M 46 57 Q 50 52 51 58 Z" fill="#f59e0b" />
            </motion.g>

            {/* Rocks around the lake */}
            <ellipse cx="14" cy="68" rx="6" ry="4" fill="#94a3b8" />
            <ellipse cx="15" cy="67" rx="4" ry="2.5" fill="#cbd5e1" />
            <ellipse cx="84" cy="62" rx="7" ry="5" fill="#64748b" />
            <ellipse cx="85" cy="61" rx="5" ry="3" fill="#94a3b8" />
            <ellipse cx="78" cy="73" rx="5" ry="3.5" fill="#475569" />
          </svg>
        );

      case 'cozy_cabin':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Ground green grass */}
            <ellipse cx="50" cy="80" rx="38" ry="12" fill="#047857" opacity="0.4" />

            {/* Chimney & Smoke */}
            <rect x="70" y="24" width="8" height="18" fill="#475569" />
            <rect x="68" y="22" width="12" height="3" fill="#334155" />
            
            {/* Smoke Particles */}
            {animated && (
              <g>
                <motion.circle
                  cx="74" cy="18" r="3" fill="#cbd5e1" opacity="0.8"
                  animate={{ y: [-3, -15], x: [74, 78, 72], opacity: [0.8, 0], scale: [1, 1.5] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeOut', delay: 0 }}
                />
                <motion.circle
                  cx="74" cy="18" r="4" fill="#e2e8f0" opacity="0.8"
                  animate={{ y: [-3, -20], x: [74, 70, 76], opacity: [0.8, 0], scale: [1, 2] }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut', delay: 0.7 }}
                />
              </g>
            )}

            {/* Cabin Main Body (Logs) */}
            <rect x="25" y="42" width="50" height="36" rx="3" fill="#78350f" />
            {/* Log horizontal lines */}
            <line x1="25" y1="49" x2="75" y2="49" stroke="#451a03" strokeWidth="2.5" />
            <line x1="25" y1="58" x2="75" y2="58" stroke="#451a03" strokeWidth="2.5" />
            <line x1="25" y1="67" x2="75" y2="67" stroke="#451a03" strokeWidth="2.5" />

            {/* Cute Door */}
            <rect x="34" y="54" width="13" height="24" rx="2" fill="#b45309" />
            <circle cx="43" cy="66" r="1.5" fill="#eab308" /> {/* Brass doorknob */}

            {/* Yellow Window with light */}
            <rect x="54" y="50" width="12" height="12" rx="2" fill="#fef08a" stroke="#451a03" strokeWidth="2" />
            <line x1="60" y1="50" x2="60" y2="62" stroke="#451a03" strokeWidth="1.5" />
            <line x1="54" y1="56" x2="66" y2="56" stroke="#451a03" strokeWidth="1.5" />

            {/* Slanted Roof */}
            <polygon points="18,44 50,16 82,44" fill="#a855f7" stroke="#6b21a8" strokeWidth="1" />
            {/* Roof Shingles trim */}
            <polygon points="18,44 22,44 50,20 78,44 82,44" fill="#c084fc" />
            {/* Little heart badge on roof */}
            <path d="M 50 28 C 48 24, 44 24, 44 28 C 44 32, 50 35, 50 35 C 50 35, 56 32, 56 28 C 56 24, 52 24, 50 28 Z" fill="#ec4899" />
          </svg>
        );

      case 'brick_house':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Ground Bush */}
            <ellipse cx="20" cy="76" rx="12" ry="8" fill="#15803d" />
            <ellipse cx="80" cy="76" rx="12" ry="8" fill="#15803d" />

            {/* Main House Base (Brick Wall) */}
            <rect x="22" y="44" width="56" height="36" rx="2" fill="#b91c1c" />
            {/* Brick Lines */}
            <g opacity="0.3" stroke="#fca5a5" strokeWidth="1">
              <line x1="22" y1="51" x2="78" y2="51" />
              <line x1="22" y1="58" x2="78" y2="58" />
              <line x1="22" y1="65" x2="78" y2="65" />
              <line x1="22" y1="72" x2="78" y2="72" />
              {/* Vertical offset bricks */}
              <line x1="32" y1="44" x2="32" y2="51" />
              <line x1="52" y1="44" x2="52" y2="51" />
              <line x1="72" y1="44" x2="72" y2="51" />
              <line x1="42" y1="51" x2="42" y2="58" />
              <line x1="62" y1="51" x2="62" y2="58" />
              <line x1="32" y1="58" x2="32" y2="65" />
              <line x1="52" y1="58" x2="52" y2="65" />
              <line x1="72" y1="58" x2="72" y2="65" />
              <line x1="42" y1="65" x2="42" y2="72" />
              <line x1="62" y1="65" x2="62" y2="72" />
            </g>

            {/* Bright Door */}
            <rect x="42" y="54" width="16" height="26" rx="1" fill="#f97316" />
            {/* Circular Glass Pane */}
            <circle cx="50" cy="62" r="3" fill="#e0f2fe" stroke="#1e293b" strokeWidth="1" />
            <circle cx="55" cy="70" r="1.2" fill="#fbbf24" />

            {/* Left Window */}
            <rect x="28" y="52" width="10" height="12" rx="1.5" fill="#fef08a" stroke="#7f1d1d" strokeWidth="1.5" />
            <line x1="33" y1="52" x2="33" y2="64" stroke="#7f1d1d" />
            {/* Right Window */}
            <rect x="62" y="52" width="10" height="12" rx="1.5" fill="#fef08a" stroke="#7f1d1d" strokeWidth="1.5" />
            <line x1="67" y1="52" x2="67" y2="64" stroke="#7f1d1d" />

            {/* Steep Triangular Roof */}
            <polygon points="14,46 50,14 86,46" fill="#dc2626" />
            {/* Attic Window */}
            <circle cx="50" cy="32" r="5" fill="#e0f2fe" stroke="#991b1b" strokeWidth="2" />
            <line x1="50" y1="27" x2="50" y2="37" stroke="#991b1b" />
            <line x1="45" y1="32" x2="55" y2="32" stroke="#991b1b" />
          </svg>
        );

      case 'windmill':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Windmill Base Tower */}
            <polygon points="38,80 43,30 57,30 62,80" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
            <polygon points="40,78 44,32 56,32 60,78" fill="#e2e8f0" />
            
            {/* Red Dome Roof */}
            <path d="M 42 30 C 42 20, 58 20, 58 30 Z" fill="#ef4444" />

            {/* Cozy small windows */}
            <rect x="46" y="38" width="8" height="8" rx="1" fill="#1e293b" />
            <rect x="47" y="39" width="6" height="6" rx="0.5" fill="#fde047" />
            <rect x="46" y="54" width="8" height="8" rx="1" fill="#1e293b" />
            <rect x="47" y="55" width="6" height="6" rx="0.5" fill="#fde047" />

            {/* Little Door at the bottom */}
            <path d="M 46 80 A 4 4 0 0 1 54 80 Z" fill="#7c2d12" />

            {/* Rotating Windmill Blades */}
            <motion.g
              {...getAnimationProps('spin')}
              style={{ transformOrigin: '50px 30px' }}
            >
              {/* Center Axle */}
              <circle cx="50" cy="30" r="5" fill="#64748b" />
              <circle cx="50" cy="30" r="2.5" fill="#1e293b" />

              {/* Four Blades */}
              {/* Blade 1 (Top) */}
              <line x1="50" y1="30" x2="50" y2="3" stroke="#334155" strokeWidth="2.5" />
              <polygon points="47,15 53,15 52,4 48,4" fill="#fb923c" opacity="0.9" />
              
              {/* Blade 2 (Right) */}
              <line x1="50" y1="30" x2="77" y2="30" stroke="#334155" strokeWidth="2.5" />
              <polygon points="65,27 65,33 76,32 76,28" fill="#fb923c" opacity="0.9" />
              
              {/* Blade 3 (Bottom) */}
              <line x1="50" y1="30" x2="50" y2="57" stroke="#334155" strokeWidth="2.5" />
              <polygon points="47,45 53,45 52,56 48,56" fill="#fb923c" opacity="0.9" />
              
              {/* Blade 4 (Left) */}
              <line x1="50" y1="30" x2="23" y2="30" stroke="#334155" strokeWidth="2.5" />
              <polygon points="35,27 35,33 24,32 24,28" fill="#fb923c" opacity="0.9" />
            </motion.g>
          </svg>
        );

      case 'fountain':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Ground plaza circle */}
            <ellipse cx="50" cy="76" rx="42" ry="14" fill="#94a3b8" />
            <ellipse cx="50" cy="74" rx="38" ry="12" fill="#cbd5e1" />

            {/* Lower Basin */}
            <ellipse cx="50" cy="68" rx="28" ry="8" fill="#475569" stroke="#334155" strokeWidth="1" />
            <ellipse cx="50" cy="66" rx="26" ry="6" fill="#0891b2" />

            {/* Middle Pillar */}
            <rect x="46" y="44" width="8" height="23" fill="#64748b" />
            <ellipse cx="50" cy="64" rx="6" ry="2" fill="#475569" />

            {/* Upper Basin */}
            <ellipse cx="50" cy="46" rx="16" ry="4" fill="#475569" stroke="#334155" strokeWidth="1" />
            <ellipse cx="50" cy="44" rx="14" ry="3.2" fill="#0891b2" />

            {/* Water jets springing up (animated) */}
            {animated && (
              <g>
                {/* Center High Spout */}
                <motion.path
                  d="M 50 44 Q 50 15 47 18"
                  stroke="#e0f7fa" strokeWidth="3" fill="none" strokeLinecap="round"
                  animate={{ d: ["M 50 44 Q 50 20 48 22", "M 50 44 Q 50 12 46 14", "M 50 44 Q 50 20 48 22"] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                />
                {/* Left Spout */}
                <motion.path
                  d="M 48 44 Q 38 25 34 50"
                  stroke="#22d3ee" strokeWidth="2" fill="none" strokeLinecap="round"
                  animate={{ d: ["M 48 44 Q 38 30 35 50", "M 48 44 Q 36 22 32 50", "M 48 44 Q 38 30 35 50"] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                />
                {/* Right Spout */}
                <motion.path
                  d="M 52 44 Q 62 25 66 50"
                  stroke="#22d3ee" strokeWidth="2" fill="none" strokeLinecap="round"
                  animate={{ d: ["M 52 44 Q 62 30 65 50", "M 52 44 Q 64 22 68 50", "M 52 44 Q 62 30 65 50"] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut', delay: 0.3 }}
                />

                {/* Splashing Droplets */}
                <motion.circle
                  cx="42" cy="56" r="1.5" fill="#ffffff"
                  animate={{ y: [0, -10, 10], x: [0, -4, -8], opacity: [1, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="58" cy="56" r="1.5" fill="#ffffff"
                  animate={{ y: [0, -8, 8], x: [0, 4, 8], opacity: [1, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeOut', delay: 0.2 }}
                />
              </g>
            )}
            
            {/* Water Glisten on top */}
            <circle cx="50" cy="43" r="2" fill="#ffffff" />
          </svg>
        );

      case 'lighthouse':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Rocky Foundation Cliff */}
            <path d="M 22 84 Q 25 74 38 74 L 62 74 Q 75 74 78 84 Z" fill="#475569" />
            <path d="M 28 84 Q 32 78 44 78 L 56 78 Q 68 78 72 84 Z" fill="#64748b" />

            {/* Lighthouse Main Shaft (Red/White Stripes) */}
            <polygon points="42,75 45,28 55,28 58,75" fill="#ffffff" />
            {/* Red stripe sections */}
            <polygon points="43,62 44,50 56,50 57,62" fill="#ef4444" />
            <polygon points="44.4,39 45,28 55,28 55.6,39" fill="#ef4444" />

            {/* Entry door */}
            <path d="M 48 75 A 2 2 0 0 1 52 75 Z" fill="#1e293b" />

            {/* Windows */}
            <rect x="48" y="44" width="4" height="6" rx="0.5" fill="#1e293b" />
            <rect x="48.5" y="45" width="3" height="4" rx="0.3" fill="#fbbf24" />

            {/* Top Balcony Railing */}
            <rect x="42" y="25" width="16" height="3" fill="#334155" />
            <line x1="43" y1="25" x2="43" y2="28" stroke="#334155" strokeWidth="1" />
            <line x1="47" y1="25" x2="47" y2="28" stroke="#334155" strokeWidth="1" />
            <line x1="50" y1="25" x2="50" y2="28" stroke="#334155" strokeWidth="1" />
            <line x1="53" y1="25" x2="53" y2="28" stroke="#334155" strokeWidth="1" />
            <line x1="57" y1="25" x2="57" y2="28" stroke="#334155" strokeWidth="1" />

            {/* Light Cabin Room */}
            <rect x="46" y="16" width="8" height="9" fill="#334155" />
            <rect x="47" y="17" width="6" height="7" fill="#fbbf24" />

            {/* Lighthouse Peak Cap */}
            <polygon points="44,16 50,6 56,16" fill="#ef4444" />

            {/* Glowing Light Beam (animated) */}
            {animated && (
              <motion.polygon
                points="50,20 10,2 10,38"
                fill="url(#lighthouse-glow)"
                opacity="0.35"
                style={{ transformOrigin: '50px 20px' }}
                animate={{
                  rotate: [0, 15, -15, 0],
                  opacity: [0.35, 0.5, 0.25, 0.35],
                }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
              />
            )}

            {/* Gradients */}
            <defs>
              <linearGradient id="lighthouse-glow" x1="1" y1="0.5" x2="0" y2="0.5">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="0" />
                <stop offset="100%" stopColor="#fef08a" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
        );

      case 'wonder_castle':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
            {/* Stone Ground Platform */}
            <rect x="18" y="74" width="64" height="10" rx="2" fill="#475569" />
            <rect x="22" y="72" width="56" height="3" fill="#64748b" />

            {/* Center Main Arch Structure */}
            <rect x="35" y="44" width="30" height="30" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
            {/* Castle brick lines */}
            <line x1="35" y1="52" x2="65" y2="52" stroke="#64748b" strokeWidth="1" />
            <line x1="35" y1="60" x2="65" y2="60" stroke="#64748b" strokeWidth="1" />
            <line x1="35" y1="68" x2="65" y2="68" stroke="#64748b" strokeWidth="1" />

            {/* Crenellations (Top ridges of the center wall) */}
            <rect x="35" y="40" width="5" height="4" fill="#64748b" />
            <rect x="43" y="40" width="5" height="4" fill="#64748b" />
            <rect x="51" y="40" width="5" height="4" fill="#64748b" />
            <rect x="59" y="40" width="6" height="4" fill="#64748b" />

            {/* Center Golden Gate Portal */}
            <path d="M 44 74 L 44 58 A 6 6 0 0 1 56 58 L 56 74 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
            <line x1="50" y1="52" x2="50" y2="74" stroke="#78350f" />
            <circle cx="47" cy="66" r="1" fill="#fef08a" />
            <circle cx="53" cy="66" r="1" fill="#fef08a" />

            {/* Left Tower */}
            <rect x="22" y="32" width="13" height="42" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <polygon points="20,32 28.5,14 37,32" fill="#a855f7" />
            
            {/* Left Flag waving */}
            <motion.polygon
              points="28.5,14 28.5,5 39,9.5"
              fill="#ef4444"
              style={{ transformOrigin: '28.5px 14px' }}
              animate={animated ? { skewY: [-3, 3, -3] } : {}}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            />

            {/* Right Tower */}
            <rect x="65" y="32" width="13" height="42" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
            <polygon points="63,32 71.5,14 80,32" fill="#a855f7" />

            {/* Right Flag waving */}
            <motion.polygon
              points="71.5,14 71.5,5 82,9.5"
              fill="#ef4444"
              style={{ transformOrigin: '71.5px 14px' }}
              animate={animated ? { skewY: [3, -3, 3] } : {}}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
            />

            {/* Small cozy tower windows */}
            <rect x="26" y="42" width="5" height="8" rx="1.5" fill="#1e293b" />
            <rect x="27" y="43" width="3" height="5" rx="0.5" fill="#fbbf24" />
            <rect x="69" y="42" width="5" height="8" rx="1.5" fill="#1e293b" />
            <rect x="70" y="43" width="3" height="5" rx="0.5" fill="#fbbf24" />

            {/* Magical sparkles around the magical castle */}
            {animated && (
              <g>
                <motion.circle
                  cx="50" cy="28" r="1.5" fill="#fef08a"
                  animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.2, 1, 0.2] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                />
                <motion.circle
                  cx="32" cy="24" r="1.2" fill="#a78bfa"
                  animate={{ scale: [0.5, 1.4, 0.5], opacity: [0.2, 0.9, 0.2] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.4 }}
                />
                <motion.circle
                  cx="68" cy="24" r="1.2" fill="#a78bfa"
                  animate={{ scale: [0.5, 1.4, 0.5], opacity: [0.2, 0.9, 0.2] }}
                  transition={{ repeat: Infinity, duration: 1.8, delay: 0.8 }}
                />
              </g>
            )}
          </svg>
        );

      case 'gold_statue':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
            {/* Red & Gold Round Pedestal */}
            <ellipse cx="50" cy="78" rx="30" ry="10" fill="#991b1b" stroke="#7f1d1d" strokeWidth="1" />
            <ellipse cx="50" cy="75" rx="28" ry="8" fill="#dc2626" />
            <ellipse cx="50" cy="72" rx="24" ry="6" fill="#fbbf24" />

            {/* Golden Maneki-Neko Lucky Cat Body (Glowing) */}
            <motion.g {...getAnimationProps('pulse')} style={{ transformOrigin: '50px 55px' }}>
              {/* Back Tail */}
              <path d="M 66 60 Q 75 52 70 42 Q 66 42 66 50" stroke="#f59e0b" strokeWidth="4" fill="none" strokeLinecap="round" />

              {/* Main Body */}
              <ellipse cx="50" cy="56" rx="16" ry="18" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
              {/* Cute white belly bib */}
              <ellipse cx="50" cy="61" rx="10" ry="9" fill="#fffbeb" />

              {/* Head */}
              <circle cx="50" cy="38" r="13" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
              
              {/* Left Ear */}
              <polygon points="38,34 35,22 45,30" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
              <polygon points="39,32 37,25 43,29" fill="#f472b6" />
              
              {/* Right Ear */}
              <polygon points="62,34 65,22 55,30" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
              <polygon points="61,32 63,25 57,29" fill="#f472b6" />

              {/* Face Details */}
              {/* Eyes */}
              <circle cx="45" cy="36" r="1.5" fill="#1e293b" />
              <circle cx="55" cy="36" r="1.5" fill="#1e293b" />
              {/* Cheeks */}
              <ellipse cx="43" cy="39" rx="2.5" ry="1.5" fill="#f472b6" opacity="0.8" />
              <ellipse cx="57" cy="39" rx="2.5" ry="1.5" fill="#f472b6" opacity="0.8" />
              {/* Nose/Mouth */}
              <circle cx="50" cy="38" r="0.8" fill="#9a3412" />
              <path d="M 48 40 Q 50 42 52 40" stroke="#9a3412" strokeWidth="1" fill="none" />

              {/* Left hand holding a giant gold coin (Koban) */}
              <ellipse cx="34" cy="54" rx="4" ry="4" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
              <ellipse cx="50" cy="58" rx="5.5" ry="8" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
              <rect x="47.5" y="54" width="5" height="8" rx="1" fill="#f59e0b" />
              <text x="50" y="60.5" fontSize="5" fontWeight="bold" fill="#78350f" textAnchor="middle">吉</text>

              {/* Right waving hand */}
              <motion.g
                animate={animated ? { rotate: [-10, 20, -10] } : {}}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                style={{ transformOrigin: '64px 50px' }}
              >
                <path d="M 60 52 C 64 52, 68 44, 68 38 C 64 38, 62 46, 60 48 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
                <circle cx="65" cy="39" r="2.5" fill="#f472b6" />
              </motion.g>
            </motion.g>

            {/* Sparkle effects on gold */}
            {animated && (
              <g>
                <motion.path
                  d="M 22 25 L 26 25 M 24 23 L 24 27" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round"
                  animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0 }}
                />
                <motion.path
                  d="M 76 28 L 80 28 M 78 26 L 78 30" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round"
                  animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                />
              </g>
            )}
          </svg>
        );

      default:
        return (
          <div className="w-full h-full bg-slate-200 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center">
            <span className="text-xs text-slate-400">?</span>
          </div>
        );
    }
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]}`}>
      {renderSVG()}
    </div>
  );
};
