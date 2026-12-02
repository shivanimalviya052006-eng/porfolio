import React, { useEffect, useRef, useState, useCallback } from 'react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

export const PelicanJourney: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0.14);
  const [activeStep, setActiveStep] = useState(0);
  const [wheelRotation, setWheelRotation] = useState(0);

  const pathRef = useRef<SVGPathElement | null>(null);
  const cyclistRef = useRef<SVGGElement | null>(null);
  const trailRef = useRef<SVGPathElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const totalLengthRef = useRef<number>(1200);

  // Milestone threshold triggers
  const milestoneFractions = [0.14, 0.38, 0.62, 0.86];
  const milestoneThresholds = [0.08, 0.32, 0.56, 0.80];

  // Sync active step based on progress
  const updateActiveStep = useCallback((prog: number) => {
    let closest = 0;
    if (prog >= 0.75) closest = 3;
    else if (prog >= 0.50) closest = 2;
    else if (prog >= 0.25) closest = 1;
    else closest = 0;
    setActiveStep(closest);
  }, []);

  // Update cyclist coordinates and orientation along the sine wave
  const applyCyclistTransform = useCallback((prog: number) => {
    const path = pathRef.current;
    const cyclist = cyclistRef.current;
    const trail = trailRef.current;
    if (!path || !cyclist) return;

    const totalLen = totalLengthRef.current;
    const currentDist = prog * totalLen;
    const pt = path.getPointAtLength(currentDist);
    const ptAhead = path.getPointAtLength(Math.min(totalLen, currentDist + 3));
    const angleRad = Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x);
    const angleDeg = (angleRad * 180) / Math.PI;

    cyclist.setAttribute('transform', `translate(${pt.x}, ${pt.y}) rotate(${angleDeg * 0.7})`);

    if (trail) {
      const offset = totalLen - currentDist;
      trail.style.strokeDashoffset = `${offset}`;
    }
  }, []);

  // Initialize total length
  useEffect(() => {
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      totalLengthRef.current = len;
      if (trailRef.current) {
        trailRef.current.style.strokeDasharray = `${len}`;
      }
      applyCyclistTransform(progress);
    }
  }, [applyCyclistTransform, progress]);

  // Smooth continuous animation loop
  useEffect(() => {
    const animate = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setProgress((prev) => {
          let next = prev + delta * 0.045; // gentle, elegant speed
          if (next > 1.0) next = 0.0;
          applyCyclistTransform(next);
          updateActiveStep(next);
          return next;
        });
        setWheelRotation((w) => (w + 6) % 360);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, applyCyclistTransform, updateActiveStep]);

  const handleJumpToStep = (index: number) => {
    const target = milestoneFractions[index];
    setProgress(target);
    applyCyclistTransform(target);
    setActiveStep(index);
  };

  const isReached = (idx: number) => {
    return progress >= milestoneThresholds[idx];
  };

  const isCurrentNear = (idx: number) => {
    return Math.abs(progress - milestoneFractions[idx]) < 0.12;
  };

  const wavePathD = "M 30,260 C 80,260 120,330 170,330 C 220,330 340,190 390,190 C 440,190 560,330 610,330 C 660,330 780,190 830,190 C 880,190 930,260 970,260";

  return (
    <div className="relative w-full rounded-3xl bg-[#0b0b0f] border border-white/10 p-4 sm:p-8 lg:p-10 overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
      {/* Ambient Atmospheric Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-900/10 via-[#fabc4d]/5 to-purple-900/10 blur-[130px] pointer-events-none" />

      {/* Quick Play/Pause & Replay Pill */}
      <div className="relative z-20 flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-label-mono text-[11px] uppercase tracking-wider text-stone-400">
            Interactive Timeline // Cycle to Reveal
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-stone-300 text-xs font-label-mono transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-xs">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleJumpToStep(0)}
            className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-stone-300 text-xs font-label-mono transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-xs">replay</span>
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* DESKTOP & TABLET VIEW: SINE WAVE WITH INTEGRATED REVEAL TEXT   */}
      {/* EXACT MATCH FOR SCREENSHOT WITH DYNAMIC REVEAL AS CYCLE ARRIVES */}
      {/* ============================================================== */}
      <div className="relative z-10 w-full hidden md:block select-none">
        <svg
          viewBox="0 0 1000 550"
          className="w-full h-auto max-h-[620px] overflow-visible"
        >
          <defs>
            {/* Luminous Trail Gradient */}
            <linearGradient id="sineWaveTrailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.2" />
              <stop offset="30%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#fabc4d" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="1" />
            </linearGradient>

            {/* Glowing filter */}
            <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Sine Wave Guide Line */}
          <path
            ref={pathRef}
            d={wavePathD}
            fill="none"
            stroke="#1e3250"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Dynamic Luminous Trail following the cycle */}
          <path
            ref={trailRef}
            d={wavePathD}
            fill="none"
            stroke="url(#sineWaveTrailGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#waveGlow)"
            strokeDasharray="1200"
            strokeDashoffset="1200"
          />

          {/* ========================================================== */}
          {/* 4 MILESTONE NODES (01, 02, 03, 04)                        */}
          {/* ========================================================== */}

          {/* NODE 01 (Bottom Trough: x=170, y=330) */}
          <g
            onClick={() => handleJumpToStep(0)}
            className="cursor-pointer group"
            transform="translate(170, 330)"
          >
            {isCurrentNear(0) && (
              <circle r="24" fill="#fabc4d" opacity="0.2" className="animate-ping" />
            )}
            <circle
              r="17"
              fill={isReached(0) ? '#181822' : '#121217'}
              stroke={isReached(0) ? '#fabc4d' : '#334155'}
              strokeWidth="2.5"
              className="transition-colors duration-500 shadow-lg"
            />
            <text
              textAnchor="middle"
              dy="5"
              fill={isReached(0) ? '#fabc4d' : '#64748b'}
              fontSize="12"
              fontFamily="Plus Jakarta Sans"
              fontWeight="700"
              className="transition-colors duration-500"
            >
              01
            </text>
          </g>

          {/* TEXT 01: BELOW NODE 01 */}
          <foreignObject
            x="50"
            y="370"
            width="250"
            height="170"
            className="overflow-visible"
          >
            <div
              onClick={() => handleJumpToStep(0)}
              className={`p-3 rounded-2xl cursor-pointer transition-all duration-700 ease-out transform ${
                isReached(0)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-25 translate-y-2 scale-95 hover:opacity-50'
              }`}
            >
              <h3
                className={`font-display-xl text-base lg:text-lg font-bold tracking-tight transition-colors duration-500 ${
                  isCurrentNear(0) ? 'text-[#fabc4d]' : 'text-white'
                }`}
              >
                {JOURNEY_MILESTONES[0].title}
              </h3>
              <p className="font-body-sm text-xs text-stone-300 leading-relaxed mt-1.5 font-light">
                {JOURNEY_MILESTONES[0].desc}
              </p>
            </div>
          </foreignObject>

          {/* NODE 02 (Top Crest: x=390, y=190) */}
          <g
            onClick={() => handleJumpToStep(1)}
            className="cursor-pointer group"
            transform="translate(390, 190)"
          >
            {isCurrentNear(1) && (
              <circle r="24" fill="#60a5fa" opacity="0.2" className="animate-ping" />
            )}
            <circle
              r="17"
              fill={isReached(1) ? '#181822' : '#121217'}
              stroke={isReached(1) ? '#60a5fa' : '#334155'}
              strokeWidth="2.5"
              className="transition-colors duration-500 shadow-lg"
            />
            <text
              textAnchor="middle"
              dy="5"
              fill={isReached(1) ? '#60a5fa' : '#64748b'}
              fontSize="12"
              fontFamily="Plus Jakarta Sans"
              fontWeight="700"
              className="transition-colors duration-500"
            >
              02
            </text>
          </g>

          {/* TEXT 02: ABOVE NODE 02 */}
          <foreignObject
            x="270"
            y="30"
            width="250"
            height="150"
            className="overflow-visible"
          >
            <div
              onClick={() => handleJumpToStep(1)}
              className={`p-3 rounded-2xl cursor-pointer transition-all duration-700 ease-out transform ${
                isReached(1)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-25 -translate-y-2 scale-95 hover:opacity-50'
              }`}
            >
              <h3
                className={`font-display-xl text-base lg:text-lg font-bold tracking-tight transition-colors duration-500 ${
                  isCurrentNear(1) ? 'text-[#60a5fa]' : 'text-white'
                }`}
              >
                {JOURNEY_MILESTONES[1].title}
              </h3>
              <p className="font-body-sm text-xs text-stone-300 leading-relaxed mt-1.5 font-light">
                {JOURNEY_MILESTONES[1].desc}
              </p>
            </div>
          </foreignObject>

          {/* NODE 03 (Bottom Trough: x=610, y=330) */}
          <g
            onClick={() => handleJumpToStep(2)}
            className="cursor-pointer group"
            transform="translate(610, 330)"
          >
            {isCurrentNear(2) && (
              <circle r="24" fill="#fb923c" opacity="0.2" className="animate-ping" />
            )}
            <circle
              r="17"
              fill={isReached(2) ? '#181822' : '#121217'}
              stroke={isReached(2) ? '#fb923c' : '#334155'}
              strokeWidth="2.5"
              className="transition-colors duration-500 shadow-lg"
            />
            <text
              textAnchor="middle"
              dy="5"
              fill={isReached(2) ? '#fb923c' : '#64748b'}
              fontSize="12"
              fontFamily="Plus Jakarta Sans"
              fontWeight="700"
              className="transition-colors duration-500"
            >
              03
            </text>
          </g>

          {/* TEXT 03: BELOW NODE 03 */}
          <foreignObject
            x="490"
            y="370"
            width="250"
            height="170"
            className="overflow-visible"
          >
            <div
              onClick={() => handleJumpToStep(2)}
              className={`p-3 rounded-2xl cursor-pointer transition-all duration-700 ease-out transform ${
                isReached(2)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-25 translate-y-2 scale-95 hover:opacity-50'
              }`}
            >
              <h3
                className={`font-display-xl text-base lg:text-lg font-bold tracking-tight transition-colors duration-500 ${
                  isCurrentNear(2) ? 'text-[#fb923c]' : 'text-white'
                }`}
              >
                {JOURNEY_MILESTONES[2].title}
              </h3>
              <p className="font-body-sm text-xs text-stone-300 leading-relaxed mt-1.5 font-light">
                {JOURNEY_MILESTONES[2].desc}
              </p>
            </div>
          </foreignObject>

          {/* NODE 04 (Top Crest: x=830, y=190) */}
          <g
            onClick={() => handleJumpToStep(3)}
            className="cursor-pointer group"
            transform="translate(830, 190)"
          >
            {isCurrentNear(3) && (
              <circle r="24" fill="#a78bfa" opacity="0.2" className="animate-ping" />
            )}
            <circle
              r="17"
              fill={isReached(3) ? '#181822' : '#121217'}
              stroke={isReached(3) ? '#a78bfa' : '#334155'}
              strokeWidth="2.5"
              className="transition-colors duration-500 shadow-lg"
            />
            <text
              textAnchor="middle"
              dy="5"
              fill={isReached(3) ? '#a78bfa' : '#64748b'}
              fontSize="12"
              fontFamily="Plus Jakarta Sans"
              fontWeight="700"
              className="transition-colors duration-500"
            >
              04
            </text>
          </g>

          {/* TEXT 04: ABOVE NODE 04 */}
          <foreignObject
            x="710"
            y="30"
            width="250"
            height="150"
            className="overflow-visible"
          >
            <div
              onClick={() => handleJumpToStep(3)}
              className={`p-3 rounded-2xl cursor-pointer transition-all duration-700 ease-out transform ${
                isReached(3)
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-25 -translate-y-2 scale-95 hover:opacity-50'
              }`}
            >
              <h3
                className={`font-display-xl text-base lg:text-lg font-bold tracking-tight transition-colors duration-500 ${
                  isCurrentNear(3) ? 'text-[#a78bfa]' : 'text-white'
                }`}
              >
                {JOURNEY_MILESTONES[3].title}
              </h3>
              <p className="font-body-sm text-xs text-stone-300 leading-relaxed mt-1.5 font-light">
                {JOURNEY_MILESTONES[3].desc}
              </p>
            </div>
          </foreignObject>

          {/* ========================================================== */}
          {/* THE CYCLIST RIG TRAVELING ALONG SINE WAVE                  */}
          {/* ========================================================== */}
          <g ref={cyclistRef} transform="translate(170, 330)">
            {/* Ambient ground shadow */}
            <ellipse cx="0" cy="24" rx="28" ry="6" fill="rgba(0,0,0,0.6)" />

            {/* Rear Wheel */}
            <g transform={`translate(-22, 10) rotate(${wheelRotation})`}>
              <circle r="14" fill="none" stroke="#fabc4d" strokeWidth="2.5" />
              <circle r="3" fill="#ffdead" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            </g>

            {/* Front Wheel */}
            <g transform={`translate(22, 10) rotate(${wheelRotation})`}>
              <circle r="14" fill="none" stroke="#fabc4d" strokeWidth="2.5" />
              <circle r="3" fill="#ffdead" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            </g>

            {/* Bike Frame */}
            <line x1="-22" y1="10" x2="-2" y2="8" stroke="#fabc4d" strokeWidth="3" strokeLinecap="round" />
            <line x1="-2" y1="8" x2="22" y2="10" stroke="#fabc4d" strokeWidth="3" strokeLinecap="round" />
            <line x1="-2" y1="8" x2="-10" y2="-6" stroke="#fabc4d" strokeWidth="3" strokeLinecap="round" />
            <line x1="-10" y1="-6" x2="15" y2="-7" stroke="#fabc4d" strokeWidth="3" strokeLinecap="round" />
            <line x1="15" y1="-7" x2="22" y2="10" stroke="#fabc4d" strokeWidth="3" strokeLinecap="round" />
            {/* Handlebars */}
            <line x1="15" y1="-7" x2="17" y2="-16" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 12,-18 L 20,-16 L 22,-13" fill="none" stroke="#fabc4d" strokeWidth="2.5" strokeLinecap="round" />
            {/* Saddle */}
            <path d="M -15,-7 C -12,-9 -7,-8 -3,-8" fill="none" stroke="#ffdead" strokeWidth="3.5" strokeLinecap="round" />

            {/* Cyclist Character */}
            <g transform="translate(-3, -12)">
              {/* Torso */}
              <ellipse cx="3" cy="-10" rx="14" ry="11" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
              {/* Scarf */}
              <path d="M 10,-13 Q 14,-7 19,-8 Q 13,-4 9,-9 Z" fill="#ef4444" />
              {/* Neck & Head */}
              <path d="M 8,-15 Q 14,-24 15,-31 Q 8,-27 7,-18 Z" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
              <circle cx="15" cy="-31" r="8" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
              {/* Eye */}
              <circle cx="17" cy="-33" r="2" fill="#0f172a" />
              <circle cx="17.6" cy="-33.6" r="0.6" fill="#ffffff" />
              {/* Beak / Visor */}
              <path d="M 20,-32 C 31,-33 41,-30 44,-27 C 39,-21 26,-18 18,-25 Z" fill="#fabc4d" stroke="#d97706" strokeWidth="1.2" />
              {/* Helmet */}
              <path d="M 9,-37 C 12,-41 20,-41 23,-37 Z" fill="#1e3a8a" />
              <line x1="7" y1="-36" x2="25" y2="-36" stroke="#fabc4d" strokeWidth="1.5" />
              {/* Arm reaching to handlebar */}
              <path d="M -1,-11 Q 7,-10 18,-6" fill="none" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      {/* ============================================================== */}
      {/* MOBILE ADAPTIVE VIEW (< 768px): RESPONSIVE CARDS + PROGRESS    */}
      {/* ============================================================== */}
      <div className="block md:hidden space-y-4">
        {/* Compact Wave Graphic on Mobile */}
        <div className="relative rounded-2xl bg-[#121218] p-3 border border-white/5 overflow-hidden">
          <svg
            viewBox="0 120 1000 260"
            className="w-full h-auto"
          >
            {/* Miniature Sine Wave */}
            <path
              d={wavePathD}
              fill="none"
              stroke="#1e3250"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Nodes */}
            {[
              { x: 170, y: 330, num: '01', color: '#fabc4d' },
              { x: 390, y: 190, num: '02', color: '#60a5fa' },
              { x: 610, y: 330, num: '03', color: '#fb923c' },
              { x: 830, y: 190, num: '04', color: '#a78bfa' },
            ].map((node, i) => (
              <g
                key={i}
                onClick={() => handleJumpToStep(i)}
                transform={`translate(${node.x}, ${node.y - 40})`}
                className="cursor-pointer"
              >
                <circle
                  r="20"
                  fill={isReached(i) ? '#1e293b' : '#0f172a'}
                  stroke={isReached(i) ? node.color : '#334155'}
                  strokeWidth="3"
                />
                <text
                  textAnchor="middle"
                  dy="6"
                  fill={isReached(i) ? node.color : '#64748b'}
                  fontSize="14"
                  fontWeight="bold"
                >
                  {node.num}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* 4 Revealed Cards Stack on Mobile */}
        <div className="space-y-3 pt-2">
          {JOURNEY_MILESTONES.map((m, idx) => (
            <div
              key={idx}
              onClick={() => handleJumpToStep(idx)}
              className={`p-4 rounded-2xl border transition-all duration-500 cursor-pointer ${
                isReached(idx)
                  ? isCurrentNear(idx)
                    ? 'bg-[#181822] border-[#fabc4d] shadow-[0_0_20px_rgba(250,188,77,0.2)] opacity-100 scale-[1.01]'
                    : 'bg-[#14141a] border-white/15 opacity-90'
                  : 'bg-[#0f0f14] border-white/5 opacity-30 scale-98'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className="px-2.5 py-0.5 rounded-full font-label-mono text-xs font-bold"
                  style={{
                    backgroundColor: isReached(idx) ? `${m.glowColor}25` : '#1f1f23',
                    color: isReached(idx) ? m.glowColor : '#64748b',
                  }}
                >
                  {m.number} · {m.year}
                </span>
                {isCurrentNear(idx) && (
                  <span className="text-[10px] font-label-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    CYCLIST HERE
                  </span>
                )}
              </div>
              <h4 className="font-display-xl text-sm sm:text-base text-white font-bold">
                {m.title}
              </h4>
              <p className="font-body-sm text-xs text-stone-300 leading-relaxed mt-1">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
