import React, { useState } from "react";
import { ArrowLeft, Lock, Unlock, Search, Power, Clipboard, Box, Trash2, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Clue } from "../../types";

// @ts-ignore
import warehouseImg from "../../assets/images/warehouse_cctv_1780556657333.png";

interface WarehouseProps {
  key?: string;
  onNavigate: (page: string) => void;
  clues: Clue[];
  addClue: (clue: Clue) => void;
  onDiscoverClue: (clueId: string, imageName: string, title: string, description: string) => void;
  hasStorageKey: boolean;
}

const SUB_ITEMS: Record<string, {
  title: string;
  desc: string;
  note: string;
  imageName: string;
}> = {
  movedBox: {
    title: "이동된 상자",
    desc: "상자가 최근에 옮겨진 흔적이 있다. 무엇인가를 숨기거나 옮기려 한 듯 흙먼지 위에 쓸린 궤적이 뚜렷합니다.",
    note: "창고 상자 — 상자들의 어색한 이동 흔적은 있으나 상자 내부는 비어 있음.",
    imageName: "warehouse_box.png"
  },
  floorDust: {
    title: "끊긴 발자국",
    desc: "군화 자국은 창고 입구까지만 선명하고, 안쪽에서는 흐려진다. 누군가 오래 머문 흔적은 없다.",
    note: "창고 발자국 — 이종혁은 창고에 들어왔지만 오래 머물지는 않았다.",
    imageName: "warehouse_dust.png"
  },
  entranceRecord: {
    title: "창고 출입 기록표",
    desc: "22:20 근처에 임의로 누락된 기록이 있다. 이종혁이 당시 기동 서명을 기재하지 않고 은폐하려 한 흔적이 완연합니다.",
    note: "이종혁 — 창고 무단 기동 사실을 기재하지 않았다. 은폐 정황이 의심된다.",
    imageName: "warehouse_record.png"
  },
  leeTrace: {
    title: "이종혁 방문 흔적",
    desc: "창고 안쪽 선반 구석에 놓인 보일러 공정 조절 밸브 덮개입니다. 쌓인 먼지 표면에 장갑을 착용한 채 슬쩍 문질러 닦아 기계를 작동시키거나 만진 흔적이 있습니다.",
    note: "이종혁 흔적 — 이종혁 상병이 사건 시간대 전후로 창고를 은밀히 방문해 무언가를 다루거나 조작했음을 분명히 하는 흔적입니다.",
    imageName: "warehouse_lee_trace.png"
  }
};

