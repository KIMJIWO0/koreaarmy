import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clipboard, ShieldAlert, CheckCircle, Loader2, RefreshCw } from "lucide-react";

interface EvidenceModalProps {
  key?: string;
  id?: string;
  imageName: string;
  title: string;
  description: string;
  onRecord: (evidenceImage?: string, imageType?: "svg" | "png") => void;
  onClose?: () => void;
}

// Client-side static module-level cache to persist across component remounts
const illustrationCache: Record<string, { type: string; data: string }> = {};

export default function EvidenceModal({ id, imageName, title, description, onRecord }: EvidenceModalProps) {
  const cacheKey = id || imageName;
  const cachedResult = illustrationCache[cacheKey];

  const [illustration, setIllustration] = useState<{ type: string; data: string } | null>(cachedResult || null);
  const [loading, setLoading] = useState(!cachedResult);
  const [logIndex, setLogIndex] = useState(0);

  // Tactical scanning loading text updates
  const loadingLogs = [
    "접속 중: 군 전용 수사망 GP-NET 채널...",
    "감청 완료: 연장대장 및 군화 자국 포렌식 수합지...",
    "데이터 해독 중: 암호화된 이미지 파일 패킷...",
    "군용 AI 현장 재구성 복원 처리 중..."
  ];

  useEffect(() => {
    // Cycle scanning logs
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev < loadingLogs.length - 1 ? prev + 1 : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchIllustration = async () => {
    // If already initialized from cache, bypass action
    if (illustrationCache[cacheKey]) {
      setIllustration(illustrationCache[cacheKey]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      // 1-second timeout promise racing the network to protect performance goal
      const timeoutPromise = new Promise<{ type: string; data: string }>((_, reject) => {
        setTimeout(() => reject(new Error("TIMEOUT")), 1000);
      });

      const fetchPromise = (async () => {
        const res = await fetch("/api/generate-illustration", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            clueId: cacheKey,
            title: title,
            details: description,
          }),
        });

        if (!res.ok) {
          throw new Error("HTTP error " + res.status);
        }

        const parsed = await res.json();
        if (parsed.type && parsed.data) {
          return parsed;
        } else {
          throw new Error("Invalid response format");
        }
      })();

      // Race completion against the 1-second constraint
      const result = await Promise.race([fetchPromise, timeoutPromise]);
      illustrationCache[cacheKey] = result;
      setIllustration(result);
    } catch (err) {
      console.warn("Dynamic AI illustration retrieved fallbacks or exceeded time, resolving to fallback.", err);
      // Client-side instant failover fallback
      const fallbackResult = {
        type: "svg",
        data: getClientBackupSvg(cacheKey, title, description),
      };
      illustrationCache[cacheKey] = fallbackResult;
      setIllustration(fallbackResult);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIllustration();
  }, [id, imageName, title, description]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 md:p-6 backdrop-blur-md select-none"
    >
      <motion.div
        initial={{ y: 30, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 30, scale: 0.95 }}
        transition={{ type: "spring", damping: 25, stiffness: 150 }}
        className="relative w-full max-w-lg flex flex-col rounded-3xl border border-[#cf2727]/30 bg-zinc-900 shadow-3xl text-zinc-100 overflow-hidden"
      >
        {/* Decorative Top Beam */}
        <div className="left-0 right-0 top-0 h-1 bg-gradient-to-r from-red-600 via-zinc-800 to-red-600" />

        <div className="p-6 md:p-8 space-y-6">
          {/* Header Area */}
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[9px] font-mono font-black tracking-widest text-[#cf2727] uppercase bg-red-950/15 border border-red-500/20 px-2 py-0.5 rounded">
              <ShieldAlert size={12} className="animate-pulse" />
              군사 기밀 증거 분석 (EVIDENCE ANALYSIS)
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1.5 flex items-center gap-2">
              <Clipboard size={22} className="text-zinc-500 animate-pulse" />
              {title}
            </h3>
          </div>

          {/* Dynamic Illustration Container */}
          <div className="bg-zinc-950/70 rounded-2xl border border-zinc-850 p-4 shadow-inner flex flex-col items-center justify-center min-h-[180px] sm:min-h-[220px] relative overflow-hidden">
            {loading ? (
              <div className="flex flex-col items-center justify-center space-y-4 py-8 text-center">
                {/* Tactical Radar Screen Scanning Loading effect */}
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-12 h-12 rounded-full border border-red-500/10 animate-ping" />
                  <div className="absolute w-16 h-16 rounded-full border border-emerald-500/20 animate-pulse" />
                  <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
                </div>
                <div className="space-y-1.5 z-10 px-4">
                  <div className="text-[10px] font-mono font-bold tracking-widest text-emerald-500 uppercase animate-pulse">
                    [ 포렌식 화상 데이터 원격 복원 중 ]
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400 font-medium">
                    {loadingLogs[logIndex]}
                  </div>
                </div>
              </div>
            ) : illustration ? (
              <div className="w-full h-full flex items-center justify-center">
                {illustration.type === "png" ? (
                  <img
                    src={illustration.data}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[220px] object-cover rounded-xl border border-zinc-800 shadow-2xl"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center rounded-xl overflow-hidden shadow-2xl"
                    dangerouslySetInnerHTML={{ __html: illustration.data }}
                  />
                )}
                {/* Lens / Target Overlay decal */}
                <div className="absolute inset-0 border border-zinc-800/10 rounded-2xl pointer-events-none" />
                <div className="absolute top-2 left-2 text-[8px] font-mono text-zinc-600 tracking-wider">
                  [ REC_MON_B_2004 ]
                </div>
              </div>
            ) : (
              <div className="text-zinc-500 text-xs font-mono py-8 flex flex-col items-center gap-2">
                <span>증거 이미지를 해독하지 못했습니다.</span>
                <button
                  onClick={fetchIllustration}
                  className="flex items-center gap-1 px-3 py-1 bg-zinc-800 rounded border border-zinc-700 hover:text-white transition"
                >
                  <RefreshCw size={12} /> 재시도
                </button>
              </div>
            )}
          </div>

          {/* Narrative context text */}
          <div className="bg-zinc-950/60 rounded-xl p-4 border border-zinc-900 leading-relaxed text-xs text-zinc-300 font-sans space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase font-mono block font-bold">감찰관 분석 소견:</span>
            <p className="whitespace-pre-line text-[11px] sm:text-xs leading-relaxed">{description}</p>
          </div>

          {/* Buttons controls */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => {
                if (illustration) {
                  onRecord(illustration.data, illustration.type as "svg" | "png");
                } else {
                  onRecord();
                }
              }}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-black font-black text-xs sm:text-sm uppercase tracking-widest rounded-2xl transition shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle size={16} />
              수첩에 기록 완료
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Procedural client-side backup SVGs matching exactly game clues for robust offline / error failover
function getClientBackupSvg(clueId: string, title: string, details: string): string {
  const normId = (clueId || "").toLowerCase();
  const normTitle = (title || "").toLowerCase();
  const normDetails = (details || "").toLowerCase();

  // 1. Bed Scratch Frame (No Rifle Rack)
  if (normId.includes("scratch") || normTitle.includes("긁힘") || normTitle.includes("프레임")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#0c0a09" />
        <rect x="15" y="15" width="370" height="220" fill="#141416" rx="6" />
        <!-- Bed frame structure -->
        <rect x="160" y="20" width="60" height="210" fill="url(#metalGrad)" stroke="#3f3f46" stroke-width="1.5" />
        <rect x="20" y="120" width="140" height="25" fill="#1c1917" stroke="#292524" />
        <rect x="220" y="120" width="160" height="25" fill="#1c1917" stroke="#292524" />
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#27272a" />
            <stop offset="30%" stop-color="#52525b" />
            <stop offset="50%" stop-color="#3f3f46" />
            <stop offset="80%" stop-color="#18181b" />
            <stop offset="100%" stop-color="#27272a" />
          </linearGradient>
          <linearGradient id="scratchLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="60%" stop-color="#e4e4e7" />
            <stop offset="100%" stop-color="#71717a" />
          </linearGradient>
        </defs>
        <!-- Scratch marks -->
        <path d="M 175 80 C 190 95 195 115 185 135" stroke="url(#scratchLight)" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="M 180 95 C 195 110 200 120 190 145" stroke="url(#scratchLight)" stroke-width="2" fill="none" stroke-linecap="round" />
        <path d="M 170 120 C 180 125 182 140 178 155" stroke="url(#scratchLight)" stroke-width="2" fill="none" stroke-linecap="round" />
        <!-- Metric Target -->
        <circle cx="185" cy="115" r="30" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2" />
        <line x1="185" y1="115" x2="260" y2="70" stroke="#ef4444" stroke-width="1.5" />
        <rect x="250" y="45" width="125" height="40" rx="4" fill="#000" stroke="#ef4444" stroke-width="1.2" />
        <text x="256" y="58" font-size="8.5" fill="#ef4444" font-weight="bold" font-family="monospace">SCRATCH DETECTED</text>
        <text x="256" y="68" font-size="7" fill="#a1a1aa">철제 격침 지지대 긁힘</text>
        <text x="256" y="78" font-size="7" fill="#71717a">최근 마찰에 의한 도정 이탈</text>
        <text x="30" y="40" font-size="11" fill="#f4f4f5" font-weight="extrabold">침상 철제 프레임 마찰 흔적</text>
        <text x="30" y="215" font-size="8" fill="#71717a" font-family="monospace">junc_bedScratch / CRITICAL_TRACE</text>
      </svg>
    `.trim();
  }

  // 2. Lost Rifle Confirm (Empty shelf / weapon cabinet)
  if (normId.includes("lostrifle") || normTitle.includes("분실") || normTitle.includes("cabinet")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#030712" />
        <rect x="15" y="15" width="370" height="220" rx="6" fill="#080a11" stroke="#1f2937" stroke-width="1.5" />
        <!-- Rifle rack columns -->
        <line x1="80" y1="15" x2="80" y2="235" stroke="#111827" stroke-width="5" />
        <line x1="160" y1="15" x2="160" y2="235" stroke="#111827" stroke-width="5" />
        <line x1="240" y1="15" x2="240" y2="235" stroke="#111827" stroke-width="5" />
        <line x1="320" y1="15" x2="320" y2="235" stroke="#111827" stroke-width="5" />
        <!-- K2 Rifles sitting inside (Slot 1, 3, 4) -->
        <g opacity="0.6">
          <rect x="40" y="45" width="16" height="140" fill="#1e293b" rx="2" stroke="#475569" />
          <line x1="48" y1="45" x2="48" y2="185" stroke="#0f172a" />
          <text x="48" y="115" fill="#64748b" font-size="7" text-anchor="middle" font-family="monospace">K2</text>
        </g>
        <!-- Slot 2 is EMPTY -->
        <g>
          <rect x="110" y="45" width="20" height="140" fill="#7f1d1d" rx="2" stroke="#ef4444" stroke-width="1" stroke-dasharray="3 2" opacity="0.2" />
          <line x1="100" y1="40" x2="140" y2="190" stroke="#ef4444" stroke-width="2" />
          <line x1="140" y1="40" x2="100" y2="190" stroke="#ef4444" stroke-width="2" />
          <rect x="90" y="95" width="60" height="24" rx="3" fill="#7f1d1d" stroke="#ef4444" stroke-width="1.2" />
          <text x="120" y="109" fill="#ffffff" font-size="8" font-weight="extrabold" text-anchor="middle" font-family="monospace">EMPTY</text>
          <text x="120" y="116" fill="#fca5a5" font-size="6" font-weight="bold" text-anchor="middle">4번 거치대 분실</text>
        </g>
        <g opacity="0.6">
          <rect x="190" y="45" width="16" height="140" fill="#1e293b" rx="2" stroke="#475569" />
          <text x="198" y="115" fill="#64748b" font-size="7" text-anchor="middle" font-family="monospace">K2</text>
        </g>
        <g opacity="0.6">
          <rect x="270" y="45" width="16" height="140" fill="#1e293b" rx="2" stroke="#475569" />
          <text x="278" y="115" fill="#64748b" font-size="7" text-anchor="middle" font-family="monospace">K2</text>
        </g>
        <rect x="25" y="195" width="350" height="25" fill="#1c0f0f" stroke="#7f1d1d" />
        <text x="35" y="211" font-size="8" fill="#ef4444" font-weight="bold" font-family="monospace">DETECTION_ALERT: RIFLE CABINET 거치대 #4 비어있음 확인</text>
      </svg>
    `.trim();
  }

  // 3. Lee Joon-chul's Diary (Lockbox / Journal)
  if (normId.includes("diary") || normId.includes("locker") || normTitle.includes("일기장") || normTitle.includes("일기")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <defs>
          <linearGradient id="parchment" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fafaf9" />
            <stop offset="100%" stop-color="#ebdcb9" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="#0c0a09" />
        <rect x="40" y="20" width="320" height="210" rx="8" fill="url(#parchment)" stroke="#854d0e" stroke-width="2" />
        <line x1="80" y1="20" x2="80" y2="230" stroke="#f87171" stroke-width="1" />
        <line x1="40" y1="65" x2="360" y2="65" stroke="#b7b5a1" stroke-width="0.7" />
        <line x1="40" y1="95" x2="360" y2="95" stroke="#b7b5a1" stroke-width="0.7" />
        <line x1="40" y1="125" x2="360" y2="125" stroke="#b7b5a1" stroke-width="0.7" />
        <line x1="40" y1="155" x2="360" y2="155" stroke="#b7b5a1" stroke-width="0.7" />
        <line x1="40" y1="185" x2="360" y2="185" stroke="#b7b5a1" stroke-width="0.7" />
        <!-- Handwriting texts -->
        <text x="95" y="50" font-size="12" font-weight="bold" fill="#78350f" font-family="serif">이준철 이병 수첩 일기장</text>
        <text x="95" y="85" font-size="9" fill="#1c1917" font-family="serif" font-weight="bold">"숨쉬기가 가빠지고 내무반 전체가 감옥 같다..."</text>
        <text x="95" y="115" font-size="9" fill="#1c1917" font-family="serif" font-weight="bold">"만약 소총이 사라져 버리면 보초도 빠질 수 있고"</text>
        <text x="95" y="145" font-size="9" fill="#1c1917" font-family="serif" font-weight="bold">"이 숨쉴 곳 선상에서 탈영해버리고 싶어..."</text>
        
        <rect x="210" y="165" width="135" height="45" fill="#fef08a" stroke="#ca8a04" stroke-width="1.2" stroke-dasharray="3 1" opacity="0.9" />
        <text x="216" y="180" font-size="8" fill="#ca8a04" font-weight="bold" font-family="monospace">MIL_PSYCH_STATE:</text>
        <text x="216" y="192" font-size="8.5" fill="#ca8a04" font-weight="bold" font-family="sans-serif">이준철 이병 정서 불안정</text>
        <text x="216" y="202" font-size="8" fill="#a16207">D-0513 관물대 dial 해독</text>
      </svg>
    `.trim();
  }

  // 4. Hallway Bootprint (Dust standard outsole match)
  if (normId.includes("footprint") || normId.includes("boot") || normTitle.includes("군화") || normTitle.includes("발자국")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#08070b" />
        <rect x="20" y="20" width="360" height="210" fill="#111116" rx="4" />
        <!-- Scanner grid lines -->
        <circle cx="200" cy="125" r="95" fill="none" stroke="#22c55e" stroke-width="1" stroke-dasharray="4 4" opacity="0.6" />
        <line x1="200" y1="20" x2="200" y2="230" stroke="#22c55e" stroke-width="0.8" opacity="0.3" />
        <line x1="20" y1="125" x2="380" y2="125" stroke="#22c55e" stroke-width="0.8" opacity="0.3" />
        <!-- Boot outline -->
        <path d="M 185 55 C 155 70 155 115 165 135 C 155 150 155 180 160 210 C 160 218 225 218 225 210 C 230 180 230 150 220 135 C 230 115 230 70 200 55 Z" 
              fill="none" stroke="#10b981" stroke-width="3" />
        <path d="M 175 75 L 210 75 M 172 95 L 213 95 M 168 115 L 217 115 M 178 145 L 207 145 M 172 165 L 213 165 M 172 185 L 213 185" 
              stroke="#10b981" stroke-width="1.8" />
        <!-- Metrology details -->
        <text x="245" y="55" font-size="9" fill="#10b981" font-weight="bold" font-family="monospace">GRID SCAN v4.1</text>
        <text x="245" y="75" font-size="9.5" fill="#f3f4f6">전투화 규격: 275mm</text>
        <text x="245" y="90" font-size="8" fill="#9ca3af">패턴: 육군 보급 전투화</text>
        <text x="245" y="105" font-size="8.5" fill="#ef4444" font-weight="bold">이종혁 당직분대장 대조 100%</text>
        <rect x="242" y="115" width="125" height="45" fill="#0e1710" stroke="#10b981" stroke-width="1" />
        <text x="248" y="128" font-size="7.5" fill="#10b981" font-weight="bold" font-family="monospace">INFO: DUST TRACE</text>
        <text x="248" y="138" font-size="7" fill="#a1a1aa">야간 부제실로 통하는 노면</text>
        <text x="248" y="148" font-size="7" fill="#a1a1aa">단시간 전 흙가루 흔적 각인</text>
        <text x="35" y="42" font-size="12" fill="#fff" font-weight="black">복도 바닥 군화 자국</text>
      </svg>
    `.trim();
  }

  // 5. Warehouse hiding place (Moved crates)
  if (normId.includes("warehouse") || normId.includes("crate") || normTitle.includes("창고") || normTitle.includes("은폐")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#0f0e0d" />
        <rect x="15" y="15" width="370" height="220" fill="#1c1917" rx="4" />
        <!-- Crates stacked in storage -->
        <rect x="35" y="90" width="85" height="120" fill="#44403c" stroke="#292524" stroke-width="2" />
        <line x1="35" y1="130" x2="120" y2="130" stroke="#292524" />
        <line x1="77" y1="90" x2="77" y2="210" stroke="#292524" />
        <!-- Shifted crate outlines (The dusty hollow spot) -->
        <rect x="150" y="110" width="110" height="100" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4" />
        <text x="205" y="155" font-size="9.5" fill="#f59e0b" font-weight="extrabold" text-anchor="middle" font-family="monospace">MOVED MILITARY CRATE</text>
        <text x="205" y="170" font-size="8.5" fill="#a8a29e" text-anchor="middle">격외 바닥 흙먼지 공백 발견</text>
        <!-- The crate set next to it -->
        <rect x="180" y="120" width="105" height="90" fill="#78716c" stroke="#44403c" stroke-width="1.5" />
        <line x1="180" y1="165" x2="285" y2="165" stroke="#44403c" />
        <text x="35" y="40" font-size="12" fill="#fff" font-weight="black">보일러실 보관함 박스 은폐 자국</text>
        <text x="35" y="52" font-size="8" fill="#a19c96">인위적으로 치워진 대형 부품창고 박스 대조 분석</text>
        <text x="355" y="32" font-size="8" fill="#ef4444" font-family="monospace">[ CASE #5B ]</text>
      </svg>
    `.trim();
  }

  // 5.5 Personnel Record Card (이준철 인사기록 카드)
  if (normId.includes("personnel") || normTitle.includes("인사기록")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <defs>
          <linearGradient id="folderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ebdcb9" />
            <stop offset="100%" stop-color="#ca9a55" />
          </linearGradient>
          <linearGradient id="paperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5eecd" />
            <stop offset="60%" stop-color="#ebdcb9" />
            <stop offset="100%" stop-color="#d9be8f" />
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="#0a0a0c" />
        <rect x="15" y="15" width="370" height="220" rx="4" fill="#141416" stroke="#2c2c31" stroke-width="1.5" />
        <rect x="40" y="25" width="320" height="200" rx="6" fill="url(#folderGrad)" stroke="#493213" stroke-width="1.5" />
        <rect x="50" y="32" width="300" height="186" rx="3" fill="url(#paperGrad)" stroke="#8b7250" stroke-width="1.2" />
        <rect x="58" y="38" width="284" height="20" fill="#4d3b21" rx="2" />
        <text x="200" y="52" font-size="11" font-weight="black" fill="#fcf9ec" text-anchor="middle" letter-spacing="3">병 사 인 사 기 록 카 드</text>
        <rect x="62" y="68" width="55" height="70" fill="#d2c39e" stroke="#7d6a4c" stroke-width="1.5" />
        <path d="M 90 85 C 96 85, 101 90, 101 96 C 101 102, 96 107, 90 107 C 84 107, 79 102, 79 96 C 79 90, 84 85, 90 85 Z" fill="#6d5d44" />
        <path d="M 70 132 C 70 120, 110 120, 110 132 Z" fill="#6d5d44" stroke="#7d6a4c" stroke-width="1" />
        <text x="90" y="130" font-size="7" font-weight="bold" fill="#f5f1df" text-anchor="middle">사진 (PHOTO)</text>
        <text x="130" y="80" font-size="9" font-weight="bold" fill="#3c2f1d">성 명:</text>
        <text x="175" y="80" font-size="9.5" font-weight="black" fill="#1d150b">이준철</text>
        <line x1="170" y1="82" x2="250" y2="82" stroke="#4d3b21" stroke-width="0.8" />
        <text x="260" y="80" font-size="9" font-weight="bold" fill="#3c2f1d">계 급:</text>
        <text x="295" y="80" font-size="9.5" font-weight="black" fill="#1d150b">이병</text>
        <line x1="290" y1="82" x2="335" y2="82" stroke="#4d3b21" stroke-width="0.8" />
        <text x="130" y="102" font-size="9" font-weight="bold" fill="#3c2f1d">군 번:</text>
        <text x="175" y="102" font-size="9" font-weight="bold" fill="#1d150b" font-family="monospace">04-72005139</text>
        <line x1="170" y1="104" x2="335" y2="104" stroke="#4d3b21" stroke-width="0.8" />
        <text x="130" y="124" font-size="9" font-weight="bold" fill="#3c2f1d">소 속:</text>
        <text x="175" y="124" font-size="9" font-weight="black" fill="#5c4521">생활관 배정 신병</text>
        <line x1="170" y1="126" x2="335" y2="126" stroke="#4d3b21" stroke-width="0.8" />
        <rect x="58" y="148" width="284" height="24" fill="none" stroke="#ef4444" stroke-width="1.8" rx="2" />
        <rect x="58" y="148" width="284" height="24" fill="#fee2e2" opacity="0.3" />
        <text x="66" y="164" font-size="9.5" font-weight="black" fill="#ef4444">입 대 일 (ENLIST):</text>
        <text x="175" y="164" font-size="11" font-weight="black" fill="#b91c1c" font-family="monospace">2004.05.13</text>
        <text x="250" y="163" font-size="7" font-weight="bold" fill="#ef4444" font-family="monospace">★ LOCKER PUZZLE CLUE</text>
        <circle cx="310" cy="115" r="16" fill="none" stroke="#b91c1c" stroke-width="1.5" opacity="0.8" />
        <rect x="298" y="112" width="24" height="6" fill="#b91c1c" opacity="0.2" />
        <text x="310" y="118" font-size="6.5" font-weight="black" fill="#b91c1c" text-anchor="middle" opacity="0.8">대한민국</text>
        <text x="310" y="125" font-size="6.5" font-weight="black" fill="#b91c1c" text-anchor="middle" opacity="0.8">육군참모</text>
        <rect x="58" y="180" width="284" height="28" fill="#e6d8b3" rx="1" />
        <text x="64" y="191" font-size="7.5" font-weight="bold" fill="#5c4b31">※ 신상 특이사항 수집 보고:</text>
        <text x="64" y="201" font-size="7.5" fill="#5c4b31">입대 이후 심지적 공황, 가위눌림, 정서 불안, 야간 경계 고립 호소.</text>
        <rect x="270" y="4" width="70" height="15" fill="#b91c1c" rx="2" transform="rotate(6, 270, 4)" />
        <text x="305" y="15" font-size="8.5" font-weight="black" fill="#ffffff" text-anchor="middle" font-family="monospace" transform="rotate(6, 270, 4)">기밀문서</text>
      </svg>
    `.trim();
  }

  // 6a. Weapon Management Log (sq1_erasedLog) - EXCLUSIVE Weapon-related evidence
  if (normId.includes("sq1_erasedlog") || normId === "erased_log") {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#020617; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#090d16" />
        <rect x="15" y="15" width="370" height="220" rx="3" fill="#1e293b" stroke="#334155" />
        <rect x="25" y="25" width="350" height="30" fill="#0f172a" />
        <text x="35" y="44" font-size="11" font-weight="bold" fill="#38bdf8">[ 총기·탄약 관리대장 (무기 기록) ]</text>
        <text x="35" y="80" font-size="9" fill="#94a3b8">21:30 야간 당직용 공석 정호 대조 주간 검사 완료</text>
        <text x="35" y="110" font-size="9" fill="#94a3b8">22:00 전 소초 무기함 거치 정상 잠금 확인 및 관리대장 기록</text>
        
        <!-- Modified Line erased with correction white -->
        <rect x="30" y="125" width="340" height="32" fill="#450a0a" stroke="#ef4444" stroke-width="1.2" />
        <text x="40" y="139" font-size="9" fill="#ef4444" font-weight="bold" decoration="line-through">22:15 총기보관함 열림 - 특이사항 기재 안함</text>
        <text x="40" y="151" font-size="8.5" fill="#f59e0b" font-weight="black">★ 무단 조작 흔적: 22:15 이준철 무기보관대 열림 정황</text>
        
        <text x="35" y="190" font-size="9" fill="#94a3b8">※ 총포 검사결과: K2 소총 기동 무단 변경 감지 / 관리관 수정</text>
        <rect x="10" y="10" width="380" height="230" fill="none" stroke="#f43f5e" stroke-width="1" stroke-dasharray="8 4" opacity="0.3" />
        <text x="310" y="215" font-size="8" fill="#f43f5e" font-weight="bold" font-family="monospace">WEAPON_LOG</text>
      </svg>
    `.trim();
  }

  // 6b. Duty Room Situation Board (junc_erasedRecord) - EXCLUSIVE Personnel movement and daily status
  if (normId.includes("junc_erasedrecord") || normId.includes("erasedrecordspot") || normId.includes("erased_record") || (normId.includes("record") && !normId.includes("personnel"))) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#090518; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#090518" />
        <rect x="15" y="15" width="370" height="220" rx="4" fill="#0f172a" stroke="#334155" />
        <rect x="25" y="25" width="350" height="30" fill="#1e293b" />
        <text x="35" y="44" font-size="11" font-weight="bold" fill="#f59e0b">[ 당직실 상황판 ─ 대원 야간 이동상황 ]</text>
        
        <text x="35" y="80" font-size="9" fill="#10b981">22:05 김지우 병장 ─ PX 복리후생 매점 출입 (식료품 구매)</text>
        
        <!-- Modified Line: erased with correction white -->
        <rect x="30" y="100" width="340" height="32" fill="#2d124d" stroke="#a78bfa" stroke-width="1.2" />
        <text x="40" y="114" font-size="9" fill="#a78bfa" font-weight="bold" decoration="line-through">22:10 이준철 이병 ─ 화장실 가다 배회 목란 기재</text>
        <text x="40" y="126" font-size="8.5" fill="#f472b6" font-weight="black">★ 지워진 수정액 복원: 22:10 이준철 이병 생활관 무단 이탈 감지</text>
        
        <text x="35" y="155" font-size="9" fill="#38bdf8">22:20 이종혁 상병 ─ 야간 방어 초소 순찰 순계 (Patrol)</text>
        <text x="35" y="180" font-size="9" fill="#94a3b8">22:30 GP 전초 상황 이상 무 ─ 간부 보고 완료 (Normal)</text>
        
        <rect x="10" y="10" width="380" height="230" fill="none" stroke="#a78bfa" stroke-width="1" stroke-dasharray="8 4" opacity="0.3" />
        <text x="305" y="215" font-size="8" fill="#a78bfa" font-weight="bold" font-family="monospace">SITUATION_BOARD</text>
      </svg>
    `.trim();
  }

  // 6c. Other logs/records fallback
  if (normId.includes("log") || normId.includes("record") || normTitle.includes("일지") || normTitle.includes("기록")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#020617; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#090d16" />
        <rect x="15" y="15" width="370" height="220" rx="3" fill="#1e293b" stroke="#334155" />
        <rect x="25" y="25" width="350" height="30" fill="#0f172a" />
        <text x="35" y="44" font-size="11" font-weight="bold" fill="#38bdf8">[ 무기 장비 당직근무일지 국군종합 ]</text>
        <text x="35" y="80" font-size="9" fill="#94a3b8">21:00 야간 특별 순찰 및 경계소 점검완료 / 분대장 이종혁</text>
        <text x="35" y="110" font-size="9" fill="#94a3b8">22:00 전 소초 무기함 잠금 고정 확인 / 소초원</text>
        <rect x="30" y="125" width="340" height="32" fill="#450a0a" stroke="#ef4444" stroke-width="1.2" />
        <text x="40" y="139" font-size="9" fill="#ef4444" font-weight="bold" decoration="line-through">22:15 이준철 이병 무기대 근접 발견 - 특이사항 기재 안함</text>
        <text x="40" y="151" font-size="8.5" fill="#f59e0b" font-weight="black">★ 화이트 지워진 기록 복원: 22:15 이준철 무기함 배회</text>
        <text x="35" y="190" font-size="9" fill="#94a3b8">23:00 신병 심야 취침 점검 특이사항 무 / 이종혁</text>
        <rect x="10" y="10" width="380" height="230" fill="none" stroke="#f43f5e" stroke-width="1" stroke-dasharray="8 4" opacity="0.3" />
        <text x="310" y="215" font-size="8" fill="#f43f5e" font-weight="bold" font-family="monospace">RESTORED_LOG</text>
      </svg>
    `.trim();
  }

  // 6d. Ventilation Layout Map (junc_mapDuct / "배치도")
  if (normId.includes("mapduct") || normId.includes("map_duct") || normTitle.includes("배치도") || normTitle.includes("구조 메모")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#0c0a09" />
        <rect x="15" y="15" width="370" height="220" fill="#141416" rx="6" stroke="#292524" />
        <rect x="35" y="25" width="330" height="200" fill="#ebdcb9" rx="4" stroke="#854d0e" stroke-width="1.5" opacity="0.9" />
        <path d="M 35 65 H 365 M 35 105 H 365 M 35 145 H 365 M 35 185 H 365 M 100 25 V 225 M 160 25 V 225 M 220 25 V 225 M 280 25 V 225 M 340 25 V 225" stroke="#b7b5a1" stroke-width="0.5" opacity="0.4" />
        <text x="50" y="48" font-size="11" font-weight="black" fill="#78350f" font-family="monospace">BARRACKS LAYOUT (생활관 구조도)</text>
        <rect x="60" y="65" width="280" height="130" fill="none" stroke="#451a03" stroke-width="1.8" />
        <rect x="180" y="188" width="40" height="10" fill="#ebdcb9" stroke="#451a03" stroke-width="1.8" />
        <text x="200" y="196" font-size="7" fill="#451a03" text-anchor="middle" font-weight="bold">출입구</text>
        <g stroke="#7c2d12" stroke-width="1" fill="none">
          <rect x="70" y="75" width="50" height="30" />
          <rect x="70" y="125" width="50" height="30" />
          <text x="95" y="93" font-size="8" fill="#7c2d12" text-anchor="middle" font-weight="bold">침상 (지우)</text>
          <text x="95" y="143" font-size="8" fill="#7c2d12" text-anchor="middle" font-weight="bold">침상 (종혁)</text>
        </g>
        <g stroke="#7c2d12" stroke-width="1" fill="none">
          <rect x="280" y="75" width="50" height="30" />
          <rect x="280" y="125" width="50" height="30" />
          <text x="305" y="93" font-size="8" fill="#7c2d12" text-anchor="middle" font-weight="bold">침상 (빈자리)</text>
          <text x="305" y="143" font-size="8" fill="#7c2d12" text-anchor="middle" font-weight="bold">침상 (준철)</text>
        </g>
        <path d="M 120 155 H 280 V 90 H 120 Z" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 3" fill="none" />
        <text x="200" y="165" font-size="7" fill="#0284c7" text-anchor="middle" font-family="monospace">환기 도관 라인 (VENTILATION ROUTE)</text>
        <circle cx="305" cy="110" r="16" fill="none" stroke="#ef4444" stroke-width="2.5" />
        <path d="M 289 110 H 321 M 305 94 V 126" stroke="#ef4444" stroke-width="0.8" stroke-dasharray="2 1" />
        <circle cx="305" cy="110" r="4" fill="#ef4444" />
        <path d="M 270 180 L 295 125" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="none" fill="none" />
        <rect x="110" y="95" width="130" height="35" fill="#fef08a" stroke="#ca8a04" stroke-width="1" opacity="0.95" />
        <text x="115" y="107" font-size="8" fill="#a16207" font-weight="black" font-family="monospace">CEILING VENT PRECISE SPOT</text>
        <text x="115" y="117" font-size="7.5" fill="#78350f" font-weight="bold">이준철 침상 천장 환풍기 조사 필요</text>
        <text x="115" y="126" font-size="7" fill="#a16207">공조 도관 내부 은닉 가능성 지목</text>
        <text x="45" y="215" font-size="8.5" fill="#7c2d12" font-family="monospace">junc_mapDuct / LOCATION_MAP_HINT</text>
        <rect x="290" y="4" width="70" height="15" fill="#1e3a8a" rx="2" transform="rotate(2, 290, 4)" />
        <text x="325" y="14" font-size="8" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="monospace" transform="rotate(2, 290, 4)">구조 메모</text>
      </svg>
    `.trim();
  }

  // 7. Hidden Rifle in Ventilation (Duct Ceiling)
  if (normId.includes("hidden") || normId.includes("rifle") || normTitle.includes("숨겨진") || normTitle.includes("환풍구")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#030712" />
        <rect x="15" y="15" width="370" height="220" fill="#0f111a" rx="4" stroke="#1f2937" />
        <!-- Air duct internal tunnel perspective -->
        <path d="M 50 50 L 150 100 L 250 100 L 350 50 L 350 200 L 250 150 L 150 150 L 50 200 Z" fill="#080a10" stroke="#1e293b" />
        <!-- K2 Rifle hidden inside the duct -->
        <g transform="translate(110, 85) rotate(12)">
          <rect x="0" y="15" width="160" height="15" fill="#111827" stroke="#374151" rx="2" />
          <rect x="40" y="28" width="50" height="10" fill="#1f2937" />
          <line x1="0" y1="22" x2="160" y2="22" stroke="#4b5563" stroke-width="1.5" />
          <!-- Flashlight glow on dust -->
          <circle cx="80" cy="20" r="30" fill="rgba(255, 255, 230, 0.15)" filter="blur(8px)" />
        </g>
        <text x="40" y="42" font-size="12" fill="#fff" font-weight="bold">환풍 터널 환풍구 속 K2 소총 발견</text>
        <text x="40" y="56" font-size="8" fill="#10b981" font-weight="bold" font-family="monospace">GP_CEILING_DUCT: RIFLE LOCATED</text>
        <rect x="250" y="170" width="120" height="50" fill="#0a0505" stroke="#ef4444" stroke-width="1" />
        <text x="256" y="184" font-size="8" fill="#ef4444" font-weight="black">SERIAL NO. 71025</text>
        <text x="256" y="196" font-size="7.5" fill="#a1a1aa">이준철 이병 총기와</text>
        <text x="256" y="206" font-size="7.5" fill="#a1a1aa">고유 총기번호 대조 일치</text>
      </svg>
    `.trim();
  }

  // 8. Rumpled Blanket Mattress (junc_bedConf)
  if (normId.includes("junc_bedconf") || normTitle.includes("구겨진") || normTitle.includes("침상")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#0d0d0f" />
        <rect x="15" y="15" width="370" height="220" fill="#16161a" rx="4" stroke="#27272a" />
        <!-- Rumpled bed sheets curves -->
        <path d="M 50 180 C 100 120, 150 210, 200 130 C 250 80, 280 200, 350 140" stroke="#71717a" stroke-width="2" fill="none" opacity="0.6" />
        <path d="M 60 190 C 110 130, 140 220, 190 150 C 240 100, 270 210, 340 160" stroke="#a1a1aa" stroke-width="3" fill="none" />
        <path d="M 80 140 C 120 160, 150 100, 230 180" stroke="#52525b" stroke-width="1.5" fill="none" />
        <text x="35" y="40" font-size="12" fill="#fff" font-weight="black">이준철 이병 구겨진 담요 침흔</text>
        <text x="35" y="52" font-size="8.5" fill="#71717a">야간 복무 부적응 및 초조함에 치인 수면 부전 자국</text>
        <text x="35" y="215" font-size="8" fill="#52525b" font-family="monospace">junc_bedConf / INTERNAL_FORENSICS</text>
      </svg>
    `.trim();
  }

  // Fallback for DVD Case and Receipt (sq4_dvdSecret)
  if (normId.includes("dvd") || normId.includes("receipt") || normTitle.includes("dvd") || normTitle.includes("영수증")) {
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
        <rect width="400" height="250" fill="#0c0a09" />
        <rect x="15" y="15" width="370" height="220" fill="#1c1917" rx="4" />
        <!-- DVD Cover box -->
        <rect x="40" y="45" width="110" height="150" fill="#1c1917" stroke="#dc2626" stroke-width="2" />
        <rect x="45" y="50" width="100" height="110" fill="#3f3f46" />
        <text x="95" y="105" font-size="10" fill="#fff" font-weight="black" text-anchor="middle" font-family="monospace">ACTION MOVIE</text>
        <text x="95" y="120" font-size="8" fill="#ef4444" text-anchor="middle">DVD CASE</text>
        <!-- The paper receipt -->
        <rect x="180" y="35" width="165" height="180" fill="#fafaf9" stroke="#d6d3d1" stroke-width="1.5" />
        <text x="190" y="60" font-size="10" font-weight="black" fill="#1c1917" font-family="monospace">PX 군부대매점 영수증</text>
        <text x="190" y="78" font-size="8" fill="#44403c" font-family="monospace">------------------------</text>
        <text x="190" y="93" font-size="9" fill="#1c1917" font-family="monospace">냉동 식품 및 음료수 외</text>
        <text x="190" y="110" font-size="9" fill="#1c1917" font-family="monospace">일자: 2004년 07월 21일</text>
        <text x="190" y="128" font-size="10" fill="#ef4444" font-weight="bold" font-family="monospace">승인시간: 22:05:43</text>
        <text x="190" y="145" font-size="9" font-weight="bold" fill="#1c1917" font-family="monospace">구매자: 김지우 병장</text>
        <text x="190" y="160" font-size="8" fill="#44403c" font-family="monospace">------------------------</text>
        <circle cx="310" cy="180" r="18" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="4 2" />
        <text x="310" y="183" font-size="8" fill="#22c55e" font-weight="bold" text-anchor="middle" font-family="monospace">OK</text>
        <text x="35" y="215" font-size="8" fill="#71717a">ALIBI CONFIRMED: 김지우 병장 22:05 PX 동선 확보</text>
      </svg>
    `.trim();
  }

  // Default Fallback
  return `
    <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" style="background:#09090b; width:100%; height:100%; font-family:sans-serif;">
      <rect width="400" height="250" fill="#030712" />
      <rect x="15" y="15" width="370" height="220" rx="6" fill="#0d111c" stroke="#374151" stroke-width="1.5" />
      <path d="M 30 40 L 30 30 L 40 30" stroke="#f59e0b" stroke-width="2" fill="none" />
      <path d="M 370 40 L 370 30 L 360 30" stroke="#f59e0b" stroke-width="2" fill="none" />
      <path d="M 30 210 L 30 220 L 40 220" stroke="#f59e0b" stroke-width="2" fill="none" />
      <path d="M 370 210 L 370 220 L 360 220" stroke="#f59e0b" stroke-width="2" fill="none" />
      <line x1="20" y1="125" x2="380" y2="125" stroke="#f59e0b" stroke-width="1.5" opacity="0.6" stroke-dasharray="5 5" />
      <text x="200" y="80" font-size="14" font-weight="extrabold" fill="#fbbf24" text-anchor="middle" font-family="monospace">${title}</text>
      <rect x="40" y="110" width="320" height="85" fill="#111827" rx="4" stroke="#1f2937" />
      <text x="50" y="132" font-size="10" fill="#e5e7eb" font-family="monospace">EVIDENCE_DESCRIPTION:</text>
      <text x="50" y="155" font-size="9" fill="#9ca3af" font-family="sans-serif">${details.length > 50 ? details.slice(0, 50) + "..." : details}</text>
      <text x="50" y="180" font-size="8" fill="#f59e0b" font-weight="bold" font-family="monospace">[ SECURED DATA RECONSTRUCTION ACTIVE ]</text>
    </svg>
  `.trim();
}
