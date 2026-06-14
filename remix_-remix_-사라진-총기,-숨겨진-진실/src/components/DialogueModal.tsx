import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MessageSquare, ChevronRight, CornerDownRight, ShieldAlert, User2, BookOpen } from "lucide-react";

interface DialogueModalProps {
  initialSuspectId?: string | null;
  dialogueNotes: string[];
  onAddDialogueNote: (note: string) => void;
  onClose: () => void;
  triggerSound: (type: "click" | "clue" | "alert") => void;
}

interface DialogOption {
  q: string;
  a: string;
  notebookNote?: string;
}

interface SuspectDialogInfo {
  id: string;
  name: string;
  rank: string;
  role: string;
  status: string;
  color: string;
  avatarBg: string;
  options: DialogOption[];
  purpose: string;
}

export default function DialogueModal({ 
  initialSuspectId, 
  dialogueNotes, 
  onAddDialogueNote, 
  onClose, 
  triggerSound 
}: DialogueModalProps) {
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(initialSuspectId || null);
  const [activeDialogIdx, setActiveDialogIdx] = useState<number | null>(null);
  const [responseTypewriter, setResponseTypewriter] = useState<string>("");

  const suspectsData: SuspectDialogInfo[] = [
    {
      id: "jonghyuk",
      name: "이종혁",
      rank: "상병",
      role: "야간 당직 대기 조장 / 당직 분대장",
      status: "기록 변조 의혹 검출",
      color: "border-red-500/30 text-rose-400 bg-red-950/20",
      avatarBg: "from-zinc-900 to-zinc-800",
      purpose: "수정액 변조 전력을 숨기고 무덤덤하게 일관하나 강한 거부 반응으로 의심을 자아냅니다.",
      options: [
        {
          q: "왜 기록을 수정하셨습니까?",
          a: "그걸 왜 나한테 묻냐.\n내일 휴가다.\n괜히 일 키우기 싫었다.",
          notebookNote: "이종혁은 기록을 수정한 사실을 인정했다."
        },
        {
          q: "준철이 무기함에 접근한 걸 알고 있었습니까?",
          a: "봤다.\n근데 별일 아니라고 생각했다.\n설마 진짜 가져갈 줄은 몰랐다."
        },
        {
          q: "왜 바로 보고하지 않았습니까?",
          a: "휴가 하루 전이었다.\n보고하면 부대 전체가 뒤집어진다.\n솔직히...\n모른 척했다."
        }
      ]
    },
    {
      id: "jiwoo",
      name: "김지우",
      rank: "병장",
      role: "내무실 최고 선임 분대원",
      status: "야간 위탈 의혹 검출",
      color: "border-blue-500/30 text-blue-400 bg-blue-950/20",
      avatarBg: "from-zinc-900 to-zinc-800",
      purpose: "근무지 위탈을 시인하며 알리바이를 대조하나, 총기 관리 허점을 방치했음을 드러냅니다.",
      options: [
        {
          q: "이 영수증은 뭡니까?",
          a: "PX에서 산 거다.\n휴가 나가면 보려고 했다.",
          notebookNote: "김지우는 PX 영수증의 주인이 자신이라고 말했다."
        },
        {
          q: "왜 기록을 안 남겼습니까?",
          a: "귀찮았다.\n근데 총기는 안 건드렸다."
        },
        {
          q: "준철과 친했습니까?",
          a: "그냥 같은 생활관이었다.\n특별히 친한 사이는 아니었다."
        }
      ]
    },
    {
      id: "juncheol",
      name: "이준철",
      rank: "이병",
      role: "사건의 핵심 신병",
      status: "심각한 정서 불안 및 고의 은닉 의심",
      color: "border-purple-500/30 text-purple-400 bg-purple-950/20",
      avatarBg: "from-zinc-950 to-zinc-900",
      purpose: "극도로 위축된 심리와 불안을 표출하며, 누군가의 묵인 혹은 지시가 있었음을 암시합니다.",
      options: [
        {
          q: "환풍구에서 당신의 K2 소총이 발견되었습니다.",
          a: "제... 제 소총이 맞습니까?\n그걸 왜 거기 넣었는지 저는 정말 아무것도 모릅니다...\n정말입니다...",
          notebookNote: "이준철은 자신의 K2 소총이 환풍구에서 발견된 것과 관련해 강하게 부인했다."
        },
        {
          q: "사물함의 일기장에 적힌 심적 괴로움은 사실입니까?",
          a: "GP 생활이 너무 숨막혔고 늘 감시당하는 기분이었습니다.\n하지만 아무리 괴로워도 총기를 탈취해 부대를 발칵 뒤집어 놓을 생각까진...\n절대 하지 않았습니다."
        },
        {
          q: "당직실 기록에 22:15에 무기함 주변을 배회한 기록 복원 흔적이 있습니다.",
          a: "그땐 약을 찾으러 당직실 앞 행정 매대를 지난 것뿐입니다.\n그때 복도 한구석에서 보일러실 공구 상자 쪽을 향하시던 선임 분의 모습이 어렴풋이 보였는데...\n너무 어두워서 누군진 못 봤습니다..."
        }
      ]
    }
  ];

  // Set default selection if none provided and component mounted
  useEffect(() => {
    if (!selectedSuspectId && suspectsData.length > 0) {
      setSelectedSuspectId(suspectsData[0].id);
    }
  }, []);

  const handleSelectSuspect = (id: string) => {
    triggerSound("click");
    setSelectedSuspectId(id);
    setActiveDialogIdx(null);
    setResponseTypewriter("");
  };

  const handleSelectOption = (idx: number, option: DialogOption) => {
    triggerSound("click");
    setActiveDialogIdx(idx);
    
    // Simple cinematic typewriter implementation (respecting line breaks)
    setResponseTypewriter("");
    let currentText = "";
    let i = 0;
    const answer = option.a;
    const interval = setInterval(() => {
      if (i < answer.length) {
        currentText += answer[i];
        setResponseTypewriter(currentText);
        i++;
      } else {
        clearInterval(interval);
        // Add important notes to notebook after conversation completes
        if (option.notebookNote) {
          onAddDialogueNote(option.notebookNote);
        }
      }
    }, 20);
  };

  const selectedSuspect = suspectsData.find(s => s.id === selectedSuspectId);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-zinc-950/90 p-4 sm:p-6 backdrop-blur-md select-none"
    >
      <motion.div
        initial={{ y: 30, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.95 }}
        transition={{ type: "spring", damping: 25, stiffness: 150 }}
        className="relative max-h-[90vh] w-full max-w-2xl flex flex-col rounded-3xl border border-zinc-800 bg-[#121315] shadow-2xl overflow-hidden text-zinc-100"
      >
        {/* Military confidential stripe */}
        <div className="absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r from-amber-600 via-red-650 to-amber-600" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-900 px-6 py-4 mt-1">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-red-650/15 px-2 py-0.5 text-[9px] font-black tracking-widest text-[#cf2727] border border-red-500/20 uppercase font-mono">
                대면 조서 (MILITARY INTERVIEW)
              </span>
              <span className="font-mono text-[10px] text-zinc-500">GP-RECORD-REC:402</span>
            </div>
            <h2 className="mt-1 text-lg font-black text-zinc-100 tracking-tight flex items-center gap-2">
              <MessageSquare className="text-red-500 animate-pulse" size={16} />
              소대원 대화조사 [ 대화하기 ]
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-zinc-800 p-2 text-zinc-400 hover:border-zinc-600 hover:text-white hover:bg-zinc-800/50 transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 border-b border-zinc-900 bg-zinc-950/40">
          {suspectsData.map((sus) => {
            const isSelected = selectedSuspectId === sus.id;
            return (
              <button
                key={sus.id}
                onClick={() => handleSelectSuspect(sus.id)}
                className={`py-3 text-center border-b-2 font-mono text-xs font-bold transition-all uppercase cursor-pointer ${
                  isSelected 
                    ? "border-amber-500 text-amber-400 bg-zinc-900/30" 
                    : "border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/10"
                }`}
              >
                {sus.rank} {sus.name}
              </button>
            );
          })}
        </div>

        {/* Layout according to specification:
        ┌─────────────────────┐
        │ 상병 이종혁          │
        ├─────────────────────┤
        │ 대사                 │
        │                      │
        ├─────────────────────┤
        │ 질문 선택            │
        └─────────────────────┘
        */}
        {selectedSuspect ? (
          <div className="flex-1 flex flex-col p-6 space-y-4 overflow-y-auto">
            
            {/* 1. SUSPECT TITLE ACCORDING TO SPEC */}
            <div className="flex items-center justify-between bg-zinc-950/60 border border-zinc-900 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-xs font-bold text-zinc-400">
                  {selectedSuspect.name[0]}
                </div>
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <span>{selectedSuspect.rank} {selectedSuspect.name}</span>
                    <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-850">
                      {selectedSuspect.role}
                    </span>
                  </h3>
                </div>
              </div>
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-amber-500/10 text-amber-400 bg-amber-950/10">
                {selectedSuspect.status}
              </span>
            </div>

            {/* 2. DIALOGUE AREA ACCORDING TO SPEC */}
            <div className="flex-1 min-h-[160px] rounded-2xl border border-zinc-900 bg-black/40 p-5 font-sans relative overflow-hidden flex flex-col justify-between">
              {/* Retro radar grids background effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,19,21,0)_95%,rgba(255,255,255,0.01)_95%)] bg-[length:100%_24px] pointer-events-none" />
              
              <div className="absolute top-3 right-3 flex items-center gap-1.5 text-[8px] font-mono tracking-widest text-[#cf2727] bg-red-950/20 border border-red-500/15 px-1.5 py-0.5 rounded font-bold uppercase animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                Live Audio Feed
              </div>

              {activeDialogIdx !== null ? (
                <div className="space-y-4 z-15 relative mt-2">
                  {/* Player query */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-amber-500 block">수사관 (질문)</span>
                    <p className="text-xs text-zinc-200 pl-2 border-l border-amber-500/40 font-bold">
                      "{selectedSuspect.options[activeDialogIdx].q}"
                    </p>
                  </div>

                  <div className="border-t border-zinc-900 my-2" />

                  {/* Character response */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 block flex items-center gap-1">
                      <CornerDownRight size={11} className="text-emerald-500" />
                      {selectedSuspect.name} ({selectedSuspect.rank})
                    </span>
                    <div className="text-sm font-sans pl-2 leading-relaxed text-zinc-100 whitespace-pre-line font-bold italic">
                      "{responseTypewriter || "..."}"
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-10 text-zinc-500">
                  <User2 size={24} className="text-zinc-700 mb-2" />
                  <p className="text-xs font-mono font-bold">[ 대화 녹취 대기 : 하단의 질문 중 하나를 선택해 주십시오 ]</p>
                  <p className="text-[10.5px] font-sans text-zinc-600 mt-1 max-w-xs">{selectedSuspect.purpose}</p>
                </div>
              )}

              {/* Status Alert */}
              <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                <ShieldAlert size={12} className="text-red-500" />
                <span>대화는 단서 획득을 목적하며 유죄 여부를 함부로 단정하지 않습니다.</span>
              </div>
            </div>

            {/* 3. QUESTION SELECTION ACCORDING TO SPEC */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-wider font-bold text-zinc-500 uppercase flex items-center gap-1">
                <span>• 질문 선택 (QUESTIONS)</span>
                {activeDialogIdx !== null && selectedSuspect.options[activeDialogIdx].notebookNote && (
                  <span className="text-[9px] text-[#cf2727] font-sans font-bold flex items-center gap-1 ml-auto bg-red-950/10 border border-red-500/15 px-1.5 py-0.25 rounded animate-fade-in">
                    <BookOpen size={10} />
                    수첩에 수사 기록 등록됨!
                  </span>
                )}
              </span>
              
              <div className="grid gap-2">
                {selectedSuspect.options.map((opt, i) => {
                  const isAsking = activeDialogIdx === i;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(i, opt)}
                      className={`w-full py-2.5 px-4 rounded-xl border text-left text-xs font-sans transition-all duration-150 flex items-center justify-between cursor-pointer ${
                        isAsking 
                          ? "border-amber-500/50 bg-amber-950/20 text-amber-300 font-bold" 
                          : "border-zinc-850 bg-zinc-900/10 hover:border-zinc-700 hover:bg-zinc-900/30 text-zinc-300 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-[#cf2727] shrink-0" />
                        <span>{opt.q}</span>
                      </div>
                      
                      {opt.notebookNote && dialogueNotes.includes(opt.notebookNote) && (
                        <span className="text-[9px] bg-zinc-900 text-zinc-500 border border-zinc-800 px-1 py-0.25 rounded">정리됨</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500">
            <User2 size={36} className="text-zinc-700 mb-2" />
            <p className="text-xs font-mono font-bold">인물을 선택해 대화해 주십시오.</p>
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-zinc-900 bg-zinc-950/60 px-6 py-4 flex items-center gap-2 text-zinc-500 text-[10px] font-mono tracking-wider justify-between">
          <span className="flex items-center gap-1.5 uppercase">
            <ShieldAlert size={12} className="text-[#cf2727]" />
            군사 기밀 사건조사록 - 제3자 발설 금지
          </span>
          <span>SYSTEM CHOOSE-RAMP</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
