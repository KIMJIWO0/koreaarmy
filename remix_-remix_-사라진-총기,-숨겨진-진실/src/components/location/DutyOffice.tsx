import React, { useState } from "react";
import { Search, Monitor, FileText, CheckCircle2, Clock, Radio, ArrowLeft, Power } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Clue } from "../../types";

// @ts-ignore
import dutyOfficeImg from "../../assets/images/duty_office_main_1780032582200.png";

interface DutyOfficeProps {
  key?: string;
  onNavigate: (page: string) => void;
  clues: Clue[];
  addClue: (clue: Clue) => void;
  onDiscoverClue: (clueId: string, imageName: string, title: string, description: string) => void;
  hasStorageKey: boolean;
  setHasStorageKey: (hasKey: boolean) => void;
}

export default function DutyOffice({
  onNavigate,
  clues,
  onDiscoverClue,
  hasStorageKey,
  setHasStorageKey,
}: DutyOfficeProps) {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [viewAngle, setViewAngle] = useState<"wide" | "desk">("wide");
  const [flashlightOn, setFlashlightOn] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const isCollected = (id: string) => clues.some((c) => c.id === id);

  const getCameraTransform = () => {
    switch (viewAngle) {
      case "desk":
        return "scale(1.5) translate(12%, -6%)";
      default:
        return "scale(1.02) translate(0px, 0px)";
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 select-none text-zinc-100">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6 relative z-30">
        <button
          onClick={() => onNavigate("roomSelect")}
          className="group flex items-center gap-2 text-xs font-bold text-zinc-200 hover:text-white transition py-2 px-4 bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl pointer-events-auto cursor-pointer"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform text-red-500" />
          <span>뒤로가기 (이동수사)</span>
        </button>
        <span className="font-mono text-[10px] tracking-wide text-zinc-500 font-bold uppercase">
          수사위치: 3. 당직실 (DUTY OFFICE)
        </span>
      </div>

      <div className="grid gap-6">
        {/* Main View Area */}
        <div className="relative min-h-[540px] rounded-3xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
          <div className="absolute inset-0 pointer-events-none z-20 border-2 border-zinc-850 rounded-3xl" />
          
          <div className="relative z-10 flex-1 rounded-2xl bg-zinc-900 border border-zinc-850 overflow-hidden flex items-center justify-center">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              className="relative w-full h-full min-h-[400px] cursor-crosshair overflow-hidden"
            >
              {/* CCTV/POV background image */}
              <div
                className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out bg-cover bg-center"
                style={{
                  backgroundImage: `url(${dutyOfficeImg})`,
                  transform: getCameraTransform(),
                }}
              >
                {/* Hotspot triggers */}
                
                {/* 1. 총기 관리 일지 (Hotspot) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("rifleLog")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                  style={{ top: "54%", left: "22%" }}
                >
                  <div className="flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border border-zinc-800 hover:border-red-500 transition shadow-xl">
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className="text-[10px] text-red-500 font-mono font-bold group-hover:hidden block">● [조사하기]</span>
                  </div>
                </motion.button>

                {/* 2. 근무일지 (Hotspot) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("dutyLog")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                  style={{ top: "52%", left: "37%" }}
                >
                  <div className="flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border border-zinc-800 hover:border-red-500 transition shadow-xl">
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className="text-[10px] text-[#cf2727] font-mono font-bold group-hover:hidden block">● [조사하기]</span>
                  </div>
                </motion.button>

                {/* 3. 소대 무전기 (Hotspot) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("militaryRadio")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2"
                  style={{ top: "62%", left: "75%" }}
                >
                  <div className="flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border border-zinc-800 hover:border-red-500 transition shadow-xl">
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className="text-[10px] text-red-500 font-mono font-bold group-hover:hidden block">● [조사하기]</span>
                  </div>
                </motion.button>

                {/* 4. 벽시계 (Hotspot) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("wallClock")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer pointer-events-auto"
                  style={{ top: "25%", left: "68%" }}
                >
                  <div className="flex flex-col items-center p-1 px-2.5 rounded bg-black/85 border border-zinc-800 hover:border-red-500 transition shadow-xl">
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className="text-[10px] text-amber-500 font-mono font-bold group-hover:hidden block">● [조사하기]</span>
                  </div>
                </motion.button>

                {/* 5. 삭제된 출입 기록 (New Hotspot) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("erasedRecordSpot")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer pointer-events-auto"
                  style={{ top: "38%", left: "48%" }}
                >
                  <div className={`flex flex-col items-center p-1.5 px-3 rounded bg-black/85 border transition shadow-xl ${
                    isCollected("junc_erasedRecord") ? "border-emerald-500/50" : "border-zinc-800 hover:border-amber-400"
                  }`}>
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                      isCollected("junc_erasedRecord") ? "text-emerald-400" : "text-amber-500"
                    }`}>
                      {isCollected("junc_erasedRecord") ? "기록 복원됨" : "● [기록부]"}
                    </span>
                  </div>
                </motion.button>

                {/* 6. 신병 인사 기록부 (New Hotspot for New Locker Puzzle Step 2) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedHotspot("personnelCabinet")}
                  className="absolute group flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer pointer-events-auto"
                  style={{ top: "45%", left: "62%" }}
                >
                  <div className={`flex flex-col items-center p-1.5 px-3 rounded bg-black/85 border transition shadow-xl ${
                    isCollected("junc_personnelInfo") ? "border-emerald-500/50" : "border-zinc-800 hover:border-amber-400"
                  }`}>
                    <span className="text-[10px] text-zinc-400 font-mono font-bold group-hover:block hidden">조사하기</span>
                    <span className={`text-[10px] font-mono font-bold group-hover:hidden block ${
                      isCollected("junc_personnelInfo") ? "text-emerald-400" : "text-amber-500"
                    }`}>
                      {isCollected("junc_personnelInfo") ? "인사 기록 확인됨" : "● [인사기록철]"}
                    </span>
                  </div>
                </motion.button>
              </div>

              {/* Flashlight beam layer */}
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

              {/* Angle selector on lower right */}
              <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 bg-black/75 backdrop-blur-sm border border-zinc-800 p-1 rounded-xl text-[10px]">
                <span className="text-zinc-500 px-1 font-sans">구역 선택:</span>
                <button
                  onClick={() => setViewAngle("wide")}
                  className={`px-2 py-1 rounded transition ${
                    viewAngle === "wide" ? "bg-red-950 text-red-400 border border-red-500/30" : "hover:text-white"
                  }`}
                >
                  전체보기
                </button>
                <button
                  onClick={() => setViewAngle("desk")}
                  className={`px-2 py-1 rounded transition ${
                    viewAngle === "desk" ? "bg-red-950 text-red-400 border border-red-500/30" : "hover:text-white"
                  }`}
                >
                  상황 행정대
                </button>
              </div>

              {/* Power Flashlight on upper right */}
              <div className="absolute top-4 right-4 z-30">
                <button
                  onClick={() => setFlashlightOn(!flashlightOn)}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-black/70 transition ${
                    flashlightOn ? "text-emerald-400 hover:text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Power size={14} />
                </button>
              </div>

            </div>
          </div>

          {/* Descriptive Dial Box at the bottom */}
          <div className="relative z-20 min-h-[120px] bg-zinc-950/80 border border-zinc-900 p-4 rounded-xl flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!selectedHotspot ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col justify-center h-full py-2"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-1.5 w-1.5 bg-red-600 rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase">분석 상태 : 대기 중</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    당직 근무실을 조사하십시오. 책상 위 장부와 벽면 자재들에서 소대원들의 어젯밤 이동 기록을 포획하십시오.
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
                    <h4 className="font-bold text-white flex items-center gap-1.5">
                      <Search size={14} className="text-red-500" />
                      {selectedHotspot === "rifleLog" && "총기 수납 관리대장"}
                      {selectedHotspot === "dutyLog" && "소대 당직 상황일지"}
                      {selectedHotspot === "erasedRecordSpot" && "당직실 상황판 (지워진 일지)"}
                      {selectedHotspot === "militaryRadio" && "소대 군용 무전단말기"}
                      {selectedHotspot === "wallClock" && "상황실 행정 벽시계"}
                      {selectedHotspot === "personnelCabinet" && "행정 서랍 (인사 기록철)"}
                    </h4>
                    <button
                      onClick={() => setSelectedHotspot(null)}
                      className="text-[9px] text-zinc-500 hover:text-white font-mono uppercase bg-zinc-900 px-2 py-0.5 rounded"
                    >
                      닫기 [X]
                    </button>
                  </div>

                  {selectedHotspot === "personnelCabinet" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2">
                      <p>
                        당직 행정실 모퉁이의 철제 서류 캐비닛 깊숙한 곳에서 입수한 독수리 GP 소대원 인적 사항 명부입니다.
                      </p>
                      {!isCollected("sq1_erasedLog") ? (
                        <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-rose-300 text-[11px] leading-relaxed my-2">
                          ⚠ <b>수색 자격 제한:</b> 아직 신병의 인사 서류 카드를 점검할 뚜렷한 단서가 발견되지 않았습니다. 먼저 당직대의 지워진 총기 보관 일지 기록([SQ-01] 지워진 총기 보관 일지)을 온전히 확보하십시오.
                        </div>
                      ) : isCollected("junc_personnelInfo") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ <b>수첩 기록 완료:</b> 신병 이준철의 입대일 정보<b>(2004년 05월 13일)</b>를 확인하여 현장 데이터베이스에 동기화해 두었습니다.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-zinc-400 bg-zinc-950 p-2.5 rounded border border-zinc-900 leading-relaxed font-sans">
                            <span className="font-bold text-amber-500 block mb-1">■ 대원 신상 정보 명세표:</span>
                            • 성명: 이준철 (이병)<br />
                            • 생년월일: 1984년 11월 02일<br />
                            • <b>입대일: 2004년 05월 13일</b><br />
                            • 특이사항: 입대 이후 심각한 가위눌림, 공황, 정서 불안을 겪었음.
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "junc_personnelInfo",
                              "personnel_info.png",
                              "이준철 인사기록 카드",
                              "당직실 행정 수납함에서 발견한 병사 인사기록 카드다.\n기록에는 이준철 이병의 입대일이 2004.05.13으로 표시되어 있다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition"
                          >
                            <span>[기록 연동] "입대일 2004.05.13 확인"</span>
                          </button>
                        </div>
                      )}

                      {isCollected("sq1_erasedLog") && (
                        <div className="grid gap-3 pt-2.5 border-t border-zinc-900 mt-3">
                          <div className="rounded-xl bg-zinc-900/60 p-3 border border-zinc-850">
                            <span className="font-bold text-[10px] text-zinc-400 block mb-1">■ 인사 캐비닛 내 보일러실 열쇠</span>
                            {hasStorageKey ? (
                              <p className="text-[11px] text-emerald-450 font-mono font-bold flex items-center gap-1">
                                ✔ [보일러 공구 창고 열쇠] 서류철 뒤편 고리에서 습득 완료하였습니다.
                              </p>
                            ) : (
                              <button
                                onClick={() => setHasStorageKey(true)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-555 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition cursor-pointer"
                              >
                                <span>[창고 열쇠 습득하기]</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "erasedRecordSpot" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2">
                      <p>
                        당직 사관 책상 뒤편에 달린 아크릴 상황판의 현황 공지 영역입니다. 
                      </p>
                      {!isCollected("mq01_lostRifleConfirm") ? (
                        <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-rose-300 text-[11px] leading-relaxed my-2">
                          ⚠ <b>수색 자격 제한:</b> 아직 상황판을 감식할 구체적인 동선 증서가 기재되지 않았습니다. 생활관 입구의 개인화기 거치대 수장고에서 총기가 실제로 분실되었는지 먼저 파악([MQ-01] 총기 분실 사실 확인)하십시오.
                        </div>
                      ) : isCollected("junc_erasedRecord") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ <b>수첩 복구 완료:</b> 지워진 수정액 너머 이준철 이병의 22:10 특이 이동 동배 정황을 포렉스 대조하여 등록 완료했습니다.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-zinc-400 bg-zinc-950 p-2.5 rounded border border-zinc-900 leading-relaxed font-sans">
                            <span className="font-bold text-amber-500 block mb-1">■ 현황판 특이흔적 감식:</span>
                            현황 일지판 구석의 이동 복무 기입 내용이 수정액으로 깊게 지워져 손상되어 있습니다. 
                            누군가 기록을 급하게 덮어쓰거나 지워 인위적으로 은폐를 시도한 것이 확실합니다.
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "junc_erasedRecord",
                              "junc_deleted_record.png",
                              "삭제된 출입 기록",
                              "당직실 상황판 틈에 수정액 지우개 덮어쓰기 방식으로 완전히 도박 소각 처리하려던 이준철의 이탈 기입 필적입니다. 22시 10분경 이준철이 생활관 외부로 빠져 나갔음을 당시 근무 선임이 의도치 않게 기재했다 지운 핵심 위법 증각 사항입니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10px] uppercase tracking-wider rounded-lg transition"
                          >
                            <span>[수정액 분석] 삭제된 출입 기록 수첩 연동 및 복원하기</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "rifleLog" && (
                    <div className="leading-relaxed text-zinc-300 space-y-2">
                      <p>
                        당직대 상황판 위에 널브러져 있는 두꺼운 가죽 재질의 <strong>무기탄약 관리대장</strong>입니다.
                        사동 야간 순찰과 함께 야간 화기 수불 현황을 파악할 수 있는 흔적입니다.
                      </p>
                      {!isCollected("mq01_lostRifleConfirm") ? (
                        <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-rose-300 text-[11px] leading-relaxed my-2">
                          ⚠ <b>수색 자격 제한:</b> 아직 무기 일지를 확인해 볼 만한 사안이 수립되지 않았습니다. 생활관 입구의 개인화기 수납 거치대 수색을 종결하고 총기 분실 여부([MQ-01] 총기 분실 사실 확인)를 먼저 수첩에 확보하십시오.
                        </div>
                      ) : isCollected("sq1_erasedLog") ? (
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/15 p-2.5 text-emerald-300">
                          ✔ <b>수첩 기록 완료:</b> 22:15 총기함 무단 접근 흔적과 고의적으로 마찰된 흔적을 감찰 장부에 대조 등록 완료했습니다.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-amber-400 font-sans leading-relaxed text-[11px] bg-zinc-950 p-2 border border-zinc-900 rounded">
                            <span className="font-bold flex items-center gap-1 mb-1 text-amber-500">■ 총기 관리 일지 (22:15 접근기록 감식):</span>
                            야간 당직용 근무기록 교대란 안쪽에 <b>'22시 15분, 총기 보관함 열림 / 불발'</b>이라고 이준철 이병 서명의 접근 흔적이 발견되었습니다. 누군가 칼날이나 지우개 등으로 문지르려다 실패한 궤적이 그대로 각인되어 있습니다.
                          </p>
                          <button
                            onClick={() => onDiscoverClue(
                              "sq1_erasedLog",
                              "weapon_log_main.png",
                              "총기 관리 일지",
                              "당직대 행정 장부 중 22:15에 접근한 이준철의 서명과 불비 기록이 고스란히 각인된 총기 관리 대장입니다. 지우려다 실패한 궤적으로 보아 고의 은폐의 핵심 시점 동선이 성립됩니다."
                            )}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-550 text-black font-black text-[10.5px] uppercase tracking-wider rounded-lg transition pointer-events-auto cursor-pointer"
                          >
                            <span>[수장기록 감지] "22:15 접근 기록" 확보</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedHotspot === "dutyLog" && (
                    <div className="leading-relaxed text-zinc-300 space-y-1">
                      <p>
                        상병 이종혁이 야간 당직 대기 조장으로 기록 및 서명해 둔 공식 소대 상황 일지입니다.
                      </p>
                      <p className="text-zinc-400">
                        "21:30 야간 순찰 무사고, 23:45 신병 정서불안 생활관 소등 점검 완료" 등의 내용이 적혀 있습니다.
                        이를 통해 상병 이종혁이 평소 신병 이준철의 정서 불안과 배회 습관을 알고 있었고, 그를 각별히 주시 및 경계하며 보호하려 했음이 엿보입니다.
                      </p>
                    </div>
                  )}

                  {selectedHotspot === "militaryRadio" && (
                    <div className="leading-relaxed text-zinc-300 space-y-1">
                      <p>
                        초록색 군용 AN/PRC-99K 주파수 무전단말기입니다.
                      </p>
                      <p className="text-zinc-500 italic">
                        "쉬이이이이익--" 공전하는 백색 노이즈 기계음만 낮게 들려옵니다. 야간 작전 명령 대기망으로 별도의 비상 신호 채널은 수신되지 않고 있습니다.
                      </p>
                    </div>
                  )}

                  {selectedHotspot === "wallClock" && (
                    <div className="leading-relaxed text-zinc-300 space-y-1">
                      <p>
                        보일러 파이프 마루 벽면에 고정된 둥근 아날로그 철제 유리 벽시계입니다.
                      </p>
                      <p className="text-zinc-400">
                        째깍째깍 초침 소리만이 공허한 가설 막사에 흘러넘치고 있습니다. 
                        소총이 감쪽같이 연장대 내부에서 사라진 시각은 대략 <b>22시 10분에서 22시 30분 사이</b>로 비정상 감찰망이 수립되는 시간대입니다.
                      </p>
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
