import React, { useState } from "react";
import { ArrowLeft, Search, Power } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Clue } from "../../types";

// @ts-ignore
import hallwayImg from "../../assets/images/hallway_cctv_1780556636371.png";

interface HallwayProps {
  key?: string;
  onNavigate: (page: string) => void;
  clues: Clue[];
  addClue: (clue: Clue) => void;
  onDiscoverClue: (clueId: string, imageName: string, title: string, description: string) => void;
}

export default function Hallway({
  onNavigate,
  clues,
  onDiscoverClue,
}: HallwayProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [flashlightOn, setFlashlightOn] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Boot size comparison puzzle state
  const [selectedShoeSize, setSelectedShoeSize] = useState<number | null>(null);
  const [compareMessage, setCompareMessage] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const isCollected = (id: string) => clues.some((c) => c.id === id);

  const handleCompareBootSize = (size: number) => {
    setSelectedShoeSize(size);
    if (size === 275) {
      setCompareMessage("✔ 전투화 군화 발자국 일치! 이종혁 상병의 군화 규격(275mm)과 고유 패턴이 완벽히 대조 일행합니다.");
      
      // Delay slightly for the emotional chime and trigger discovery of sq5_storageTrace
      setTimeout(() => {
        onDiscoverClue(
          "sq5_storageTrace",
          "bootprint_275.png",
          "군화 발자국",
          "복도 바닥에 희미한 군화 자국이 남아 있다. 창고 방향으로 이어진다."
        );
      }, 1000);
    } else {
      setCompareMessage(`❌ 대조 일치 실패: ${size}mm 규격은 복도 아웃솔 무늬 규격과 일치하지 않습니다.`);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 select-none text-zinc-100">
      
      {/* Navigation Top bar */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6 relative z-30">
        <button
          onClick={() => onNavigate("roomSelect")}
          className="group flex items-center gap-2 text-xs font-bold text-zinc-200 hover:text-white transition py-2 px-4 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl pointer-events-auto cursor-pointer"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-red-500" />
          <span>뒤로가기 (이동수사)</span>
        </button>
        <span className="font-mono text-[10px] tracking-wide text-zinc-500 font-bold uppercase">
          수사위치: 2. 복도 (BARRACKS HALLWAY)
        </span>
      </div>

      <div className="grid gap-6">
        <div className="relative min-h-[540px] rounded-3xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
          <div className="absolute inset-0 pointer-events-none z-20 border-2 border-zinc-900 rounded-3xl" />

          {/* CCTV View */}
          <div className="relative z-10 flex-1 rounded-2xl bg-zinc-900 border border-zinc-850 overflow-hidden flex items-center justify-center">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              className="relative w-full h-full min-h-[400px] cursor-crosshair overflow-hidden"
            >
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center brightness-[0.75]"
                style={{
                  backgroundImage: `url(${hallwayImg})`,
                  transform: "scale(1.02)",
                }}
              >
                {/* Hotspot 1: CCTV 사각지대 */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("cctvDeadzone")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer pointer-events-auto"
                  style={{ top: "35%", left: "42%" }}
                >
                  <div className={`flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border hover:bg-black transition border-zinc-850 hover:border-red-500 shadow-xl`}>
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className="text-[10px] text-[#cf2727] font-mono font-bold group-hover:hidden block">
                      ● [감시 사각]
                    </span>
                  </div>
                </motion.button>

                {/* Hotspot 2: 외부 출입문 */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("exitDoor")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer pointer-events-auto"
                  style={{ top: "45%", left: "85%" }}
                >
                  <div className="flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border border-zinc-850 hover:border-red-500 transition shadow-xl">
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className="text-[10px] text-amber-500 font-mono font-bold group-hover:hidden block">● [조사하기]</span>
                  </div>
                </motion.button>

                {/* Hotspot 3: 발자국 */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("hallwayFootprints")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer pointer-events-auto"
                  style={{ top: "78%", left: "30%" }}
                >
                  <div className={`flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border hover:bg-black transition shadow-xl ${
                    isCollected("sq5_storageTrace") ? "border-emerald-500/50" : "border-zinc-850 hover:border-red-500"
                  }`}>
                    <span className={`text-[10px] font-mono font-bold ${
                      isCollected("sq5_storageTrace") ? "text-emerald-400" : "text-amber-500"
                    }`}>
                      {isCollected("sq5_storageTrace") ? "탐지 완료" : "[조사하기]"}
                    </span>
                  </div>
                </motion.button>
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

              {/* Power Flashlight */}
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

          {/* Dialog Narrative Panel */}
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
                    <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase">현장 감식대 상황</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    고요한 새벽 공기가 내려앉은 복도 구역입니다. 외부 경비문이나 바닥의 수분 흔적, 비상구 아래 전원 플랩을 클릭하여 조사를 시작하십시오.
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
                      {selectedHotspot === "cctvDeadzone" && "CCTV 감시 사각지대 계측"}
                      {selectedHotspot === "exitDoor" && "외부 지대 통제 철제 보초방벽"}
                      {selectedHotspot === "hallwayFootprints" && "복도 바닥"}
                    </h4>
                    <button
                      onClick={() => {
                        setSelectedHotspot(null);
                        setSelectedShoeSize(null);
                        setCompareMessage("");
                      }}
                      className="text-[9px] text-zinc-500 hover:text-white font-mono uppercase bg-zinc-900 px-2 py-0.5 rounded"
                    >
                      닫기 [X]
                    </button>
                  </div>

                  {selectedHotspot === "cctvDeadzone" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2">
                      <p>
                        복도 천장의 모퉁이에 설치된 광학 폐쇄회로 감시카메라(CCTV) 기판 아래 지대입니다.
                      </p>
                      <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-rose-400">
                        <span className="font-bold block mb-1">■ CCTV 사각지대 판독 완료:</span>
                        정밀 계측 결과, 이 구역은 복도 CCTV 렌즈의 입사각을 벗어난 완전한 <b>사각지대(Dead Zone)</b>입니다. 부대 주둔지 설계 구조나 공조 도면을 완전히 숙지한 사람이라면, 감시 영상에 단 한 프레임도 포착되지 않고 창고나 생활관으로 은밀히 화기를 이동시켰을 가능성이 충분히 증명됩니다.
                      </div>
                    </div>
                  )}

                  {selectedHotspot === "exitDoor" && (
                    <div className="leading-relaxed text-zinc-300">
                      <p>
                        주야간 철통 수비 경계 바깥 영역과 격리되는 무거운 구형 찰문 빗장 자물쇠입니다.
                      </p>
                      <p className="text-zinc-450 mt-1">
                        자물쇠 덮개 부분에 오랜 녹과 지문 감지 센서 등의 흔적을 계량한 결과, 밤 기온 차로 인하여 문이 고정된 채 밤새 열린 이력이 1회도 성립하지 않습니다. <br />
                        즉, 사라진 K2 화기는 외부로 유탈되지 않고 오직 <strong>생활관이나 부대 시설물 내부 구역에 잔여</strong>되어 있음을 분명하게 가리킵니다.
                      </p>
                    </div>
                  )}

                  {selectedHotspot === "hallwayFootprints" && (
                    <div className="leading-relaxed text-zinc-300 space-y-3">
                      <p>
                        최근 가설 연병장 복토 공사로 발생된 축축한 진흙 및 흙먼지 더미가 복도 콘크리트 바닥에 밟힌 채, <strong>보일러 창고(Warehouse)</strong> 방향으로 고르게 분포되어 있습니다.
                      </p>

                      {!isCollected("sq4_dvdSecret") ? (
                        <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-rose-300 text-[11px] leading-relaxed my-2 text-center">
                          ⚠ <b>수색 단계 통제:</b> 주둔지 전체의 오염된 전투화 자국을 채포할 만한 직접적인 대조 단서가 누락되어 있습니다. 먼저 김지우 선반의 DVD 우편 메모와 승인 영수증([SQ-03] DVD 안의 비밀)을 수첩에 먼저 마감 등록해 확인하십시오.
                        </div>
                      ) : isCollected("sq5_storageTrace") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-3 text-emerald-300 font-sans text-xs">
                          상병 이종혁의 275mm 구화 흔적 임장 측정이 완전 종료되었습니다. 수첩에 기록되어 있습니다.
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <p className="font-bold text-[11px] text-amber-500">■ 현장 군화 규격 대조 포렌식 (전투화 아웃솔 정합):</p>
                          <div className="flex flex-wrap gap-1.5">
                            {[260, 270, 275, 285].map((size) => (
                              <button
                                key={size}
                                onClick={() => handleCompareBootSize(size)}
                                className={`px-2.5 py-1 text-[10px] font-mono border rounded transition ${
                                  selectedShoeSize === size 
                                    ? "bg-amber-550 border-amber-400 text-black font-black" 
                                    : "bg-zinc-900 border-zinc-800 hover:border-zinc-650"
                                }`}
                              >
                                {size} mm
                              </button>
                            ))}
                          </div>

                          {compareMessage && (
                            <p className={`p-2 rounded font-mono text-[10px] border ${
                              selectedShoeSize === 275 
                                ? "bg-emerald-950/20 text-emerald-450 border-emerald-500/20 font-bold" 
                                : "bg-red-950/10 text-red-400 border-red-500/20"
                            }`}>
                              {compareMessage}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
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
