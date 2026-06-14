import React, { useEffect, useState } from "react";
import { Menu, BookOpen, Map, Lock, Compass, Check, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Clue } from "../types";
import { getNotebookEvidenceList, getCriticalCluesCount } from "../utils/clueMap";

interface HudProps {
  onOpenMenu: () => void;
  onOpenNotebook?: () => void;
  onOpenDialogue?: () => void;
  cluesCount: number;
  totalClues: number;
  onNavigate: (page: string) => void;
  clues: Clue[];
  currentPage: string;
}

export default function Hud({ 
  onOpenMenu, 
  onOpenNotebook,
  onOpenDialogue,
  cluesCount,
  totalClues,
  onNavigate,
  clues,
  currentPage
}: HudProps) {
  const [timeStr, setTimeStr] = useState("00:10:00");
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    let seconds = 600; // 00:10:00 equivalent
    const interval = setInterval(() => {
      seconds += 1;
      const hrs = Math.floor(seconds / 3600) % 24;
      const mins = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      
      const format = (val: number) => String(val).padStart(2, "0");
      setTimeStr(`${format(hrs)}:${format(mins)}:${format(secs)}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isWarehouseUnlocked = clues.some((c) => c.id === "sq5_storageTrace");
  
  const criticalCount = getCriticalCluesCount(clues);
  const notebookItems = getNotebookEvidenceList(clues);
  const collectedNotebookCount = notebookItems.filter(c => c.collected).length;
  
  const isDeductionUnlocked = criticalCount >= 6;

  const handleTravel = (targetPage: string, isUnlocked: boolean) => {
    if (!isUnlocked) return;
    setMapOpen(false);
    onNavigate(targetPage);
  };

  const travelLocations = [
    { id: "barracks", name: "1. 생활관 (내무실)", page: "barracks", unlocked: true },
    { id: "hallway", name: "2. 복도 (연결통로)", page: "hallway", unlocked: true },
    { id: "duty", name: "3. 당직실 (지휘소)", page: "duty", unlocked: true },
    { 
      id: "warehouse", 
      name: "4. 창고 (보일러실)", 
      page: "warehouse", 
      unlocked: isWarehouseUnlocked,
      lockMessage: "복도 군화 자국 감식 후 해금" 
    },
    { 
      id: "deduction", 
      name: "5. 추리보드 (최종심)", 
      page: "deduction", 
      unlocked: isDeductionUnlocked,
      lockMessage: `해결도 ${criticalCount}/6 확보 필요` 
    },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex items-start justify-between p-5 text-zinc-100 md:p-8 select-none">
      {/* 2004.05.13 Rec Status */}
      <div className="font-mono text-xs leading-relaxed tracking-[0.2em] text-zinc-400">
        <div className="flex items-center gap-2 text-red-500 font-bold">
          <span className="h-2.5 w-2.5 rounded-full bg-red-600 animate-ping" />
          <span className="h-2.5 w-2.5 rounded-full bg-red-600 absolute" />
          PLAY [REC]
        </div>
        <div className="text-zinc-200 mt-1">2004.07.21</div>
        <div className="text-emerald-500 font-bold">{timeStr} AM</div>
      </div>

      {/* Clues progress and navigation button */}
      <div className="relative flex items-center gap-2.5 md:gap-3">
        {/* Permanent Map Quick travel trigger */}
        <button
          onClick={() => setMapOpen(!mapOpen)}
          className={`group flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold backdrop-blur-md transition ${
            mapOpen 
              ? "border-red-500/50 bg-red-950/25 text-red-400 font-extrabold" 
              : "border-zinc-700 bg-zinc-950/60 text-zinc-300 hover:border-red-500/50 hover:text-red-400"
          }`}
        >
          <Map size={14} className={mapOpen ? "text-red-400 animate-pulse" : "text-zinc-400 group-hover:text-red-400"} />
          <span>🗺 지도</span>
        </button>

        {onOpenNotebook && (
          <button
            onClick={onOpenNotebook}
            className="group flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950/60 px-4 py-2.5 text-xs font-semibold text-zinc-300 backdrop-blur-md transition hover:border-emerald-500/50 hover:text-emerald-400 hover:bg-emerald-950/10"
          >
            <BookOpen size={14} className="text-zinc-400 group-hover:text-emerald-400 transition-colors" />
            단서 수첩 <span className="text-emerald-400 font-extrabold">({collectedNotebookCount}/12)</span>
          </button>
        )}

        {onOpenDialogue && collectedNotebookCount === 12 && (
          <button
            onClick={onOpenDialogue}
            className="group flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950/60 px-4 py-2.5 text-xs font-semibold text-zinc-300 backdrop-blur-md transition hover:border-[#cf2727]/55 hover:text-red-400 hover:bg-red-955/10"
          >
            <MessageSquare size={14} className="text-zinc-400 group-hover:text-red-400 transition-colors animate-pulse" />
            <span>대화하기</span>
          </button>
        )}

        <button
          onClick={onOpenMenu}
          className="group flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950/60 px-4 py-2.5 text-xs font-semibold text-zinc-300 backdrop-blur-md transition hover:border-zinc-300 hover:text-white hover:bg-zinc-900/40"
        >
          <Menu size={14} />
          <span>메뉴</span>
        </button>

        {/* Map Travel Dropdown Card Popover */}
        <AnimatePresence>
          {mapOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute right-0 top-14 w-72 rounded-2xl border border-zinc-850 bg-zinc-950 p-4 shadow-2xl z-50 text-left"
            >
              <div className="flex items-center justify-between border-b border-zinc-900 pb-2.5 mb-3">
                <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 font-bold flex items-center gap-1">
                  <Compass size={11} className="animate-spin duration-1000" /> GP-0318 FACILITY MAP
                </span>
                <span className="text-[9px] font-mono font-bold text-red-500 uppercase">INSTANT TRAVEL</span>
              </div>

              <div className="space-y-1.5">
                {travelLocations.map((loc) => {
                  const isCurrent = currentPage === loc.id || (loc.id === "deduction" && currentPage === "accusation");
                  return (
                    <button
                      key={loc.id}
                      onClick={() => handleTravel(loc.page, loc.unlocked)}
                      disabled={isCurrent}
                      className={`w-full py-2 px-3 rounded-lg flex items-center justify-between text-xs transition duration-200 border ${
                        isCurrent
                          ? "border-emerald-500/10 bg-emerald-950/5 text-emerald-400 font-extrabold cursor-default"
                          : !loc.unlocked
                            ? "border-zinc-900/50 bg-zinc-950/40 text-zinc-600 cursor-not-allowed opacity-50"
                            : "border-zinc-900/60 hover:border-red-500/20 bg-zinc-900/45 hover:bg-red-950/5 text-zinc-300 hover:text-white"
                      }`}
                    >
                      <span className="truncate">{loc.name}</span>
                      <div className="flex items-center shrink-0">
                        {isCurrent ? (
                          <span className="text-[9px] font-mono font-black border border-emerald-500/20 px-1 rounded bg-emerald-950/30 text-emerald-400">CURRENT</span>
                        ) : !loc.unlocked ? (
                          <div className="flex items-center gap-1 font-mono text-[8px] text-zinc-650 text-zinc-500 font-bold">
                            <Lock size={10} className="text-zinc-650" />
                            <span>{loc.lockMessage}</span>
                          </div>
                        ) : (
                          <span className="text-[9px] font-mono font-bold text-red-400">MOVE ➔</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-zinc-900 flex justify-between items-center text-[9px] font-mono text-zinc-500 leading-normal">
                <span>* 잠금 구소는 연계 수사가 완료되면 활성화됩니다.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
