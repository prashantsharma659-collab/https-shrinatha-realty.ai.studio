import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  SlidersHorizontal, 
  Sparkles, 
  Layers, 
  Zap, 
  Building2, 
  Eye, 
  EyeOff,
  FastForward
} from 'lucide-react';

export interface TimelineMilestoneConfig {
  selectedYear: number;
  minProgressThreshold: number;
  activeStatusFilter: 'all' | 'operational' | 'advanced' | 'mid' | 'early';
  showGhostedUnreached: boolean;
  filterMode: 'year' | 'progress';
}

interface ProgressTimelineSliderProps {
  timelineConfig: TimelineMilestoneConfig;
  onConfigChange: (newConfig: TimelineMilestoneConfig) => void;
  totalProjectsCount: number;
  activeMatchingCount: number;
  operationalCount: number;
}

export const TIMELINE_YEAR_NOTCHES = [
  { year: 2020, label: '2020', phase: 'Master Planning', description: 'DSIRDA Master Plan 2040 gazetted, trunk utility designs finalized' },
  { year: 2022, label: '2022', phase: 'Trunk Infrastructure', description: 'ABCD Command Centre completed, 22.5 km² activation zone ducts operational' },
  { year: 2024, label: '2024', phase: 'Power & Solar Grid', description: '1,000+ MW solar grid synchronized, water desalination link complete' },
  { year: 2025, label: '2025 (Active)', phase: 'Expressway & Town Planning', description: 'NH-751 Expressway final surfacing, TP1/TP2 road pegs & boundary plots' },
  { year: 2026, label: '2026 (Anchor)', phase: 'Airport & Semiconductor Fab', description: 'Navagam Airport Phase-1 flights & Tata Fab cleanroom equipment fitout' },
  { year: 2028, label: '2028', phase: 'Rapid Metro & Logistics', description: 'MRTS Rapid Transit alignment on NH-751 median & freight rail depot' },
  { year: 2030, label: '2030+', phase: 'Smart Metropolis', description: 'Commercial wafer fab mass output, 5GW solar capacity, 2M+ population ecosystem' }
];

