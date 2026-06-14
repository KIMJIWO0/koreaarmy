import React, { useState } from "react";
import { ArrowLeft, Search, Power, Disc, Key, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Clue } from "../../types";
import { getNotebookEvidenceList } from "../../utils/clueMap";

// @ts-ignore
import barracksRoomImg from "../../assets/images/barracks_room_main_1780032563826.png";

interface BarracksProps {
  key?: string;
  onNavigate: (page: string) => void;
  clues: Clue[];
  addClue: (clue: Clue) => void;
  onDiscoverClue: (clueId: string, imageName: string, title: string, description: string) => void;
  hasStorageKey: boolean;
  setHasStorageKey: (hasKey: boolean) => void;
  onOpenDialogue: (suspectId: string) => void;
  onShowCustomAlert?: (message: string) => void;
}

export default function Barracks({
  onNavigate,
  clues,
  onDiscoverClue,
  hasStorageKey,
  setHasStorageKey,
  onOpenDialogue,
  onShowCustomAlert,
}: BarracksProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  
  const notebookItems = getNotebookEvidenceList(clues);
  const totalEvidenceCollected = notebookItems.filter(item => item.collected).length;
  const dialogUnlocked = totalEvidenceCollected === 12;
  const [viewAngle, setViewAngle] = useState<"wide" | "locker" | "shelf" | "ceiling">("wide");
  const [flashlightOn, setFlashlightOn] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Puzzle dynamic states
  const [lockerCombo, setLockerCombo] = useState<[string, string, string, string]>(["0", "0", "0", "0"]);
  const [lockerMessage, setLockerMessage] = useState("");
  const [ventScrewLeft, setVentScrewLeft] = useState(true);
  const [ventScrewRight, setVentScrewRight] = useState(true);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const isCollected = (id: string) => clues.some((c) => c.id === id);

  const handleLockerDial = (idx: number) => {
    if (isCollected("sq2_lockedLocker")) return;
    setLockerCombo((prev) => {
      const next = [...prev] as [string, string, string, string];
      next[idx] = String((Number(next[idx]) + 1) % 10);
      return next;
    });
  };

  const handleLockerUnlock = () => {
    const code = lockerCombo.join("");
    if (code === "0513") {
      setLockerMessage("✔ 다이얼 해제 완료! 관물함이 서서히 개방되며 숨겨진 이준철 개인 일기장을 확보했습니다.");
      
      setTimeout(() => {
        onDiscoverClue(
          "sq2_lockedLocker",
          "diary_page.png",
          "이준철 개인 일기장",
          "관물대 깊은 안벽에 숨겨져 있던 이준철의 자필 일기장입니다. 그의 내무 부제실 극심한 불안 상태와, 야간 총기를 사용해 뭔가를 하려 한 초조한 고립 정황이 세밀히 묘사되어 있습니다."
        );
      }, 1000);
    } else {
      setLockerMessage("❌ 번호 배열 대조성 실패: 다이얼 걸쇠가 꼼짝도 하지 않습니다.");
    }
  };

  const handleOpenVent = () => {
    if (!ventScrewLeft && !ventScrewRight) {
      onDiscoverClue(
        "sq3_hiddenRifle",
        "rifle_hidden.png",
        "천장 환풍구 속 K2 소총",
        "환풍구 쇠창살 그릴을 뜯어내고 안쪽 공조 덕트를 확인한 결과, 먼지가 수북하게 쌓인 K2 소총 1정을 극적으로 발견 수거해 냈습니다! 슬라이드 및 약실 등은 폐쇄되어 있으나 실탄이나 탄창은 존재하지 않습니다."
      );
    }
  };

  const getCameraTransform = () => {
    switch (viewAngle) {
      case "locker":
        return "scale(1.7) translate(14%, -8%)";
      case "shelf":
        return "scale(1.75) translate(-14%, 6%)";
      case "ceiling":
        return "scale(1.9) translate(0%, 15%)";
      default:
        return "scale(1.02) translate(0px, 0px)";
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 select-none text-zinc-100">
      
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6 relative z-30">
        <button
          onClick={() => onNavigate("roomSelect")}
          className="group flex items-center gap-2 text-xs font-bold text-zinc-200 hover:text-white transition py-2 px-4 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl pointer-events-auto cursor-pointer"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-red-500" />
          <span>뒤로가기 (이동수사)</span>
        </button>
        <span className="font-mono text-[10px] tracking-wide text-zinc-500 font-bold uppercase">
          수사위치: 1. 생활관 (BARRACKS)
        </span>
      </div>

      <div className="grid gap-6">
        <div className="relative min-h-[540px] rounded-3xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
          <div className="absolute inset-0 pointer-events-none z-20 border-2 border-zinc-900 rounded-3xl" />

          {/* CCTV viewport panning scene */}
          <div className="relative z-10 flex-1 rounded-2xl bg-zinc-900 border border-zinc-850 overflow-hidden flex items-center justify-center">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              className="relative w-full h-full min-h-[400px] cursor-crosshair overflow-hidden"
            >
              <div
                className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out bg-cover bg-center"
                style={{
                  backgroundImage: `url(${barracksRoomImg})`,
                  transform: getCameraTransform(),
                }}
              >
                {/* Hotspots clickable */}

                {/* Wide POV Hotspot: 총기 보관함 */}
                {viewAngle === "wide" && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedHotspot("rifleCabinet")}
                    className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                    style={{ top: "45%", left: "50%" }}
                  >
                    <div className="flex flex-col items-center p-2 px-3 rounded bg-black/85 border border-zinc-800 hover:border-red-500 transition shadow-xl">
                      <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                      <span className="text-[10px] text-red-500 font-mono font-bold group-hover:hidden block">● [조사하기]</span>
                    </div>
                  </motion.button>
                )}

                {/* Locker POV Hotspots: 준철 침상, 준철 사물함, 준철 침대프레임, 준철 캐릭터 */}
                {(viewAngle === "wide" || viewAngle === "locker") && (
                  <>
                    {/* 이준철 침상 */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedHotspot("juncheolBed")}
                      className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                      style={{ top: "65%", left: "72%" }}
                    >
                      <div className={`flex flex-col items-center p-2 px-3 rounded bg-black/85 border transition shadow-xl ${
                        isCollected("junc_bedConf") && isCollected("junc_bedMovement")
                          ? "border-emerald-500/50"
                          : "border-zinc-800 hover:border-amber-400"
                      }`}>
                        <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                        <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                          isCollected("junc_bedConf") && isCollected("junc_bedMovement")
                            ? "text-emerald-400"
                            : "text-amber-500"
                        }`}>
                          {isCollected("junc_bedConf") && isCollected("junc_bedMovement") ? "침상 분석 완료" : "● [조사하기]"}
                        </span>
                      </div>
                    </motion.button>

                    {/* 이준철 침대 프레임 */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedHotspot("juncheolBedFrame")}
                      className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                      style={{ top: "78%", left: "76%" }}
                    >
                      <div className={`flex flex-col items-center p-2 px-3 rounded bg-black/85 border transition shadow-xl ${
                        isCollected("junc_bedScratch") ? "border-emerald-500/50" : "border-zinc-800 hover:border-amber-400"
                      }`}>
                        <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                        <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                          isCollected("junc_bedScratch") ? "text-emerald-400" : "text-amber-500"
                        }`}>
                          {isCollected("junc_bedScratch") ? "프레임 수색 완료" : "● [침대프레임]"}
                        </span>
                      </div>
                    </motion.button>

                    {/* 이준철 사물함 */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedHotspot("juncheolLocker")}
                      className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                      style={{ top: "35%", left: "70%" }}
                    >
                      <div className={`flex flex-col items-center p-2 px-3 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                        isCollected("sq2_lockedLocker") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                      }`}>
                        <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                        <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                          isCollected("sq2_lockedLocker") ? "text-emerald-400" : "text-amber-500"
                        }`}>
                          {isCollected("sq2_lockedLocker") ? "사물함 해제됨" : "● [조사하기]"}
                        </span>
                      </div>
                    </motion.button>

                    {/* 찢어진 메모 조각 (Torn memo piece of Step 1) */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedHotspot("tornMemoSpot")}
                      className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                      style={{ top: "72%", left: "62%" }}
                    >
                      <div className={`flex flex-col items-center p-1.5 px-3 rounded bg-black/85 border transition shadow-xl ${
                        isCollected("junc_tornMemo") ? "border-emerald-500/50" : "border-zinc-800 hover:border-amber-400"
                      }`}>
                        <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                        <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                          isCollected("junc_tornMemo") ? "text-emerald-400" : "text-amber-500"
                        }`}>
                          {isCollected("junc_tornMemo") ? "메모 조각 발견" : "● [찢어진 메모]"}
                        </span>
                      </div>
                    </motion.button>

                    {/* 이병 이준철 캐릭터 (인물) */}
                    <div
                      className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-auto bg-black/90 border border-zinc-800 rounded-xl p-2 shadow-xl hover:border-red-500 hover:bg-black transition-all"
                      style={{ top: "52%", left: "82%" }}
                    >
                      <span className="text-[10px] font-bold text-zinc-100 font-mono mb-1 text-center select-none block">
                        이병 이준철 (인물)
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedHotspot("juncheolCharacter");
                          }}
                          className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono font-bold text-zinc-400 hover:text-white hover:border-zinc-500 hover:bg-zinc-850 transition cursor-pointer"
                        >
                          [ 조사하기 ]
                        </button>
                        {dialogUnlocked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenDialogue("juncheol");
                            }}
                            className="px-2 py-1 rounded bg-red-950/20 border border-red-500/20 text-[9px] font-mono font-bold text-red-400 hover:text-white hover:border-red-500 hover:bg-red-950 transition cursor-pointer"
                          >
                            [ 대화하기 ]
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* Shelf POV Hotspots: 김지우 선반, 이종혁 관물대, 인물 카드 */}
                {(viewAngle === "wide" || viewAngle === "shelf") && (
                  <>
                    {/* 김지우 선반 (사물함 Object) */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedHotspot("jiwooBed")}
                      className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                      style={{ top: "32%", left: "26%" }}
                    >
                      <div className={`flex flex-col items-center p-2 px-3 rounded bg-black/85 border transition shadow-xl ${
                        isCollected("sq4_dvdSecret") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                      }`}>
                        <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                        <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                          isCollected("sq4_dvdSecret") ? "text-emerald-450" : "text-amber-500"
                        }`}>
                          {isCollected("sq4_dvdSecret") ? "선반 확인됨" : "● [김지우 선반]"}
                        </span>
                      </div>
                    </motion.button>

                    {/* 이종혁 사물함 (Object) */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedHotspot("jonghyukLocker")}
                      className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                      style={{ top: "26%", left: "8%" }}
                    >
                      <div className={`flex flex-col items-center p-2 px-3 rounded bg-black/85 border transition shadow-xl ${
                        isCollected("junc_jonghyukBoot") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                      }`}>
                        <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                        <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                          isCollected("junc_jonghyukBoot") ? "text-emerald-450" : "text-amber-500"
                        }`}>
                          {isCollected("junc_jonghyukBoot") ? "사물함 확인됨" : "● [이종혁 사물함]"}
                        </span>
                      </div>
                    </motion.button>

                    {/* 김지우 병장 캐릭터 (인물 카드) */}
                    <div
                      className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-auto bg-black/90 border border-zinc-800 rounded-xl p-2 shadow-xl hover:border-red-500 hover:bg-black transition-all"
                      style={{ top: "50%", left: "32%" }}
                    >
                      <span className="text-[10px] font-bold text-zinc-100 font-mono mb-1 text-center select-none block">
                        병장 김지우 (인물)
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedHotspot("jiwooCharacter");
                          }}
                          className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono font-bold text-zinc-400 hover:text-white hover:border-zinc-500 hover:bg-zinc-850 transition cursor-pointer"
                        >
                          [ 조사하기 ]
                        </button>
                        {dialogUnlocked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenDialogue("jiwoo");
                            }}
                            className="px-2 py-1 rounded bg-red-950/20 border border-red-500/20 text-[9px] font-mono font-bold text-red-400 hover:text-white hover:border-red-500 hover:bg-red-955 transition cursor-pointer"
                          >
                            [ 대화하기 ]
                          </button>
                        )}
                      </div>
                    </div>

                    {/* 이종혁 상병 캐릭터 (인물 카드) */}
                    <div
                      className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-auto bg-black/90 border border-zinc-800 rounded-xl p-2 shadow-xl hover:border-red-500 hover:bg-black transition-all"
                      style={{ top: "46%", left: "12%" }}
                    >
                      <span className="text-[10px] font-bold text-zinc-100 font-mono mb-1 text-center select-none block">
                        상병 이종혁 (인물)
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedHotspot("jonghyukCharacter");
                          }}
                          className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono font-bold text-zinc-400 hover:text-white hover:border-zinc-500 hover:bg-zinc-850 transition cursor-pointer"
                        >
                          [ 조사하기 ]
                        </button>
                        {dialogUnlocked && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenDialogue("jonghyuk");
                            }}
                            className="px-2 py-1 rounded bg-red-950/20 border border-red-500/20 text-[9px] font-mono font-bold text-red-400 hover:text-white hover:border-red-500 hover:bg-red-955 transition cursor-pointer"
                          >
                            [ 대화하기 ]
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* Ceiling POV Hotspot: 환풍구 */}
                {(viewAngle === "wide" || viewAngle === "ceiling") && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedHotspot("ventilationDuct")}
                    className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer pointer-events-auto"
                    style={{ top: "18%", left: "54%" }}
                  >
                    <div className={`flex flex-col items-center p-2 px-3 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                      isCollected("sq3_hiddenRifle") ? "border-emerald-500/50" : "border-zinc-800 hover:border-red-500"
                    }`}>
                      <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                      <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                        isCollected("sq3_hiddenRifle") ? "text-emerald-400" : "text-amber-500"
                      }`}>
                        {isCollected("sq3_hiddenRifle") ? "총기 확보됨" : "● [조사하기]"}
                      </span>
                    </div>
                  </motion.button>
                )}

              </div>

              {/* Flashlight Beam */}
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

              {/* POV Controls */}
              <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1 bg-black/75 backdrop-blur-sm border border-zinc-800 p-1 rounded-xl text-[10px]">
                <span className="text-zinc-500 px-1 font-sans">카메라 각도:</span>
                {[
                  { id: "wide", label: "전체" },
                  { id: "locker", label: "준철 관물대" },
                  { id: "shelf", label: "지우/종혁 선반" },
                  { id: "ceiling", label: "천장 환풍구" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setViewAngle(item.id as any)}
                    className={`px-2 py-0.5 rounded transition ${
                      viewAngle === item.id ? "bg-red-950 text-red-400 border border-red-500/30 font-bold" : "hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Flashlight Power toggler */}
              <div className="absolute top-4 right-4 z-30">
                <button
                  onClick={() => setFlashlightOn(!flashlightOn)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-black/70 text-emerald-400 hover:text-white"
                >
                  <Power size={14} />
                </button>
              </div>

            </div>
          </div>

          {/* Dialog Action Narrative */}
          <div className="relative z-20 min-h-[120px] bg-zinc-950/85 border border-zinc-900 p-4 rounded-xl flex flex-col justify-between mt-4">
            <AnimatePresence mode="wait">
              {!selectedHotspot ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col justify-center h-full py-2"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-1.5 w-1.5 bg-red-650 rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase">내무소 수색 대기</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    바닥 매트리스나 노후 사물함 걸쇠 등을 수색하십시오. 카메라 각도를 전환하여 각각의 위치별로 정밀한 포렌식 수치들을 획득하십시오.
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
                      {selectedHotspot === "rifleCabinet" && "개인화기 고정 수동보관함"}
                      {selectedHotspot === "juncheolBed" && "생활관 우측 침상"}
                      {selectedHotspot === "juncheolBedFrame" && "생활관 침상 프레임"}
                      {selectedHotspot === "juncheolLocker" && "잠긴 관물대"}
                      {selectedHotspot === "tornMemoSpot" && "찢어진 메모 조각"}
                      {selectedHotspot === "jiwooBed" && "김지우 개인 선반"}
                      {selectedHotspot === "jonghyukLocker" && "이종혁 사물함"}
                      {selectedHotspot === "ventilationDuct" && "천장 에어 환풍 도관 창살"}
                      {selectedHotspot === "jiwooCharacter" && "인물 조사: 병장 김지우"}
                      {selectedHotspot === "jonghyukCharacter" && "인물 조사: 상병 이종혁"}
                      {selectedHotspot === "juncheolCharacter" && "인물 조사: 이병 이준철"}
                    </h4>
                    <button
                      onClick={() => {
                        setSelectedHotspot(null);
                        setLockerMessage("");
                      }}
                      className="text-[9px] text-zinc-500 hover:text-white font-mono uppercase bg-zinc-900 px-2 py-0.5 rounded"
                    >
                      닫기 [X]
                    </button>
                  </div>

                  {selectedHotspot === "jiwooCharacter" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2 font-sans text-xs">
                      <p className="font-semibold text-zinc-100">병장 김지우 — 내무실 최선임 분대원입니다.</p>
                      <p className="text-zinc-405">
                        {dialogUnlocked 
                          ? "모든 단서를 확보했다. 이제 인물들에게 질문할 수 있다."
                          : "아직 질문하기엔 단서가 부족하다."
                        }
                      </p>
                      {dialogUnlocked && (
                        <div className="pt-1.5">
                          <button
                            onClick={() => onOpenDialogue("jiwoo")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-950/20 border border-red-500/20 text-[10px] font-mono font-bold text-red-400 hover:text-white hover:border-red-500 hover:bg-red-950 transition rounded-lg pointer-events-auto cursor-pointer"
                          >
                            [대화하기]
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "jonghyukCharacter" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2 font-sans text-xs">
                      <p className="font-semibold text-zinc-100">상병 이종혁 — 야간 당직분대장입니다.</p>
                      <p className="text-zinc-405">
                        {dialogUnlocked 
                          ? "모든 단서를 확보했다. 이제 인물들에게 질문할 수 있다."
                          : "아직 질문하기엔 단서가 부족하다."
                        }
                      </p>
                      {dialogUnlocked && (
                        <div className="pt-1.5">
                          <button
                            onClick={() => onOpenDialogue("jonghyuk")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-950/20 border border-red-500/20 text-[10px] font-mono font-bold text-red-400 hover:text-white hover:border-red-500 hover:bg-red-950 transition rounded-lg pointer-events-auto cursor-pointer"
                          >
                            [대화하기]
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "juncheolCharacter" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2 font-sans text-xs">
                      <p className="font-semibold text-zinc-100">이병 이준철 — 내무 부제실 극도로 불안해하는 신병입니다.</p>
                      <p className="text-zinc-405">
                        {dialogUnlocked 
                          ? "모든 단서를 확보했다. 이제 인물들에게 질문할 수 있다."
                          : "아직 질문하기엔 단서가 부족하다."
                        }
                      </p>
                      {dialogUnlocked && (
                        <div className="pt-1.5">
                          <button
                            onClick={() => onOpenDialogue("juncheol")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-950/20 border border-red-500/20 text-[10px] font-mono font-bold text-red-400 hover:text-white hover:border-red-500 hover:bg-red-950 transition rounded-lg pointer-events-auto cursor-pointer"
                          >
                            [대화하기]
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "rifleCabinet" && (
                    <div className="leading-relaxed text-zinc-300 space-y-3">
                      <p>
                        생활관 입구 정면에 굳게 위치한, 전 부대원들의 개인 화기 거치 수납 보관함입니다.
                      </p>
                      <p className="text-zinc-450 mt-1">
                        지정 거치대의 4번째 자리에서 <strong>K2 소총(총기번호: 71025)</strong>이 비어 있고 거치 자리가 무단 유실된 것을 파악했습니다.
                        당직실 보관 기록과 교차 대응 결과 비인가 무단 이탈 사실을 확인할 수 있습니다.
                      </p>
                      
                      {isCollected("mq01_lostRifleConfirm") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ 총기 분실 사실 확인 수첩에 연동 완료.
                        </div>
                      ) : (
                        <div className="space-y-2 pt-1.5">
                          <button
                            onClick={() => onDiscoverClue(
                              "mq01_lostRifleConfirm",
                              "barracks_rifle_lost.png",
                              "총기 분실 사실 확인",
                              "생활관 정면의 개인화기 수납 거치대를 정밀 수색해 본 결과, 지정된 간의 K2 소총이 제거되고 비어 있는 물리적 상실을 검출했습니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition pointer-events-auto cursor-pointer"
                          >
                            <span>[수색 연동] 총기 분실 사실 확인 기록하기</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "juncheolBed" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2.5">
                      <p>
                        주름살이 흐트러진 채 차갑게 식어 있는 신병 이준철의 침구류 매트리스입니다.
                      </p>

                      {!isCollected("junc_bedConf") ? (
                        <div className="space-y-2">
                          <p className="text-zinc-400 bg-zinc-950 p-2.5 rounded border border-zinc-900 leading-relaxed font-sans">
                            <span className="font-bold text-amber-500 block mb-1">■ 1차 조사 결과 (담요 상태):</span>
                            담요가 흐트러진 채 정리가 비어 있으나, 단순히 수면 주기 변화나 불안 심리의 파편일 가능성이 있습니다.
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "junc_bedConf",
                              "junc_bed_conf.png",
                              "구겨진 침상",
                              "이준철의 침상 이불 담요는 사건 전후 시간대에 침구류 정리가 되지 않은 채 방치되었던 어지러운 흔적을 보여줍니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition"
                          >
                            <span>[1차 점검] 구겨진 침상 정황 수첩에 연동하기</span>
                          </button>
                        </div>
                      ) : !isCollected("junc_bedMovement") ? (
                        <div className="space-y-2">
                          <p className="text-zinc-400 bg-zinc-950 p-2.5 rounded border border-zinc-900 leading-relaxed font-sans">
                            <span className="font-bold text-amber-500 block mb-1">■ 2차 조사 결과 (매트리스 하단):</span>
                            침상 아래 먼지가 일정하지 않고 접촉 흔적이 있습니다. 일지 조작 의혹과의 시간대를 대조해봐야 합니다.
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "junc_bedMovement",
                              "junc_bed_movement.png",
                              "침상 이동 흔적",
                              "침상 밑 먼지 중 특정 구역이 쓸려 나간 정황이 보입니다. 야간 이동 동선 혹은 수색 흔적 등으로 해석이 갈려 교차 분석이 핵심입니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition"
                          >
                            <span>[2차 점검] 침상 이동 의혹 수첩에 추가 기록하기</span>
                          </button>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-3 text-emerald-300 font-sans leading-relaxed">
                          ✔ <b>침상 감식 완료:</b> 흐트러진 모포 흔적(1차)과 매트리스 하단의 비대칭 먼지 반응(2차)을 모두 수집 등록하여, 수첩에 전면 보존 완료하였습니다.
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "juncheolBedFrame" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2.5">
                      <p>
                        하단 지지 기둥과 상단 격벽 볼트를 연결하는 철제 밀폐 프레임 부근입니다.
                      </p>

                      {isCollected("junc_bedScratch") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ 침대 철제 프레임에 생긴 마찰 긁힘 흔적 수첩에 저장 완료.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-zinc-400 bg-zinc-950 p-2.5 rounded border border-zinc-900 leading-relaxed font-sans">
                            철제 프레임에 최근 생긴 긁힘 자국이 보인다. 무거운 금속 물체를 끌어올린 흔적처럼 보인다. (소총 거치 관련 의심 흔적)
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "junc_bedScratch",
                              "junc_bed_scratch.png",
                              "생활관 침상 프레임",
                              "생활관 침상 금속 지지 프레임에 생긴 마찰 긁힘입니다. 무거운 금속제 장비나 물품(소총 총신 등)을 위로 강하게 쓸어 당겨 올릴 때 유발되는 도장 탈색 마찰성 조흔 자국입니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition"
                          >
                            <span>철제 프레임 긁힘 정황 수첩에 연동하기</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "tornMemoSpot" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2.5">
                      <p>
                        생활관 침상과 관물대 사이의 좁은 격벽 틈새 구석에 떨어져 있던 작은 찢어진 종이 조각입니다.
                      </p>

                      {!isCollected("sq1_erasedLog") ? (
                        <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-rose-300 text-[11px] leading-relaxed my-2">
                          ⚠ <b>수색 요건 미비:</b> 지금은 침상 틈새 먼지 주위를 깊게 살펴볼 만한 명분이 불충분합니다. 당직실에 놓인 지워진 총기 관리 문서 흔적([SQ-01] 지워진 총기 보관 일지)을 먼저 분석하십시오.
                        </div>
                      ) : isCollected("junc_tornMemo") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ <b>메모 획득 완료:</b> "입대일 05.13" 이라고 적힌 찢어진 메모 조각을 획득하여 수첩에 등록 완료했습니다.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-zinc-400 bg-zinc-950 p-2.5 rounded border border-zinc-900 leading-relaxed font-sans font-semibold text-center text-amber-500">
                            쪽지 필적 내용: "입대일 05.13"
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "junc_tornMemo",
                              "torn_memo.png",
                              "찢어진 메모 조각",
                              "이준철 침상 구석 틈새에서 발견된 찢어진 종이 조각입니다. 거기에는 '입대일 05.13'이라고 볼펜으로 단촐하게 기재되어 있습니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition cursor-pointer"
                          >
                            <span>[메모 입수] "05.13이라는 날짜가 중요해 보인다."</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "juncheolLocker" && (
                    <div className="leading-relaxed text-zinc-300 space-y-3">
                      <p>
                        이준철 이병 소유의 철제 밀폐 관물대입니다. 4자리 다이얼 자물쇠 장치가 단단히 물려 있습니다.
                      </p>

                      {(!isCollected("junc_tornMemo") || !isCollected("junc_personnelInfo")) && (
                        <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl space-y-1.5 text-zinc-400">
                          <p className="font-bold text-red-400 text-xs">⚠ 분석되지 않은 단서가 존재합니다 (수색 힌트)</p>
                          <p className="text-[11px] leading-relaxed">
                            자물쇠 다이얼 번호의 정확한 근거를 찾으려면 다음 수색이 강력히 추천됩니다:
                          </p>
                          <div className="text-[10px] space-y-1 text-zinc-500 pt-1 border-t border-zinc-900/50">
                            {!isCollected("junc_tornMemo") && (
                              <span className="block text-amber-500 font-bold">• 생활관 바닥 틈새에서 찢어진 쪽지(메모 조각)를 발견하십시오.</span>
                            )}
                            {!isCollected("junc_personnelInfo") && (
                              <span className="block text-amber-500 font-bold font-sans">• 당직 근무실 인사 서류철 보관함을 수색하여 이준철의 인사 정보를 획득하십시오.</span>
                            )}
                          </div>
                        </div>
                      )}

                      {isCollected("junc_tornMemo") && isCollected("junc_personnelInfo") && (
                        <p className="text-zinc-400 text-xs leading-relaxed bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-900">
                          생활관에서 입수한 찢어진 메모 속의 날짜 <b>[05.13]</b>과 당직실 장부에서 조사한 <b>[이준철 이병의 입대일]</b> 사이의 핵심 연관 관계가 증명되었습니다. 암호를 추리해 아래 자물쇠 다이얼을 작동하십시오.
                        </p>
                      )}

                      {isCollected("sq2_lockedLocker") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ <b>관물대 해제 완료:</b> 이준철 이병의 자필 수첩 일기장을 성공적으로 입수했습니다! 수첩 탭에서 상세 내역을 확인할 수 있습니다.
                        </div>
                      ) : (
                        <div className="space-y-2 font-mono pt-1">
                          <div className="flex gap-2">
                            {lockerCombo.map((char, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleLockerDial(idx)}
                                className="h-8 w-8 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-sm text-amber-500 font-bold font-mono rounded-lg transition active:scale-95 cursor-pointer flex items-center justify-center"
                              >
                                {char}
                              </button>
                            ))}
                            <button
                              onClick={handleLockerUnlock}
                              className="h-8 px-4 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase rounded-lg transition cursor-pointer flex items-center justify-center font-sans"
                            >
                              조합 열기
                            </button>
                          </div>

                          {lockerMessage && (
                            <p className="text-[10px] font-mono text-amber-400 font-bold mt-1">{lockerMessage}</p>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "jiwooBed" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2 font-sans">
                      {!isCollected("sq2_lockedLocker") ? (
                        <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-center text-zinc-450 my-2">
                          <p className="font-mono text-[11px] leading-relaxed text-rose-450 font-bold">
                            지금은 특별한 점이 보이지 않는다. <br />
                            <span className="text-zinc-500 font-normal">(이준철의 관물대 다이얼 자물쇠 조합을 해독하고 일기장[SQ-02]을 확보해야 선임들의 행적을 복원할 수 있습니다.)</span>
                          </p>
                        </div>
                      ) : (
                        <>
                          <p>김지우 개인 선반이다.</p>

                          {isCollected("sq4_dvdSecret") ? (
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-3 text-emerald-300 text-[11px] leading-relaxed space-y-1.5">
                              <p className="font-bold text-emerald-400 mb-1">🔍 김지우 개인 선반 분석 결과:</p>
                              <p>• <b>DVD 케이스 발견:</b> 영화 DVD 내부에서 숨겨진 물품들을 확인했습니다.</p>
                              <p>• <b>메모 발견:</b> '오늘 무기 접근 관련 교차 감시' 경고 노트를 포착했습니다.</p>
                              <p>• <b>PX 영수증 발견:</b> 사건 당일 22:05에 결제된 내역을 확인했습니다.</p>
                              <p className="text-amber-500 font-bold mt-1.5">• 수첩 등재: "김지우는 사건 시간대 일부에 생활관 밖에 있었다."</p>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <p className="text-zinc-400 text-[11px]">
                                선반 구석의 영화 DVD 케이스가 어설프게 꽃혀 있는 것이 보입니다. 이준철의 일기장에 기재된 행적들과 대조해보니 DVD 안쪽 깊숙이 영수증과 쪽지가 숨겨져 있습니다.
                              </p>
                              <button
                                onClick={() => {
                                  onDiscoverClue(
                                    "sq4_dvdSecret",
                                    "dvd_memo.png",
                                    "선반 DVD 메모 & PX 영수증",
                                    "김지우는 사건 시간대 일부에 생활관 밖에 있었다. 이준철 일기장에 기재된 선임들의 행적을 복원해 가던 중, 영화 DVD 내부에서 22:05에 발급된 PX 결제 영수증과 경고 메모지를 연속적으로 포착했습니다."
                                  );
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-zinc-750 hover:border-emerald-500 hover:text-emerald-400 rounded-lg text-[10px] tracking-wider font-bold transition cursor-pointer"
                              >
                                <Disc size={13} className="animate-spin text-amber-500" />
                                <span>[DVD 케이스 조사하기]</span>
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "jonghyukLocker" && (
                    <div className="leading-relaxed text-zinc-300 space-y-3 font-sans">
                      <p className="font-semibold text-zinc-100 leading-normal">
                        이종혁의 사물함이다. 그의 군복 아래에 놓인 군화가 정갈하게 보존되어 있다.
                      </p>

                      <div className="grid gap-3 pt-1.5">
                        {/* Boots Button */}
                        <div className="rounded-xl bg-zinc-900/60 p-3 border border-zinc-850">
                          <span className="font-bold text-[10px] text-zinc-400 block mb-1">■ 사물함 속 군화 수색</span>
                          {isCollected("junc_jonghyukBoot") ? (
                            <div className="text-[11px] text-emerald-400 font-mono font-bold space-y-1">
                              <p className="flex items-center gap-1">
                                <Check size={12} />
                                [군화 조사 완료] 군화 규격: 275mm
                              </p>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                onDiscoverClue(
                                  "junc_jonghyukBoot",
                                  "boots_trace.png",
                                  "관물대 속 군화",
                                  "군화 규격: 275mm"
                                );
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition cursor-pointer"
                            >
                              <Search size={12} />
                              <span>[군화 조사하기]</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedHotspot === "ventilationDuct" && (
                    !isCollected("sq6_warehouseTrace") ? (
                      <div className="leading-relaxed text-zinc-450 py-2 text-rose-300 text-xs text-center border border-zinc-900 bg-zinc-950 p-3 rounded-xl">
                        <p className="font-bold">너무 높아서 자세히 보이지 않는다.</p>
                        <p className="text-zinc-500 font-sans mt-1 text-[11px] font-normal leading-relaxed">
                          (이준철의 침상 위 환풍구 구역입니다. 보일러 대기창고 구역 수색 수첩 분석([SQ-05] 창고의 은폐 흔적)을 완결하고 환풍 구조와 공조 연동 배치 도면을 확보해야만 도포를 통해 손을 대어 수색을 연쇄 진행할 수 있습니다.)
                        </p>
                      </div>
                    ) : (
                      <div className="leading-relaxed text-zinc-300 space-y-2.5">
                        <p>
                          이준철의 침상 바로 천장부에 위치해 공기 회전을 돕는 아날로그 노후 조립 금속 환풍구입니다. 그릴 테두리 고정 나사가 비정상적으로 긁혀 느슨해져 있는 흔적이 짙습니다.
                        </p>

                        {isCollected("sq3_hiddenRifle") ? (
                          <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                            환풍구 틈에서 실종되었던 K2 무기(71025)를 정상 탈환 완료했습니다. 수첩에 등록되려 합니다.
                          </div>
                        ) : (
                          <div className="space-y-2 font-mono">
                            <div className="flex gap-2">
                              <button
                                onClick={() => setVentScrewLeft(false)}
                                disabled={!ventScrewLeft}
                                className={`flex-1 py-1.5 text-center text-[10px] border rounded transition ${
                                  ventScrewLeft ? "bg-zinc-900 border-zinc-700 hover:border-amber-400 text-amber-400" : "bg-zinc-800 border-zinc-800 text-zinc-600 cursor-default"
                                }`}
                              >
                                {ventScrewLeft ? "① 좌측 고정 나사 분리" : "✔ 좌측 나사 풀림"}
                              </button>
                              <button
                                onClick={() => setVentScrewRight(false)}
                                disabled={!ventScrewRight}
                                className={`flex-1 py-1.5 text-center text-[10px] border rounded transition ${
                                  ventScrewRight ? "bg-zinc-900 border-zinc-700 hover:border-amber-400 text-amber-400" : "bg-zinc-800 border-zinc-800 text-zinc-600 cursor-default"
                                }`}
                              >
                                {ventScrewRight ? "② 우측 고정 나사 분리" : "✔ 우측 나사 풀림"}
                              </button>
                            </div>
                            
                            <button
                              onClick={handleOpenVent}
                              disabled={ventScrewLeft || ventScrewRight}
                              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-900 disabled:text-zinc-600 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition pointer-events-auto cursor-pointer"
                            >
                              {!ventScrewLeft && !ventScrewRight ? "③ 그릴을 뜯고 내부 정밀 수색" : "전면 고밀도 나사가 감금 부착되어 있습니다."}
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