export default function Warehouse({
  onNavigate,
  clues,
  addClue,
  onDiscoverClue,
  hasStorageKey,
}: WarehouseProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [flashlightOn, setFlashlightOn] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  // States to track investigation progress
  const [warehouseUnlocked, setWarehouseUnlocked] = useState(false);
  const [visitedItems, setVisitedItems] = useState<string[]>([]);
  const [activeSubModal, setActiveSubModal] = useState<string | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const isCollected = (id: string) => clues.some((c) => c.id === id);

  // Lockout check: Hallway bootprint (sq5_storageTrace) must be collected first
  if (!isCollected("sq5_storageTrace")) {
    return (
      <div className="w-full max-w-5xl mx-auto px-4 select-none text-zinc-100">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6 relative z-30">
          <button
            onClick={() => onNavigate("roomSelect")}
            className="group flex items-center gap-2 text-xs font-bold text-zinc-200 hover:text-white transition py-2 px-4 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl pointer-events-auto cursor-pointer"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-red-500" />
            <span>뒤로가기 (이동수사)</span>
          </button>
          <span className="font-mono text-[10px] tracking-wide text-zinc-500 font-bold uppercase border-l-2 border-red-500 pl-2">
            수사위치: 4. 보일러 공구 창고 (WAREHOUSE)
          </span>
        </div>

        <div className="relative min-h-[500px] rounded-3xl border border-zinc-800 bg-zinc-950 p-8 flex flex-col items-center justify-center text-center shadow-2xl">
          <div className="h-16 w-16 rounded-full bg-red-950/20 border border-red-500/20 flex items-center justify-center text-red-500 mb-6 animate-pulse">
            <Lock size={28} />
          </div>
          <h3 className="text-xl font-black text-white">창고 진입 제한 및 연계 수사 제어</h3>
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-sans max-w-xl">
            [경고] 수사 진행 제어: 복도 바닥의 군화 자국 감식([SQ-05A] 복도의 군화 자국)이 선행되어야만 창고의 흙먼지 밀도와 출입 대조 수사를 연계할 수 있습니다.
          </p>
          <button
            onClick={() => onNavigate("roomSelect")}
            className="mt-8 px-6 py-3 bg-zinc-900 border border-[#cf2727]/30 hover:border-[#cf2727] text-zinc-350 hover:text-white text-xs font-bold tracking-wider uppercase rounded-xl transition cursor-pointer"
          >
            지도 상황판으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  const handleObjectClick = (itemKey: string) => {
    setSelectedHotspot(itemKey);
    setActiveSubModal(itemKey);
  };

  const handleSubModalRecord = () => {
    if (!activeSubModal) return;
    const itemKey = activeSubModal;
    
    // Add to visited if not already
    const newVisited = visitedItems.includes(itemKey) 
      ? visitedItems 
      : [...visitedItems, itemKey];
    
    setVisitedItems(newVisited);
    setActiveSubModal(null);
    setSelectedHotspot(null);

    // If all 4 items are investigated, trigger compiling the main clue
    if (newVisited.length === 4 && !isCollected("sq6_warehouseTrace")) {
      setTimeout(() => {
        onDiscoverClue(
          "sq6_warehouseTrace",
          "weapon_log_erased.png",
          "창고의 은폐 흔적",
          "이종혁 — 창고 무단 출입 사실을 대조표에 기재하지 않았다. 상자들의 어색한 적재 이동 등 완연한 은폐 흔적으로 거취 의혹이 증폭됩니다."
        );
      }, 500);
    }
  };

  const renderSubItemSketch = (keyStr: string) => {
    switch (keyStr) {
      case "movedBox":
        return (
          <svg viewBox="0 0 120 100" className="w-28 h-24 stroke-amber-500 fill-none" strokeWidth="1.5">
            <rect x="20" y="30" width="40" height="40" rx="3" className="fill-zinc-900 stroke-amber-500" />
            <path d="M 20 50 H 60 M 40 30 V 70" />
            <rect x="55" y="45" width="45" height="40" rx="2" className="fill-zinc-950 stroke-zinc-550" />
            <path d="M 55 65 H 100 M 77 45 V 85" strokeWidth="0.5" />
            <path d="M 10 75 Q 40 85 90 85" stroke="red" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        );
      case "floorDust":
        return (
          <svg viewBox="0 0 100 120" className="w-24 h-28 stroke-emerald-500 fill-none" strokeWidth="1.5">
            <path d="M 50 15 C 35 20 35 45 40 55 C 33 62 33 78 35 95 C 35 105 65 105 65 95 C 67 78 67 62 60 55 C 65 45 65 20 50 15" strokeDasharray="3 3" />
            <path d="M 20 70 C 12 75 12 90 15 98" strokeWidth="1" stroke="#4f4f4f" strokeDasharray="1 3" />
            <line x1="30" y1="110" x2="70" y2="110" stroke="red" strokeWidth="1" strokeDasharray="3 2" />
            <text x="50" y="118" textAnchor="middle" className="fill-zinc-500 text-[8px] font-mono leading-none">점검 한계선</text>
          </svg>
        );
      case "entranceRecord":
        return (
          <svg viewBox="0 0 100 120" className="w-24 h-28 stroke-blue-400 fill-none" strokeWidth="1.5">
            <rect x="15" y="10" width="70" height="100" rx="4" className="fill-zinc-900" />
            <rect x="35" y="5" width="30" height="10" rx="1" className="fill-zinc-800" />
            <line x1="25" y1="30" x2="75" y2="30" strokeWidth="1.5" />
            <line x1="25" y1="45" x2="75" y2="45" strokeDasharray="2 2" />
            <line x1="25" y1="60" x2="75" y2="60" className="stroke-red-500" />
            <line x1="25" y1="75" x2="75" y2="75" strokeDasharray="2 2" />
            <text x="50" y="95" textAnchor="middle" className="fill-blue-400 text-[8px] font-mono">[22:20 누락]</text>
          </svg>
        );
      case "leeTrace":
        return (
          <svg viewBox="0 0 120 100" className="w-28 h-24 stroke-amber-500 fill-none" strokeWidth="1.5">
            <circle cx="60" cy="50" r="25" className="fill-zinc-950 stroke-zinc-700" />
            <circle cx="60" cy="50" r="10" className="fill-zinc-900 stroke-amber-500" />
            <path d="M 60 10 V 90 M 20 50 H 100" strokeWidth="1" strokeDasharray="2 4" />
            <path d="M 40 40 Q 60 20 80 40" stroke="red" strokeWidth="1" />
            <text x="60" y="85" textAnchor="middle" className="fill-amber-500 text-[8px] font-mono">VALVE / CONTROL</text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 select-none text-zinc-100">
      
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6 relative z-35">
        <button
          onClick={() => onNavigate("roomSelect")}
          className="group flex items-center gap-2 text-xs font-bold text-zinc-200 hover:text-white transition py-2 px-4 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl pointer-events-auto cursor-pointer"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-red-500" />
          <span>뒤로가기 (이동수사)</span>
        </button>
        <span className="font-mono text-[10px] tracking-wide text-zinc-500 font-bold uppercase border-l-2 border-red-500 pl-2">
          수사위치: 4. 보일러 공구 창고 (WAREHOUSE)
        </span>
      </div>

      <div className="grid gap-6">
        {/* Main Viewport Container */}
        <div className="relative min-h-[540px] rounded-3xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
          
          {/* Tactical border frame */}
          <div className="absolute inset-0 pointer-events-none z-20 border-2 border-zinc-900 rounded-3xl" />

          {/* MAIN INTERACTIVE AREA */}
          <div className="relative z-10 flex-1 rounded-2xl bg-zinc-900 border border-zinc-850 overflow-hidden flex items-center justify-center">
            
            {!warehouseUnlocked ? (
              /* CASE A: WAREHOUSE IS LOCKED */
              <div className="flex flex-col items-center justify-center text-center p-8 max-w-md my-12">
                <div className="h-14 w-14 rounded-full bg-red-950/20 border border-red-500/25 flex items-center justify-center text-red-400 mb-4 animate-pulse shadow-lg">
                  <Lock size={26} />
                </div>
                <h3 className="text-lg font-black text-white">4. 공구 창고 입구 잠김</h3>
                <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed font-sans">
                  보일러실 및 피복 관리를 위한 공구실 무거운 철문이 군용 다이얼 자용쇄로 완전히 밀폐되어 굳게 잠겨있습니다. <br />
                  이 문의 걸쇠를 열기 위해서는 <strong>[보일러 공구 창고 열쇠]</strong>가 반드시 필요합니다.
                </p>

                {hasStorageKey ? (
                  <button
                    onClick={() => setWarehouseUnlocked(true)}
                    className="mt-6 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-black text-xs font-black tracking-widest uppercase rounded-xl transition flex items-center gap-2 shadow-lg animate-bounce"
                  >
                    <Unlock size={14} />
                    <span>소지한 보일러 열쇠로 창고 열기</span>
                  </button>
                ) : (
                  <div className="mt-5 px-4 py-2 bg-red-950/20 border border-red-500/10 rounded-lg text-[10px] text-red-400 font-mono tracking-wider">
                    [ ※ 소지품 구함: 당직실 인사기록부 파일철을 조사하여 창고 열쇠를 먼저 확보하십시오 ]
                  </div>
                )}
              </div>
            ) : (
              /* CASE B: WAREHOUSE UNLOCKED - FIRST-PERSON PANNING VIEW */
              <div
                ref={containerRef}
                onMouseMove={handleMouseMove}
                className="relative w-full h-full min-h-[400px] cursor-crosshair overflow-hidden"
              >
                {/* Background image loaded */}
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-300 transform scale-[1.03]"
                  style={{
                    backgroundImage: `url(${warehouseImg})`,
                  }}
                >
                  {/* Hotspot 1: 이동된 상자 */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleObjectClick("movedBox")}
                    className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                    style={{ top: "42%", left: "22%" }}
                  >
                    <div className={`flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                      visitedItems.includes("movedBox") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                    }`}>
                      <span className={`text-[10px] font-mono font-bold ${
                        visitedItems.includes("movedBox") ? "text-emerald-400" : "text-amber-500"
                      }`}>
                        {visitedItems.includes("movedBox") ? "분석 완료" : "[조사하기]"}
                      </span>
                    </div>
                  </motion.button>

                  {/* Hotspot 2: 바닥 먼지 자국 */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleObjectClick("floorDust")}
                    className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                    style={{ top: "70%", left: "48%" }}
                  >
                    <div className={`flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                      visitedItems.includes("floorDust") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                    }`}>
                      <span className={`text-[10px] font-mono font-bold ${
                        visitedItems.includes("floorDust") ? "text-emerald-400" : "text-amber-500"
                      }`}>
                        {visitedItems.includes("floorDust") ? "분석 완료" : "[조사하기]"}
                      </span>
                    </div>
                  </motion.button>

                  {/* Hotspot 3: 창고 출입 기록표 */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleObjectClick("entranceRecord")}
                    className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                    style={{ top: "32%", left: "72%" }}
                  >
                    <div className={`flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                      visitedItems.includes("entranceRecord") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                    }`}>
                      <span className={`text-[10px] font-mono font-bold ${
                        visitedItems.includes("entranceRecord") ? "text-emerald-400" : "text-amber-500"
                      }`}>
                        {visitedItems.includes("entranceRecord") ? "분석 완료" : "[조사하기]"}
                      </span>
                    </div>
                  </motion.button>

                  {/* Hotspot 4: 이종혁 방문 흔적 */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleObjectClick("leeTrace")}
                    className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                    style={{ top: "55%", left: "85%" }}
                  >
                    <div className={`flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                      visitedItems.includes("leeTrace") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                    }`}>
                      <span className={`text-[10px] font-mono font-bold ${
                        visitedItems.includes("leeTrace") ? "text-emerald-450" : "text-amber-500"
                      }`}>
                        {visitedItems.includes("leeTrace") ? "분석 완료" : "[조사하기]"}
                      </span>
                    </div>
                  </motion.button>
                </div>

                {/* Sweeping flashlight effect */}
                <div
                  className="absolute inset-0 pointer-events-none transition-all duration-150 mix-blend-multiply"
                  style={
                    flashlightOn
                      ? {
                          background: `radial-gradient(circle 150px at ${mousePos.x}% ${mousePos.y}%, transparent 15%, rgba(0, 0, 0, 0.75) 75%)`,
                        }
                      : {
                          background: "rgba(0, 0, 0, 0.40)",
                        }
                  }
                />

                {flashlightOn && (
                  <div
                    className="absolute inset-0 pointer-events-none transition-all duration-150 mix-blend-screen"
                    style={{
                      background: `radial-gradient(circle 150px at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 245, 0.40) 0%, rgba(255, 255, 245, 0.10) 50%, transparent 100%)`,
                    }}
                  />
                )}

                {/* Power Flashlight */}
                <div className="absolute top-4 right-4 z-30">
                  <button
                    onClick={() => setFlashlightOn(!flashlightOn)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-black/70 transition text-emerald-400 hover:text-white"
                  >
                    <Power size={14} />
                  </button>
                </div>

              </div>
            )}
          </div>

          {/* Dialog Narrative Panel */}
          <div className="relative z-20 min-h-[120px] bg-zinc-950/85 border border-zinc-900 p-4 rounded-xl flex flex-col justify-between mt-4">
            <AnimatePresence mode="wait">
              {!warehouseUnlocked ? (
                <div className="flex flex-col justify-center py-2 h-full text-zinc-400 text-xs text-center">
                  잠긴 철창을 열쇠로 해체하지 못하여 내부 수사를 진행할 수 없습니다.
                </div>
              ) : !selectedHotspot ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col justify-center h-full py-2"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono tracking-widest text-emerald-500 font-bold uppercase">수사 가동 완료 ({visitedItems.length}/4 수색 진행)</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    창고 내부를 수색하여 단서가 될 만한 지점 4곳 (이동된 상자, 바닥 먼지 자국, 창고 출입 기록표, 이종혁 방문 흔적)을 모두 조사 완료하십시오. <br />
                    모든 의혹 구역의 분석이 끝나면 최종 창고의 포렌식 단서 조합(SQ-05B)이 완성됩니다.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={selectedHotspot}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5">
                    <h4 className="font-bold text-white flex items-center gap-1.5 font-mono">
                      <Search size={14} className="text-[#cf2727]" />
                      {SUB_ITEMS[selectedHotspot]?.title || "창고 세부 구역"}
                    </h4>
                    <button
                      onClick={() => setSelectedHotspot(null)}
                      className="text-[9px] text-zinc-500 hover:text-white font-mono uppercase bg-zinc-900 px-2 py-0.5 rounded"
                    >
                      닫기 [X]
                    </button>
                  </div>
                  <p className="text-zinc-300 font-sans leading-relaxed">
                    {SUB_ITEMS[selectedHotspot]?.desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* TAILORED POPUP SUB-MODAL FOR INDIVIDUAL WAREHOUSE OBJECTS */}
      <AnimatePresence>
        {activeSubModal && SUB_ITEMS[activeSubModal] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: 30, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 30, scale: 0.95 }}
              className="relative w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-3xl text-zinc-100 overflow-hidden"
            >
              <div className="left-0 right-0 top-0 h-1 bg-gradient-to-r from-red-600 via-zinc-800 to-red-600 mb-4" />
              
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-black tracking-widest text-[#cf2727] uppercase bg-red-955 border border-red-500/20 px-2 py-0.5 rounded">
                  창고 상세 증거 분석 (WAREHOUSE ANALYSIS)
                </span>
                
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Clipboard size={18} className="text-zinc-400" />
                  {SUB_ITEMS[activeSubModal].title}
                </h3>

                {/* Outline illustration wrapper block */}
                <div className="bg-zinc-950/40 rounded-2xl border border-zinc-850 p-4 shrink-0 flex flex-col items-center justify-center min-h-[140px] shadow-inner">
                  {renderSubItemSketch(activeSubModal)}
                </div>

                <div className="bg-zinc-950/60 rounded-xl p-4 border border-zinc-900 font-sans text-xs text-zinc-300 leading-relaxed whitespace-pre-line space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono block font-bold">포렌식 관람 정황:</span>
                  <p>{SUB_ITEMS[activeSubModal].desc}</p>
                </div>

                <div className="p-3 bg-zinc-950 border border-[#cf2727]/10 hover:border-[#cf2727]/30 rounded-xl">
                  <span className="text-[10px] text-zinc-500 block font-mono font-bold uppercase mb-0.5">• 가상 수첩 임장 초본:</span>
                  <p className="text-amber-500 font-mono text-[10.5px] leading-snug font-bold">
                    {SUB_ITEMS[activeSubModal].note}
                  </p>
                </div>

                {/* [SQ-05B] 찾지 못한 장소 - 이준철의 배치도 추가 단서 */}
                {activeSubModal === "movedBox" && (
                  <div className="bg-red-950/20 border border-[#cf2727]/20 rounded-xl p-3 text-xs space-y-2">
                    <p className="text-zinc-300 font-sans leading-relaxed">
                      <span className="text-[#cf2727] font-bold block mb-1">■ [SQ-05B] 배치도 발견:</span>
                      이동된 나무 상자의 바닥 판자 틈새에서 무언가 구겨진 종이 뭉치가 끼어있습니다. 조심스럽게 꺼내어 보니 생활관 구조가 그려진 군용 정밀 도면입니다!
                    </p>
                    {isCollected("junc_mapDuct") ? (
                      <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-2 text-center text-[10px] text-emerald-300 font-bold">
                        ✔ 환풍구 표시 배치도 수거 완료
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          onDiscoverClue(
                            "junc_mapDuct",
                            "junc_map_duct.png",
                            "환풍구 표시 배치도",
                            "창고 내부 상자 밑에서 생활관 구조 메모를 발견했다. \n메모에는 생활관 천장 환풍구 위치가 붉은 펜으로 표시되어 있다. \n누군가 특정 환풍구를 중요하게 표시한 것으로 보인다."
                          );
                        }}
                        className="w-full py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition cursor-pointer"
                      >
                        [배치도 도면 분해 수색하기]
                      </button>
                    )}
                  </div>
                )}

                <button
                  onClick={handleSubModalRecord}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-black font-black text-xs uppercase tracking-widest rounded-xl transition shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle size={14} />
                  <span>수첩 연동하기</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