export const ProgressTimelineSlider: React.FC<ProgressTimelineSliderProps> = ({
  timelineConfig,
  onConfigChange,
  totalProjectsCount,
  activeMatchingCount,
  operationalCount
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1800); // ms per step

  // Auto-play timeline loop
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        onConfigChange({
          ...timelineConfig,
          selectedYear: timelineConfig.selectedYear >= 2030 ? 2020 : timelineConfig.selectedYear + 1
        });
      }, playbackSpeed);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, timelineConfig, playbackSpeed, onConfigChange]);

  const currentNotch = TIMELINE_YEAR_NOTCHES.find(n => n.year === timelineConfig.selectedYear) || 
    TIMELINE_YEAR_NOTCHES.reduce((prev, curr) => 
      Math.abs(curr.year - timelineConfig.selectedYear) < Math.abs(prev.year - timelineConfig.selectedYear) ? curr : prev
    );

  const handleYearChange = (year: number) => {
    onConfigChange({
      ...timelineConfig,
      selectedYear: year,
      filterMode: 'year'
    });
  };

  const handleProgressSliderChange = (progress: number) => {
    onConfigChange({
      ...timelineConfig,
      minProgressThreshold: progress,
      filterMode: 'progress'
    });
  };

  return (
    <div className="bg-gradient-to-r from-[#FAF6EC] via-white to-[#FAF3E0] border-2 border-[#D8CAAB] rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DAC1] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#8C4A00] text-white flex items-center justify-center shadow-xs">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-sm sm:text-base text-[#1F180E]">
                Dholera SIR Progress & Milestone Timeline Slider
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-[10px] font-bold font-mono">
                {activeMatchingCount} / {totalProjectsCount} Catalysts Active
              </span>
            </div>
            <p className="text-[11px] text-[#6E6252]">
              Drag or play the timeline slider to filter project markers based on construction status, readiness milestones, and target delivery years.
            </p>
          </div>
        </div>

        {/* Filter Mode Switcher & Ghosting Toggle */}
        <div className="flex items-center gap-2">
          {/* Mode Pill Switch */}
          <div className="flex items-center bg-[#FAF6EC] p-1 rounded-xl border border-[#D8CAAB]">
            <button
              onClick={() => onConfigChange({ ...timelineConfig, filterMode: 'year' })}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                timelineConfig.filterMode === 'year'
                  ? 'bg-[#8C4A00] text-white shadow-2xs font-bold'
                  : 'text-[#5E5343] hover:text-[#1F180E]'
              }`}
            >
              <Calendar className="w-3 h-3" />
              <span>Year Horizon</span>
            </button>
            <button
              onClick={() => onConfigChange({ ...timelineConfig, filterMode: 'progress' })}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                timelineConfig.filterMode === 'progress'
                  ? 'bg-[#8C4A00] text-white shadow-2xs font-bold'
                  : 'text-[#5E5343] hover:text-[#1F180E]'
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>% Completion</span>
            </button>
          </div>

          {/* Ghosted markers toggle */}
          <button
            onClick={() => onConfigChange({ ...timelineConfig, showGhostedUnreached: !timelineConfig.showGhostedUnreached })}
            title={timelineConfig.showGhostedUnreached ? 'Ghosting Incomplete Projects' : 'Strictly Hiding Incomplete Projects'}
            className={`p-1.5 rounded-xl border text-xs transition cursor-pointer flex items-center gap-1 ${
              timelineConfig.showGhostedUnreached 
                ? 'bg-amber-100 border-amber-300 text-[#8C4A00] font-bold' 
                : 'bg-white border-[#D8CAAB] text-[#6E6252]'
            }`}
          >
            {timelineConfig.showGhostedUnreached ? <Eye className="w-3.5 h-3.5 text-[#8C4A00]" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline text-[10px]">
              {timelineConfig.showGhostedUnreached ? 'Ghosting Future' : 'Strict Filter'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Slider Area */}
      {timelineConfig.filterMode === 'year' ? (
        /* YEAR TIMELINE SLIDER */
        <div className="space-y-3">
          {/* Active Milestone Card Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white border border-[#D8CAAB] shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="font-serif font-extrabold text-lg sm:text-xl text-[#8C4A00] bg-[#FAF3E0] px-3 py-0.5 rounded-lg border border-[#D8CAAB]">
                Year {timelineConfig.selectedYear}
              </span>
              <div>
                <span className="text-[11px] font-bold text-[#1F180E] block">
                  {currentNotch.phase}
                </span>
                <span className="text-[10px] text-[#6E6252] block truncate max-w-sm sm:max-w-md">
                  {currentNotch.description}
                </span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-1.5 ml-auto">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                  isPlaying 
                    ? 'bg-amber-600 text-white animate-pulse' 
                    : 'bg-[#8C4A00] hover:bg-[#733C00] text-white'
                }`}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pause Auto-Play' : 'Play Timeline'}</span>
              </button>

              <button
                onClick={() => handleYearChange(2020)}
                title="Reset to 2020"
                className="p-1.5 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#5E5343] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setPlaybackSpeed(prev => prev === 1800 ? 900 : 1800)}
                title="Toggle playback speed"
                className={`px-2 py-1 rounded-xl border text-[10px] font-bold cursor-pointer ${
                  playbackSpeed === 900 
                    ? 'bg-amber-200 border-amber-400 text-[#8C4A00]' 
                    : 'bg-[#FAF6EC] border-[#D8CAAB] text-[#6E6252]'
                }`}
              >
                <span className="flex items-center gap-0.5">
                  <FastForward className="w-3 h-3" />
                  {playbackSpeed === 900 ? '2x' : '1x'}
                </span>
              </button>
            </div>
          </div>

          {/* Interactive Range Slider with Year Ticks */}
          <div className="relative px-2 pt-2 pb-6">
            <input
              type="range"
              min="2020"
              max="2030"
              step="1"
              value={timelineConfig.selectedYear}
              onChange={(e) => handleYearChange(parseInt(e.target.value))}
              className="w-full h-3 bg-[#E5DAC1] rounded-lg appearance-none cursor-pointer accent-[#8C4A00] focus:outline-none"
            />

            {/* Year Notches Labels */}
            <div className="flex justify-between items-center text-[10px] text-[#6E6252] font-semibold mt-1 px-1">
              {TIMELINE_YEAR_NOTCHES.map(notch => {
                const isSelected = notch.year === timelineConfig.selectedYear;
                const isPastOrCurrent = notch.year <= timelineConfig.selectedYear;
                return (
                  <button
                    key={notch.year}
                    onClick={() => handleYearChange(notch.year)}
                    className={`flex flex-col items-center group cursor-pointer transition ${
                      isSelected 
                        ? 'text-[#8C4A00] font-bold scale-110' 
                        : isPastOrCurrent ? 'text-[#1F180E]' : 'text-stone-400'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full mb-1 transition ${
                      isSelected ? 'bg-[#8C4A00] ring-4 ring-amber-200' : isPastOrCurrent ? 'bg-emerald-600' : 'bg-stone-300'
                    }`} />
                    <span>{notch.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* COMPLETION PROGRESS SLIDER */
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white border border-[#D8CAAB] shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="font-serif font-extrabold text-lg sm:text-xl text-[#8C4A00] bg-[#FAF3E0] px-3 py-0.5 rounded-lg border border-[#D8CAAB]">
                ≥ {timelineConfig.minProgressThreshold}%
              </span>
              <div>
                <span className="text-[11px] font-bold text-[#1F180E] block">
                  Minimum Execution Readiness Filter
                </span>
                <span className="text-[10px] text-[#6E6252] block">
                  Only displaying infrastructure projects that have reached or surpassed this progress percentage.
                </span>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { label: 'All (0%+)', val: 0 },
                { label: 'In Execution (≥50%)', val: 50 },
                { label: 'Advanced (≥75%)', val: 75 },
                { label: 'Operational (≥95%)', val: 95 }
              ].map(preset => (
                <button
                  key={preset.val}
                  onClick={() => handleProgressSliderChange(preset.val)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                    timelineConfig.minProgressThreshold === preset.val
                      ? 'bg-[#8C4A00] text-white shadow-2xs'
                      : 'bg-[#FAF6EC] hover:bg-[#F3ECD8] text-[#5E5343] border border-[#D8CAAB]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative px-2 pt-2 pb-2">
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={timelineConfig.minProgressThreshold}
              onChange={(e) => handleProgressSliderChange(parseInt(e.target.value))}
              className="w-full h-3 bg-[#E5DAC1] rounded-lg appearance-none cursor-pointer accent-[#8C4A00] focus:outline-none"
            />
            <div className="flex justify-between text-[10px] text-[#6E6252] font-semibold mt-1">
              <span>0% (Early Planning / DPR)</span>
              <span>50% (Active Civil Fitout)</span>
              <span>75% (Advanced Execution)</span>
              <span>100% (Fully Operational)</span>
            </div>
          </div>
        </div>
      )}

      {/* Quick Milestone Status Filter Pills Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5DAC1]/70 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase text-[#7A6E5D] mr-1">
            Status Filter:
          </span>

          {[
            { id: 'all', label: `All Milestones (${totalProjectsCount})` },
            { id: 'operational', label: `Operational (${operationalCount})` },
            { id: 'advanced', label: 'Advanced (75-94%)' },
            { id: 'mid', label: 'Active Civil (50-74%)' },
            { id: 'early', label: 'Planning / DPR (<50%)' }
          ].map(pill => {
            const isActive = timelineConfig.activeStatusFilter === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => onConfigChange({ ...timelineConfig, activeStatusFilter: pill.id as any })}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#1F180E] text-white font-bold shadow-2xs'
                    : 'bg-white hover:bg-[#FAF6EC] text-[#5E5343] border border-[#D8CAAB]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Reset button */}
        <button
          onClick={() => onConfigChange({
            selectedYear: 2026,
            minProgressThreshold: 0,
            activeStatusFilter: 'all',
            showGhostedUnreached: true,
            filterMode: 'year'
          })}
          className="text-[10px] text-[#8C4A00] hover:underline font-bold flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Horizon</span>
        </button>
      </div>
    </div>
  );
};
