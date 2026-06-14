import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, ArrowLeft, Terminal, AlertCircle } from "lucide-react";
import { Clue } from "../../types";
import { getNotebookEvidenceList } from "../../utils/clueMap";

interface DeductionBoardProps {
  key?: string;
  onNavigate: (page: any) => void;
  clues: Clue[];
  onSelectEnding: (outcome: "correct" | "wrong") => void;
}

interface Suspect {
  id: string;
  name: string;
  rank: string;
  role: string;
  suspiciousPoints: string;
  alibi: string;
  conclusion: string;
  isCulprit: boolean;
}

export default function DeductionBoard({
  onNavigate,
  clues,
  onSelectEnding
}: DeductionBoardProps) {
  const [selectedSuspect, setSelectedSuspect] = useState<Suspect | null>(null);

  const notebookItems = getNotebookEvidenceList(clues);
  const totalEvidenceCollected = notebookItems.filter(item => item.collected).length;

  const suspects: Suspect[] = [
    {
      id: "jiwoo",
      name: "김지우",
      rank: "병장",
      role: "내무실 최고 선임 분대원",
      suspiciousPoints: "당직분대장에게 이종혁 신병 및 총기함 감시 부탁을 받았으나 자리를 이탈하여 PX에서 취식함.",
      alibi: "사고 시간 전후 22:05에 PX에서 결제한 영수증과 구매 내역이 확보됨.",
      conclusion: "부대 이탈 정황은 확인되나 총기를 수거하거나 이동시킬 물리적 알리바이와 시간이 성립되지 않음.",
      isCulprit: false
    },
    {
      id: "jonghyuk",
      name: "이종혁",
      rank: "상병",
      role: "사고 당일 야간 당직분대장",
      suspiciousPoints: "사고 당일 무기대 연장관리대장 일지 수정 흔적(화이트)이 있으며, 야간에 복도 보일러 부품창고 쪽으로 이동한 전투화(275mm) 발자국 소지가 검출됨.",
      alibi: "총기 지지대 긁힘 패턴과 직접 일치하지 않으며 수첩 보관 여부가 확실하지 않음.",
      conclusion: "야간 거동 수상 및 문서 임의 수정 혐의는 중대하나 총기 본체를 직접 소지하고 은닉한 위치와 매핑되는 직접적 정황 부족.",
      isCulprit: false
    },
    {
      id: "juncheol",
      name: "이준철",
      rank: "이병",
      role: "소대 신입 이등병",
      suspiciousPoints: "총기지지대 아래 미세 철 금속 프레임 긁힘 마찰흔이 검출되었으며, 평소 심리적으로 불안정한 수첩 일기 기재물이 확인됨. 관물대 잠금장치 소지.",
      alibi: "사고 시간인 22:00 ~ 22:30 사이에 알리바이가 전혀 증명되지 않으며 무기함 주변에서 계속 지체 및 서성인 목격 일지가 존재함.",
      conclusion: "침상 바로 위 환풍구 속에서 해당 분실 총기가 발견되었고 지지대 도정 마찰흔 및 개인 일기 수첩 일탈 의사와의 연관성이 매우 높음.",
      isCulprit: true
    }
  ];

  const handleAccuse = () => {
    if (!selectedSuspect) return;
    if (selectedSuspect.isCulprit) {
      onSelectEnding("correct");
    } else {
      onSelectEnding("wrong");
    }
  };

  const isClueCollected = (id: string) => clues.some((c) => c.id === id);

  return (
    <div className="w-full max-w-6xl mx-auto select-none px-2 sm:px-4 text-zinc-150">
      {/* Back to select map */}
      <button
        onClick={() => onNavigate("roomSelect")}
        className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-white transition duration-250 cursor-pointer"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        <span>[ 지도 상황판으로 ]</span>
      </button>

      {/* Main title headers */}
      <div className="mb-10 text-center sm:text-left border-b border-zinc-900 pb-6">
        <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-[#cf2727] border border-red-500/20 px-3 py-1 rounded bg-red-950/20">
          <Clock className="animate-pulse" size={12} />
          <span>최종 판단 단계 (05:20 AM - 일출 직전 상황)</span>
        </div>
        <h2 className="mt-3 text-3xl sm:text-5xl font-black text-zinc-50 tracking-tight leading-none">
          종합 수사 포렌식, <span className="text-[#cf2727]">추리보드</span>
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-zinc-400 font-sans max-w-3xl leading-relaxed">
          수집된 실체적 증거 파편을 연대 대조하고, 범인의 알리바이와 이동 동선을 면밀하게 수사하십시오.<br />
          <b>감찰 단서가 모두 채워지면</b>, 밤을 흔든 실종 화기 소동의 진범을 지목할 수 있습니다.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-6">
          
          {/* Section 1: Cork-Board connection system representation */}
          <div className="relative rounded-3xl border border-zinc-850 bg-zinc-950 p-6 overflow-hidden min-h-[300px] shadow-2xl flex flex-col justify-between">
            {/* Tactical Grid Overlay Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.015)_1px,transparent_1px)] bg-[size:18px_18px] opacity-60 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.04),transparent_70%)] pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
              <span className="font-mono text-[10px] tracking-widest text-zinc-500 font-bold uppercase">Tactical Cork-Board (증거 연계 상황)</span>
              <span className="font-mono text-[10px] font-bold text-[#cf2727]">
                STATUS: {clues.filter(c => ["mq01_lostRifleConfirm", "sq1_erasedLog", "sq4_dvdSecret", "sq5_storageTrace", "sq6_warehouseTrace", "sq3_hiddenRifle"].includes(c.id)).length} / 6 CLUES REGISTERED
              </span>
            </div>

            {/* Suspect Nodes inside the Board */}
            <div className="relative z-10 flex-1 min-h-[180px] w-full rounded-2xl p-4 flex flex-col justify-around md:flex-row gap-6 items-center">
              {suspects.map((sus) => {
                const isSelected = selectedSuspect?.id === sus.id;
                const associatedCluesCount = sus.id === "jiwoo" 
                  ? [isClueCollected("sq4_dvdSecret")].filter(Boolean).length
                  : sus.id === "jonghyuk"
                    ? [isClueCollected("sq1_erasedLog"), isClueCollected("sq5_storageTrace"), isClueCollected("sq6_warehouseTrace")].filter(Boolean).length
                    : [isClueCollected("sq2_lockedLocker"), isClueCollected("sq3_hiddenRifle")].filter(Boolean).length;
                const totalAssocClues = sus.id === "jiwoo" ? 1 : sus.id === "jonghyuk" ? 3 : 2;

                return (
                  <motion.button
                    key={sus.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedSuspect(sus)}
                    className={`relative p-4 rounded-xl border w-full md:w-56 text-left transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer ${
                      isSelected 
                        ? "border-[#cf2727] bg-red-950/25 shadow-lg shadow-red-950/25" 
                        : "border-zinc-850 bg-zinc-900/60 hover:border-zinc-700"
                    }`}
                  >
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-red-600 border border-zinc-900 shadow-md flex items-center justify-center">
                      <div className="h-1 w-1 bg-white rounded-full" />
                    </div>

                    <div className="mt-3">
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold">{sus.rank}</span>
                        <span className="text-[10px] font-mono font-black text-rose-500">
                          {associatedCluesCount}/{totalAssocClues} 단서
                        </span>
                      </div>
                      <h4 className="text-sm font-black text-white">{sus.name}</h4>
                      <p className="text-[10px] text-zinc-400 mt-1 leading-normal font-sans line-clamp-2 h-8">
                        {sus.role}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Collected Clues Checklist panel */}
          <div className="rounded-3xl border border-zinc-850 bg-zinc-950 p-6 shadow-2xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#cf2727] font-mono mb-4">
              확보된 비공식 군감찰 증거물 (All Collected Clues)
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              
              {/* Clue 1: sq1_erasedLog */}
              <ClueCard 
                id="sq1_erasedLog"
                slot="SQ-01"
                title="지워진 총기 보관 일지"
                location="3. 당직실 & 2. 복도 (비상등 내부)"
                text="총기 일지 조작 및 분대원 무단 접근 은폐 혐의 확인"
                collected={isClueCollected("sq1_erasedLog")}
              />

              {/* Clue 2: sq2_lockedLocker */}
              <ClueCard 
                id="sq2_lockedLocker"
                slot="SQ-02"
                title="이준철 이병 개인 일기장"
                location="1. 생활관 (이준철 관물대 D-0513)"
                text="극심한 복무 한계 상황과 탈영에 대한 비정상 일지"
                collected={isClueCollected("sq2_lockedLocker")}
              />

              {/* Clue 3: sq3_hiddenRifle */}
              <ClueCard 
                id="sq3_hiddenRifle"
                slot="SQ-03"
                title="천장 환풍구 속 K2 소총"
                location="1. 생활관 (생활관 침상 위 환풍구)"
                text="실종 상태였던 K2 소총(시리얼 71025) 발견. 탄창이나 실탄은 부재하며, 생활관 천장의 어두운 공조 환풍구 틈에 고정되어 있었습니다."
                collected={isClueCollected("sq3_hiddenRifle")}
              />

              {/* Clue 4: sq4_dvdSecret */}
              <ClueCard 
                id="sq4_dvdSecret"
                slot="SQ-04"
                title="선반 DVD 메모 & PX 영수증"
                location="1. 생활관 (선반 DVD 케이스)"
                text="사고 위시 시점 전후인 22:05에 PX에서 결제된 영수증과, 누군가가 사전에 남겨놓은 감시 경고 비밀 노트 조각입니다."
                collected={isClueCollected("sq4_dvdSecret")}
              />

              {/* Clue 5: sq5_storageTrace */}
              <ClueCard 
                id="sq5_storageTrace"
                slot="SQ-05"
                title="복도의 군화 자국"
                location="2. 복도 (바닥 평면)"
                text="주요 동선 바닥에 찍힌 오염된 군화 흔적. 특정 구역으로 길게 이어지는 자국을 포착했습니다."
                collected={isClueCollected("sq5_storageTrace")}
              />

              {/* Clue 6: sq6_warehouseTrace */}
              <ClueCard 
                id="sq6_warehouseTrace"
                slot="SQ-06"
                title="창고의 은폐 흔적"
                location="4. 창고 (보일러 공구 수색)"
                text="공구창고 내부 수색 결과 발견된 자재 박스 수동 적재 궤적. 정식 이동 일지 및 순찰 지문과 상충하는 흔적입니다."
                collected={isClueCollected("sq6_warehouseTrace")}
              />

            </div>
          </div>
        </div>

        {/* Right Column: Active Suspect profile details & Accusation button */}
        <div className="rounded-3xl border border-zinc-850 bg-zinc-950 p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl min-h-[500px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(239,68,68,0.035),transparent_50%)] pointer-events-none" />

          <div className="relative z-10">
            {selectedSuspect ? (
              <motion.div
                key={selectedSuspect.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 text-xs font-mono"
              >
                <div className="border-b border-zinc-900 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-[9px] font-mono text-zinc-500 font-bold">
                      {selectedSuspect.rank}
                    </span>
                    <h3 className="text-sm font-bold text-white">{selectedSuspect.name}</h3>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1">{selectedSuspect.role}</p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <span className="text-[#cf2727] text-[10px] font-bold block mb-1">■ 주요 혐의 및 의심점</span>
                    <p className="text-zinc-300 leading-relaxed font-sans">{selectedSuspect.suspiciousPoints}</p>
                  </div>
                  <div>
                    <span className="text-emerald-400 text-[10px] font-bold block mb-1">■ 현장 알리바이 검증</span>
                    <p className="text-zinc-300 leading-relaxed font-sans">{selectedSuspect.alibi}</p>
                  </div>
                  <div>
                    <span className="text-blue-400 text-[10px] font-bold block mb-1">■ 최종 감찰 소견</span>
                    <p className="text-zinc-300 leading-relaxed font-sans">{selectedSuspect.conclusion}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-zinc-900/60 p-3 flex gap-2 border border-zinc-850 text-[10.5px] text-zinc-500 font-mono mt-4">
                  <Terminal size={14} className="text-[#cf2727] shrink-0 mt-0.5" />
                  <p>모든 개별 단서 조건(6/6)이 충족되면 적색 [용의 분대원 기안 지목] 버튼이 열리고 최종 기소 포렌식이 실행됩니다.</p>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <AlertCircle size={32} className="text-zinc-700 animate-pulse mb-3" />
                <h4 className="text-sm font-bold text-zinc-400 font-mono text-center">용의 부대원 선택 대기</h4>
                <p className="text-xs text-zinc-500 max-w-xs mt-2 leading-relaxed font-sans w-full">
                  추리보드판 내의 용의자 카드를 탭하여 총기 은실 분실 사건의 실체적 행위자를 지목하십시오.
                </p>
              </div>
            )}
          </div>

          <div className="relative z-10 mt-8 space-y-3">
            {clues.filter(c => ["mq01_lostRifleConfirm", "sq1_erasedLog", "sq4_dvdSecret", "sq5_storageTrace", "sq6_warehouseTrace", "sq3_hiddenRifle"].includes(c.id)).length >= 6 ? (
              <button
                onClick={handleAccuse}
                disabled={!selectedSuspect}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-red-600 to-[#cf2727] hover:from-red-500 hover:to-red-650 text-white disabled:bg-zinc-900 disabled:text-zinc-650 text-xs font-black tracking-widest uppercase transition duration-200 shadow-xl shadow-red-950/40 cursor-pointer pointer-events-auto"
              >
                {selectedSuspect ? `용의자 [ ${selectedSuspect.name} ] 지목 기안` : "용의자를 선택하십시오"}
              </button>
            ) : (
              <div className="p-3.5 rounded-xl border border-red-500/20 bg-red-950/10 text-[10.5px] text-red-100 font-mono text-center leading-relaxed font-sans">
                <span>⚠ 감찰 경고: 미결된 증거가 존재합니다. ({clues.filter(c => ["mq01_lostRifleConfirm", "sq1_erasedLog", "sq4_dvdSecret", "sq5_storageTrace", "sq6_warehouseTrace", "sq3_hiddenRifle"].includes(c.id)).length}/6)</span> <br />
                <span>모든 수색 구역에서 사건 중요 단서를 포착한 뒤 용의자를 지목할 수 있습니다.</span>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

// Sub Clue representation card component
interface ClueCardProps {
  id: string;
  slot: string;
  title: string;
  location: string;
  text: string;
  collected: boolean;
}

function ClueCard({ slot, title, location, text, collected }: ClueCardProps) {
  return (
    <div className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
      collected
        ? "border-emerald-500/25 bg-emerald-950/10 text-emerald-300"
        : "border-zinc-900 bg-zinc-950/40 text-zinc-650 opacity-45"
    }`}>
      <div>
        <div className="flex justify-between items-center pb-1.5 border-b border-zinc-900 mb-2">
          <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-zinc-500">{slot} 증거물</span>
          <span className={`text-[9px] font-mono font-bold ${collected ? "text-emerald-400" : "text-zinc-650"}`}>
            {collected ? "포획 완료" : "수색대기"}
          </span>
        </div>
        <h4 className={`text-sm font-black tracking-tight ${collected ? "text-zinc-100" : "text-zinc-500"}`}>{title}</h4>
        <p className="text-[10px] text-zinc-500 font-mono mt-1">{location}</p>
      </div>

      <p className={`text-[10px] leading-relaxed font-sans mt-3 italic ${collected ? "text-zinc-300" : "text-zinc-600"}`}>
        {collected ? `"${text}"` : "관련 구역 수사 전수 완료 시 해금"}
      </p>
    </div>
  );
}
