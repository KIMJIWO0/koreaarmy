import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, DoorOpen, Compass, ShieldAlert, Map, HardHat, FileText, Check, ShieldCheck } from "lucide-react";
import { Clue } from "../types";
import { LOCATIONS } from "../data/gameData";

interface RoomSelectProps {
  onNavigate: (page: string) => void;
  clues: Clue[];
  key?: string;
}

export default function RoomSelect({ onNavigate, clues }: RoomSelectProps) {
  
  // Helper to count clues discovered in each distinct location
  const getDiscoveredCluesCount = (locationId: string) => {
    switch (locationId) {
      case "barracks":
        return clues.filter((c) => ["sq2_lockedLocker", "sq3_hiddenRifle", "sq4_dvdSecret"].includes(c.id)).length;
      case "hallway":
        return clues.filter((c) => ["sq1_erasedLog"].includes(c.id)).length;
      case "duty":
        return clues.filter((c) => ["item_storage_key"].includes(c.id)).length; // Key item as proxy clue
      case "warehouse":
        return clues.filter((c) => ["sq5_storageTrace"].includes(c.id)).length;
      default:
        return 0;
    }
  };

  const getDiscoveredTotalClues = (locationId: string) => {
    switch (locationId) {
      case "barracks": return 3;
      case "hallway": return 1;
      case "duty": return 1; // Key item
      case "warehouse": return 1;
      default: return 0;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto select-none px-4 md:px-0">
      
      {/* Home Navigation button */}
      <button
        onClick={() => onNavigate("home")}
        className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-white transition duration-250"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        <span>감찰 상황실 홈으로</span>
      </button>

      {/* Main Title Headers with military subtitle */}
      <div className="mb-10 text-center md:text-left">
        <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-[#cf2727] border border-red-500/20 px-3 py-1 rounded bg-red-950/10 mb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red-650 animate-ping" />
          <span>감찰상황 포렌식 통제부</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-zinc-50 tracking-tight leading-none">
          수사 대지 <span className="text-[#cf2727]">종합 상황지도</span>
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-zinc-400 font-sans max-w-2xl leading-relaxed">
          실종된 K2 일반 소총을 찾기 위하여 소대 주요 5개 독립 수색 노드를 자유롭게 탐구하십시오. <br />
          <b>선형적인 방 해금이나 한계 이동은 완벽하게 배제되었습니다.</b> 각 위치는 수색대원의 자유 의지에 따라 반복해서 방문할 수 있습니다.
        </p>
      </div>

      {/* Dynamic tactical blueprint radar grid view */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
        {LOCATIONS.map((loc) => {
          const count = getDiscoveredCluesCount(loc.id);
          const total = getDiscoveredTotalClues(loc.id);
          const isComplete = total > 0 && count === total;

          // Target page mapping depending on location id
          let targetPage = "roomSelect";
          if (loc.id === "barracks") targetPage = "barracks";
          if (loc.id === "hallway") targetPage = "hallway";
          if (loc.id === "duty") targetPage = "duty";
          if (loc.id === "warehouse") targetPage = "warehouse";
          if (loc.id === "deduction") targetPage = "deduction";

          return (
            <motion.button
              key={loc.id}
              whileHover={{ y: -5 }}
              onClick={() => onNavigate(targetPage)}
              className={`relative min-h-[300px] overflow-hidden rounded-3xl border p-6 text-left shadow-2xl transition-all duration-300 flex flex-col justify-between ${
                loc.id === "deduction"
                  ? clues.length >= 6
                    ? "border-red-500/50 bg-red-950/10 hover:bg-red-950/20"
                    : "border-zinc-800 bg-zinc-950/30 hover:border-zinc-700 hover:bg-zinc-950/50"
                  : isComplete 
                    ? "border-emerald-500/30 bg-emerald-950/5 hover:border-emerald-500/50 hover:bg-emerald-950/10"
                    : "border-zinc-800 bg-zinc-950/65 hover:border-amber-500/50 hover:bg-zinc-950"
              }`}
            >
              {/* Radar circular beam background accent */}
              <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_25%_25%,rgba(239,68,68,0.02),transparent_40%)] pointer-events-none" />

              <div className="relative z-10 w-full mb-6">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 flex-wrap gap-2">
                  <span className="font-mono text-[9px] text-zinc-500 tracking-wider">
                    {loc.time}
                  </span>
                  <div className="flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase uppercase">
                    {loc.id === "deduction" ? (
                      clues.length >= 6 ? (
                        <span className="text-red-500 animate-pulse">● 종합 판단 개방</span>
                      ) : (
                        <span className="text-zinc-650 text-zinc-600">● 지목 조건 대기 ({clues.length}/6)</span>
                      )
                    ) : isComplete ? (
                      <span className="text-emerald-400 flex items-center gap-1"><ShieldCheck size={11} />수색 완결</span>
                    ) : (
                      <span className="text-amber-500 animate-pulse">● 수색 중</span>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#cf2727] font-black block">
                    {loc.id === "deduction" ? "종합 지목 상황판" : `독립 조사 구소 #${loc.id.toUpperCase()}`}
                  </span>
                  <h3 className="text-xl font-black text-white mt-1">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans leading-relaxed mt-2.5">
                    {loc.subtitle}
                  </p>
                </div>
              </div>

              <div className="relative z-10 w-full mt-auto">
                <p className="text-xs text-zinc-500 leading-relaxed font-sans mb-5">
                  {loc.description}
                </p>

                {/* Status card footprint */}
                {loc.id !== "deduction" ? (
                  <div className="flex items-center justify-between rounded-xl bg-zinc-900/40 border border-zinc-800/80 p-3 text-xs">
                    <span className="text-zinc-500 font-sans">획득한 단서:</span>
                    <span className="font-mono font-bold">
                      <span className={isComplete ? "text-emerald-400" : "text-zinc-300"}>
                        {count}
                      </span>{" "}
                      / {total}개
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between rounded-xl bg-zinc-900/40 border border-zinc-805 p-3 text-xs">
                    <span className="text-zinc-500 font-sans">단서 동조율:</span>
                    <span className="font-mono font-black text-[#cf2727]">
                      {Math.round((clues.length / 6) * 100)}%
                    </span>
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Persistence and layout guard info notice */}
      <div className="rounded-2xl border border-zinc-850 bg-zinc-90 w-full bg-zinc-950/20 p-5 mt-6 relative overflow-hidden flex flex-col md:flex-row items-center gap-4">
        <Compass className="text-zinc-500 shrink-0 select-none animate-spin [animation-duration:16s]" />
        <div>
          <h4 className="text-xs font-bold text-zinc-300">포렌식 가이드라인:</h4>
          <p className="text-[11px] leading-relaxed text-zinc-500 mt-1 max-w-4xl font-sans">
            분실 병기(K2 소총) 상태는 <b>'1. 생활관'</b>의 천장을 통해 수색 복원할 수 있습니다. 
            하지만 이준철 이병이 소총을 환풍구 내벽에 은닉하기까지의 묵인 관계망과 진짜 배후 동정을 완수하려면, 
            <b>'3. 당직실'</b>에서 획득한 열쇠로 <b>'4. 창고'</b>를 수납하고, <b>'2. 복도'</b>의 비상등 커버 속 UV 자외선 투영을 끝까지 대조 포획해 오셔야 합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
