import React from "react";
import { motion } from "motion/react";
import { X, Search, FileText, CheckCircle, Percent, AlertCircle } from "lucide-react";
import { Clue } from "../types";
import { getNotebookEvidenceList, getCriticalCluesCount } from "../utils/clueMap";

interface NotebookProps {
  clues: Clue[];
  dialogueNotes?: string[];
  onClose: () => void;
  totalCluesCount: number;
}

export default function Notebook({ clues, dialogueNotes = [], onClose }: NotebookProps) {
  const MAIN_EVIDENCE_IDS = [
    "mq01_lostRifleConfirm",
    "sq1_erasedLog",
    "sq4_dvdSecret",
    "sq5_storageTrace",
    "sq6_warehouseTrace",
    "sq3_hiddenRifle"
  ];
  const coreClues = clues.filter(c => MAIN_EVIDENCE_IDS.includes(c.id));
  const suspiciousClues = clues.filter(c => !MAIN_EVIDENCE_IDS.includes(c.id));
  const percentSolved = Math.round((coreClues.length / 6) * 100);

  const notebookItems = getNotebookEvidenceList(clues);
  const collectedNotebookCount = notebookItems.filter(item => item.collected).length;
  const criticalCount = getCriticalCluesCount(clues);
  
  const notebookPercent = Math.round((collectedNotebookCount / 12) * 100);
  const criticalPercent = Math.round((criticalCount / 7) * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-zinc-950/85 p-4 sm:p-6 backdrop-blur-md select-none"
    >
      <motion.div
        initial={{ y: 30, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.95 }}
        transition={{ type: "spring", damping: 25, stiffness: 150 }}
        className="relative max-h-[90vh] w-full max-w-4xl flex flex-col rounded-3xl border border-zinc-700/60 bg-zinc-900 shadow-2xl overflow-hidden text-zinc-100"
      >
        {/* Dossier Header Strip */}
        <div className="absolute left-0 right-0 top-0 h-2 bg-gradient-to-r from-red-700 via-amber-600 to-red-700" />

        {/* Outer Paper Clip Decal (For flavor) */}
        <div className="absolute right-12 top-4 hidden sm:block w-7 h-16 bg-zinc-400/20 border-2 border-zinc-500/20 rounded-b-xl" />

        <div className="flex items-center justify-between border-b border-zinc-800 p-6 md:p-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-red-600/20 px-2 py-0.5 text-[10px] font-black tracking-widest text-red-500 border border-red-500/40">
                대외비 (CONFIDENTIAL)
              </span>
              <span className="font-mono text-xs text-zinc-500 tracking-wider">GP-DOSSIER:502</span>
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-black text-zinc-50 tracking-tight flex items-center gap-2">
              <FileText className="text-zinc-400" size={24} />
              사건 감찰 일지
            </h2>
            <p className="mt-1 text-sm text-zinc-400 font-sans">
              전방 소방 초소 총포류 탈취 의혹 사건 진상조사 기록
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-zinc-800 p-2 text-zinc-400 hover:border-zinc-500 hover:text-white hover:bg-zinc-800 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Dashboard Progress Panel: Double progress tracking counters */}
        <div className="bg-zinc-950/60 border-b border-zinc-800/80 px-6 py-5 md:px-8 flex flex-col md:flex-row gap-6 justify-between select-none">
          {/* Tracker 1: 단서 수첩 */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400 font-bold flex items-center gap-1.5">
                <Search size={14} className="text-emerald-400 animate-pulse" />
                단서 수첩
              </span>
              <span className="text-emerald-400 font-extrabold font-mono">{collectedNotebookCount} / 12 수집</span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400"
                initial={{ width: 0 }}
                animate={{ width: `${notebookPercent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Vertical divider on desktop */}
          <div className="hidden md:block w-[1px] bg-zinc-800" />

          {/* Tracker 2: 사건 해결도 */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400 font-bold flex items-center gap-1.5">
                <FileText size={14} className="text-[#cf2727]" />
                사건 해결도
              </span>
              <span className="text-rose-500 font-extrabold font-mono">{criticalCount} / 7 해결</span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-rose-700 via-red-600 to-amber-500"
                initial={{ width: 0 }}
                animate={{ width: `${criticalPercent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        {/* Custom classification folder content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
          {clues.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 rounded-full bg-zinc-950 p-4 border border-zinc-800 text-zinc-600 animate-pulse">
                <Search size={32} />
              </div>
              <h4 className="text-lg font-bold text-zinc-400">등록된 수집 단서가 비어 있습니다.</h4>
              <p className="mt-2 text-xs text-zinc-500 max-w-sm leading-relaxed">
                각 수사 현장을 찾아 보관함, 문서첩, 자물쇠 등의 세부 영역을 클릭하여 미궁에 빠진 단서를 탐지하십시오.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* BRAND NEW SECTION: 종합 단서 식별표 (12 EVIDENCE PIECES) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b border-zinc-500/10 pb-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <h3 className="text-xs font-bold tracking-wider text-emerald-400 uppercase font-mono">단서 수첩 체크리스트 (TOTAL EVIDENCE STATUS)</h3>
                  <span className="text-[10px] text-zinc-500 font-mono">조사 대상 총 12 항목 ({collectedNotebookCount}/12)</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {notebookItems.map((item) => (
                    <div 
                      key={item.id}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border transition duration-200 ${
                        item.collected 
                          ? "border-emerald-600/20 bg-emerald-950/10 text-emerald-300"
                          : "border-zinc-800/60 bg-zinc-950/20 text-zinc-600"
                      }`}
                    >
                      <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-mono border ${
                        item.collected 
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-300" 
                          : "border-zinc-800 bg-zinc-900 text-zinc-600"
                      }`}>
                        {item.collected ? "✓" : "!"}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className={`text-xs font-bold leading-normal truncate ${item.collected ? "text-zinc-100" : "text-zinc-500 line-through decoration-zinc-800"}`}>
                          {item.name}
                        </h4>
                        <p className={`text-[10px] sm:text-[10.5px] mt-0.5 leading-normal ${item.collected ? "text-zinc-400" : "text-zinc-600"}`}>
                          {item.collected ? item.description : "수색 및 수집 필요"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 1: 핵심 증거 */}
              {coreClues.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <h3 className="text-sm font-bold tracking-wider text-emerald-400">사건 핵심 증거물 (CORE EVIDENCE)</h3>
                    <span className="text-xs text-zinc-500">지정된 범죄 정황 대조 증빙 자료 ({coreClues.length}/6)</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {coreClues.map((clue) => (
                      <div
                        key={clue.id}
                        className="group relative overflow-hidden rounded-2xl border border-zinc-850 bg-zinc-950/40 p-5 hover:border-zinc-700/80 hover:bg-zinc-950 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span className="text-[10px] font-mono tracking-wider text-emerald-500 uppercase font-semibold">
                                {clue.room}
                              </span>
                            </div>
                            {clue.discoveryTime && (
                              <span className="text-[9px] font-mono text-emerald-500 font-bold bg-emerald-950/50 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                                ⏱️ {clue.discoveryTime}
                              </span>
                            )}
                          </div>

                          {/* Dynamic Evidence Image frame */}
                          {clue.evidenceImage && (
                            <div className="my-3 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950 p-1 flex items-center justify-center min-h-[140px] relative">
                              {clue.imageType === "png" ? (
                                <img
                                  src={clue.evidenceImage}
                                  alt={clue.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full max-h-[130px] object-cover rounded-lg"
                                />
                              ) : (
                                <div 
                                  className="w-full flex items-center justify-center rounded-lg overflow-hidden scale-95"
                                  style={{ maxHeight: "130px" }}
                                  dangerouslySetInnerHTML={{ __html: clue.evidenceImage }}
                                />
                              )}
                              <div className="absolute top-1.5 left-1.5 text-[8px] font-mono text-zinc-650 bg-black/60 px-1 rounded pointer-events-none select-none">
                                SECURED
                              </div>
                            </div>
                          )}

                          <h3 className="mt-2 text-base font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                            {clue.title}
                          </h3>
                          <p className="mt-2 text-xs font-sans leading-relaxed text-zinc-350">
                            {clue.text}
                          </p>
                        </div>

                        {clue.details && (
                          <div className="mt-4 border-t border-zinc-900 pt-3 text-[11px] font-sans leading-relaxed text-zinc-450">
                            📁 {clue.details}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 2: 인물 조사 현황 */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                  <span className="h-2 w-2 rounded-full bg-amber-550" />
                  <h3 className="text-sm font-bold tracking-wider text-amber-500">인물 조사 현황 (SUSPECT DOSSIERS)</h3>
                  <span className="text-xs text-zinc-500">대상 인물별 심문 전 확인된 연계 정황 및 불확실한 알리바이</span>
                </div>
                
                <div className="grid gap-4 md:grid-cols-3">
                  {/* 김지우 */}
                  <div className="rounded-2xl border border-zinc-850 bg-zinc-950/20 p-4 space-y-3 hover:border-zinc-800 transition">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-505 text-zinc-500 block">병장 / 최고선임 분대원</span>
                        <h4 className="text-sm font-bold text-zinc-100">김지우</h4>
                      </div>
                      <span className="text-[10px] font-mono text-amber-500 px-1.5 py-0.5 rounded bg-amber-950/30 border border-amber-500/20">
                        근무지 이탈
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      사고 전후 당직 자리를 이탈하고 PX에 출입한 실질적 근거가 매점 영수증 내역을 통해 확인되었습니다. 자안 정황이 성립됩니다.
                    </p>
                    <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>영수증 & 예방 메모</span>
                      <span className={clues.some(c => c.id === "sq4_dvdSecret") ? "text-emerald-400 font-bold" : "text-zinc-600"}>
                        {clues.some(c => c.id === "sq4_dvdSecret") ? "✓ 확보됨" : "● 미확보"}
                      </span>
                    </div>
                  </div>

                  {/* 이종혁 */}
                  <div className="rounded-2xl border border-zinc-850 bg-zinc-950/20 p-4 space-y-3 hover:border-zinc-800 transition">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-505 text-zinc-500 block">상병 / 당직분대장</span>
                        <h4 className="text-sm font-bold text-zinc-100">이종혁</h4>
                      </div>
                      <span className="text-[10px] font-mono text-amber-500 px-1.5 py-0.5 rounded bg-amber-950/30 border border-amber-500/20">
                        문서 위조 흔적
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      야간 총기 수불 관리 대장의 불분명한 지우개 변조 전력을 소지하였으며, 야간에 복도의 보일러 공구 창고로 이동한 발자국 규격이 확보되었습니다.
                    </p>
                    <div className="pt-2 border-t border-zinc-900 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                        <span>수정 자필 장부</span>
                        <span className={clues.some(c => c.id === "sq1_erasedLog") ? "text-emerald-400 font-bold" : "text-zinc-600"}>
                          {clues.some(c => c.id === "sq1_erasedLog") ? "✓ 확보됨" : "● 미확보"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                        <span>복도 군화 & 창고 흔적</span>
                        <span className={clues.some(c => c.id === "sq5_storageTrace" || c.id === "junc_jonghyukBoot" || c.id === "sq6_warehouseTrace") ? "text-emerald-400 font-bold" : "text-zinc-600"}>
                          {clues.some(c => c.id === "sq5_storageTrace" || c.id === "junc_jonghyukBoot" || c.id === "sq6_warehouseTrace") ? "✓ 확보됨" : "● 미확보"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 이준철 */}
                  <div className="rounded-2xl border border-zinc-850 bg-zinc-950/20 p-4 space-y-3 hover:border-zinc-800 transition">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-505 text-zinc-500 block">이병 / 소대 신병</span>
                        <h4 className="text-sm font-bold text-zinc-100">이준철</h4>
                      </div>
                      <span className="text-[10px] font-mono text-amber-500 px-1.5 py-0.5 rounded bg-amber-950/30 border border-amber-500/20">
                        정서 표적 관찰
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      평소 복무 부자연 및 압박과 정서 불안 등이 수집 수첩에서 감지되었으나, 실질적으로 총포를 무단 은닉했는지를 입증할 확고한 물증은 부족합니다.
                    </p>
                    <div className="pt-2 border-t border-zinc-900 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                        <span>관물함 일기장</span>
                        <span className={clues.some(c => c.id === "sq2_lockedLocker") ? "text-emerald-400 font-bold" : "text-zinc-600"}>
                          {clues.some(c => c.id === "sq2_lockedLocker") ? "✓ 확보됨" : "● 미확보"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                        <span>침상 이상 징후 & 배치도</span>
                        <span className={clues.some(c => c.id === "junc_bedConf" || c.id === "junc_bedMovement" || c.id === "junc_bedScratch" || c.id === "junc_mapDuct") ? "text-emerald-400 font-bold" : "text-zinc-600"}>
                          {clues.some(c => c.id === "junc_bedConf" || c.id === "junc_bedMovement" || c.id === "junc_bedScratch" || c.id === "junc_mapDuct") ? "✓ 확보됨" : "● 미확보"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-section: 심문 구두 진술 조서 (INTERROGATION TIMELINE NOTES) */}
                <div className="mt-4 rounded-2xl border border-zinc-850/80 bg-black/30 p-4 space-y-2">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5">
                    <h4 className="text-xs font-mono font-bold text-amber-500 uppercase flex items-center gap-1.5">
                      <span>■ 대면 심문 진술 기록 (INTERROGATION RECORDS)</span>
                    </h4>
                    <span className="text-[9px] font-mono text-zinc-500 font-bold">
                      기록 개수: {dialogueNotes.length} 건
                    </span>
                  </div>
                  
                  {dialogueNotes.length > 0 ? (
                    <div className="space-y-1.5">
                      {dialogueNotes.map((note, idx) => (
                        <div key={idx} className="flex gap-2 items-start text-xs text-zinc-300 font-mono pl-1">
                          <span className="text-[#cf2727] shrink-0 font-bold">▶</span>
                          <span className="leading-relaxed">{note}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-[11px] font-mono text-zinc-500">
                      [ 아직 대면 진술 중 확보된 핵심 인정 진술이 없습니다. 생활관 내 대원들과 [대화하기]를 통해 심문을 이어가십시오. ]
                    </div>
                  )}
                </div>

              </div>

              {/* SECTION 3: 수집된 행적 증거 (SITUATIONAL EVIDENCE) */}
              {suspiciousClues.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <h3 className="text-sm font-bold tracking-wider text-amber-500">인물 행적 상황 단서 (CIRCUMSTANCIAL EVIDENCE)</h3>
                    <span className="text-xs text-zinc-500">대원들 각각의 당일 움직임과 진술 합치성을 검증하기 위한 현장 파편 증거 ({suspiciousClues.length}/7)</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {suspiciousClues.map((clue) => (
                      <div
                        key={clue.id}
                        className="group relative overflow-hidden rounded-2xl border border-amber-950/30 bg-zinc-950/20 p-5 hover:border-amber-500/50 hover:bg-zinc-950 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase font-semibold">
                                {clue.room}
                              </span>
                            </div>
                            {clue.discoveryTime ? (
                              <span className="text-[9px] font-mono text-amber-500 font-bold bg-amber-950/50 border border-amber-500/20 px-1.5 py-0.5 rounded">
                                ⏱️ {clue.discoveryTime}
                              </span>
                            ) : (
                              <span className="text-[9px] px-1.5 py-0.25 font-bold rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">
                                정밀 감식
                              </span>
                            )}
                          </div>

                          {/* Dynamic Evidence Image frame */}
                          {clue.evidenceImage && (
                            <div className="my-3 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950 p-1 flex items-center justify-center min-h-[140px] relative">
                              {clue.imageType === "png" ? (
                                <img
                                  src={clue.evidenceImage}
                                  alt={clue.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full max-h-[130px] object-cover rounded-lg"
                                />
                              ) : (
                                <div 
                                  className="w-full flex items-center justify-center rounded-lg overflow-hidden scale-95"
                                  style={{ maxHeight: "130px" }}
                                  dangerouslySetInnerHTML={{ __html: clue.evidenceImage }}
                                />
                              )}
                              <div className="absolute top-1.5 left-1.5 text-[8px] font-mono text-zinc-650 bg-black/60 px-1 rounded pointer-events-none select-none">
                                SECURED
                              </div>
                            </div>
                          )}

                          <h3 className="mt-2 text-base font-bold text-zinc-100 group-hover:text-amber-300 transition-colors">
                            {clue.title}
                          </h3>
                          <p className="mt-2 text-xs font-sans leading-relaxed text-zinc-350">
                            {clue.text}
                          </p>
                        </div>

                        {clue.details && (
                          <div className="mt-4 border-t border-zinc-900 pt-3 text-[11px] font-sans leading-relaxed text-zinc-450 border-amber-900/10">
                            ⚠️ {clue.details}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Dossier Footer Notes */}
        <div className="border-t border-zinc-800 bg-zinc-950/40 px-6 py-4 md:px-8 flex items-center gap-2 text-zinc-500 text-[10px] font-mono tracking-wider justify-between">
          <span className="flex items-center gap-1.5 uppercase">
            <AlertCircle size={12} className="text-red-500" />
            무단 유출 및 소지 시 형사 처벌 대상자 지정
          </span>
          <span className="hidden sm:inline">COAX-TECH-GP_NET</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
