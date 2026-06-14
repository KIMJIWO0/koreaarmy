/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PageType, Clue } from "./types";
import { getNotebookEvidenceList } from "./utils/clueMap";

// Component imports
import BackgroundEffect from "./components/BackgroundEffect";
import VhsLayer from "./components/VhsLayer";
import Hud from "./components/Hud";
import ClueToast from "./components/ClueToast";
import Notebook from "./components/Notebook";
import DialogueModal from "./components/DialogueModal";
import EvidenceModal from "./components/EvidenceModal";
import { CLUE_DATA } from "./data/gameData";

// Pages
import Home from "./components/Home";
import RoomSelect from "./components/RoomSelect";
import Barracks from "./components/location/Barracks";
import Hallway from "./components/location/Hallway";
import DutyOffice from "./components/location/DutyOffice";
import Warehouse from "./components/location/Warehouse";
import DeductionBoard from "./components/location/DeductionBoard";
import DevNote from "./components/DevNote";
import SettingsPage from "./components/SettingsPage";
import MenuOverlay from "./components/MenuOverlay";
import Ending from "./components/Ending";

// Synthesizer beep for military surveillance feedback
function playSyntheticChirp(type: "click" | "clue" | "alert") {
  if (typeof window === "undefined") return;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    if (type === "click") {
      // Subtle military keypress beep
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(900, now);
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(now + 0.08);
    } else if (type === "clue") {
      // High-frequency double chime for forensic registration
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(1200, now);
      gain1.gain.setValueAtTime(0.04, now);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(now + 0.12);

      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(1600, now);
        gain2.gain.setValueAtTime(0.04, now);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(now + 0.18);
      }, 80);
    } else if (type === "alert") {
      // Warning chime for error or warning screens
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.3);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(now + 0.3);
    }
  } catch (err) {
    console.debug("Web Audio blocked by user gesture requirements", err);
  }
}

export default function App() {
  // Navigation
  const [page, setPage] = useState<PageType>("home");
  const [previousPage, setPreviousPage] = useState<PageType>("home");
  
  // Game forensic state
  const [clues, setClues] = useState<Clue[]>([]);
  const [toast, setToast] = useState<Clue | null>(null);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [dialogueOpen, setDialogueOpen] = useState(false);
  const [dialogueNotes, setDialogueNotes] = useState<string[]>([]);
  const [initialDialogueSuspect, setInitialDialogueSuspect] = useState<string | null>(null);
  const [menuOverlayOpen, setMenuOverlayOpen] = useState(false);
  const [endingOutcome, setEndingOutcome] = useState<"correct" | "wrong">("correct");
  
  // Custom cross-location state: Storage Key acquired from DutyOffice
  const [hasStorageKey, setHasStorageKey] = useState(false);

  // Custom alert and unlock tracking
  const [customAlert, setCustomAlert] = useState<string | null>(null);
  const [hasNotifiedUnlock, setHasNotifiedUnlock] = useState(false);

  useEffect(() => {
    const notebookItems = getNotebookEvidenceList(clues);
    const totalEvidenceCollected = notebookItems.filter(item => item.collected).length;
    if (totalEvidenceCollected === 12 && !hasNotifiedUnlock) {
      setCustomAlert("모든 단서를 확보했다. 이제 인물들에게 질문할 수 있다.");
      setHasNotifiedUnlock(true);
    } else if (totalEvidenceCollected < 12) {
      setHasNotifiedUnlock(false);
    }
  }, [clues, hasNotifiedUnlock]);

  // Active Evidence Modal overlay
  const [activeEvidence, setActiveEvidence] = useState<{
    id: string;
    imageName: string;
    title: string;
    description: string;
    clue: Clue;
  } | null>(null);

  const onDiscoverClue = (clueId: string, imageName: string, title: string, description: string) => {
    const clue = CLUE_DATA[clueId];
    if (clue) {
      setActiveEvidence({
        id: clueId,
        imageName,
        title,
        description,
        clue
      });
      triggerSound("alert");
    }
  };

  // Settings configs
  const [vhsStrength, setVhsStrength] = useState<"weak" | "medium" | "strong" | "off">("strong");
  const [soundOn, setSoundOn] = useState(true);
  const [autoLog, setAutoLog] = useState(true);

  // Sound triggers
  const triggerSound = (type: "click" | "clue" | "alert") => {
    if (soundOn) {
      playSyntheticChirp(type);
    }
  };

  // Safe navigation wrapper with audio chime
  const navigate = (nextPage: PageType) => {
    triggerSound("click");
    if (nextPage === "menu") {
      setPreviousPage(page);
      setMenuOverlayOpen(true);
    } else {
      setPage(nextPage);
    }
  };

  // Save forensic discoveries
  const addClue = (clue: Clue, evidenceImage?: string, imageType?: "svg" | "png") => {
    setClues((prev) => {
      const exists = prev.some((c) => c.id === clue.id);
      if (exists) {
        triggerSound("click");
        return prev;
      }
      
      triggerSound("clue");
      const currentTime = new Date().toLocaleTimeString("ko-KR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const decoratedClue: Clue = {
        ...clue,
        evidenceImage: evidenceImage,
        imageType: imageType,
        discoveryTime: currentTime
      };
      setToast(decoratedClue);
      return [...prev, decoratedClue];
    });
  };

  const handleResetClues = () => {
    triggerSound("alert");
    setClues([]);
    setToast(null);
    setHasStorageKey(false);
    setPage("home");
  };

  const handleSelectEnding = (outcome: "correct" | "wrong") => {
    triggerSound("clue");
    setEndingOutcome(outcome);
    setPage("ending");
  };

  return (
    <div className="relative min-h-screen select-none overflow-x-hidden bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
      
      {/* 1. Universal Audio Feedback on any click */}
      <div 
        onClick={() => triggerSound("click")}
        className="contents"
      >
        {/* 2. Atmospheric Background Video & Cyber Radar sweep */}
        <BackgroundEffect isPlayingVideo={page === "home"} />

        {/* 3. Horizontal scanline CRT filters */}
        <VhsLayer vhsStrength={vhsStrength} />

        {/* 4. Persistent HUD Header */}
        {page !== "home" && page !== "menu" && page !== "ending" && (
          <Hud 
            onOpenMenu={() => navigate("menu")}
            onOpenNotebook={() => {
              triggerSound("click");
              setNotebookOpen(true);
            }}
            onOpenDialogue={() => {
              triggerSound("click");
              setDialogueOpen(true);
            }}
            cluesCount={clues.length}
            totalClues={6}
            onNavigate={navigate}
            clues={clues}
            currentPage={page}
          />
        )}

        {/* 5. Fluid View Routing via AnimatePresence */}
        <main className="relative z-10 mx-auto min-h-screen px-4 py-28 sm:px-6 md:px-8">
          <AnimatePresence mode="wait">
            {page === "home" && (
              <Home key="home" onNavigate={navigate} clues={clues} />
            )}
            {page === "roomSelect" && (
              <RoomSelect key="roomSelect" onNavigate={navigate} clues={clues} />
            )}
            {page === "barracks" && (
              <Barracks
                key="barracks"
                onNavigate={navigate}
                clues={clues}
                addClue={addClue}
                onDiscoverClue={onDiscoverClue}
                hasStorageKey={hasStorageKey}
                setHasStorageKey={setHasStorageKey}
                onOpenDialogue={(suspectId) => {
                  triggerSound("click");
                  setInitialDialogueSuspect(suspectId);
                  setDialogueOpen(true);
                }}
                onShowCustomAlert={(msg) => {
                  setCustomAlert(msg);
                  triggerSound("alert");
                }}
              />
            )}
            {page === "hallway" && (
              <Hallway key="hallway" onNavigate={navigate} clues={clues} addClue={addClue} onDiscoverClue={onDiscoverClue} />
            )}
            {page === "duty" && (
              <DutyOffice 
                key="duty" 
                onNavigate={navigate} 
                clues={clues} 
                addClue={addClue} 
                onDiscoverClue={onDiscoverClue}
                hasStorageKey={hasStorageKey}
                setHasStorageKey={setHasStorageKey}
              />
            )}
            {page === "warehouse" && (
              <Warehouse key="warehouse" onNavigate={navigate} clues={clues} addClue={addClue} onDiscoverClue={onDiscoverClue} hasStorageKey={hasStorageKey} />
            )}
            {(page === "deduction" || page === "accusation") && (
              <DeductionBoard key="deduction" onNavigate={navigate} clues={clues} onSelectEnding={handleSelectEnding} />
            )}
            {page === "devNote" && (
              <DevNote key="devNote" onBack={() => navigate("home")} />
            )}
            {page === "settings" && (
              <SettingsPage 
                key="settings" 
                onBack={() => navigate("home")}
                vhsStrength={vhsStrength}
                setVhsStrength={setVhsStrength}
                soundOn={soundOn}
                setSoundOn={setSoundOn}
                autoLog={autoLog}
                setAutoLog={setAutoLog}
                onResetClues={handleResetClues}
              />
            )}
            {page === "ending" && (
              <Ending 
                key="ending" 
                outcome={endingOutcome} 
                onReset={handleResetClues} 
              />
            )}
          </AnimatePresence>
        </main>

        {/* 6. Forensic Evidence notebook overlay */}
        <AnimatePresence>
          {notebookOpen && (
            <Notebook 
              clues={clues} 
              dialogueNotes={dialogueNotes}
              totalCluesCount={6}
              onClose={() => {
                triggerSound("click");
                setNotebookOpen(false);
              }} 
            />
          )}
        </AnimatePresence>

        {/* 7. Slideout Menu drawer overlays */}
        <AnimatePresence>
          {menuOverlayOpen && (
            <MenuOverlay 
              onNavigate={navigate} 
              onClose={() => {
                triggerSound("click");
                setMenuOverlayOpen(false);
              }} 
            />
          )}
        </AnimatePresence>

        {/* 8. Forensic Notification banner toasts */}
        <ClueToast clue={toast} onClose={() => setToast(null)} />

        {/* 9. Specialized forensic Evidence modal popup */}
        <AnimatePresence>
          {activeEvidence && (
            <EvidenceModal
              key="evidence-modal"
              id={activeEvidence.id}
              imageName={activeEvidence.imageName}
              title={activeEvidence.title}
              description={activeEvidence.description}
              onRecord={(evidenceImage, imageType) => {
                addClue(activeEvidence.clue, evidenceImage, imageType);
                setActiveEvidence(null);
                triggerSound("clue");
              }}
            />
          )}
        </AnimatePresence>

        {/* 10. Dialogue Modal */}
        <AnimatePresence>
          {dialogueOpen && (
            <DialogueModal
              initialSuspectId={initialDialogueSuspect}
              dialogueNotes={dialogueNotes}
              onAddDialogueNote={(note) => {
                if (!dialogueNotes.includes(note)) {
                  setDialogueNotes((prev) => [...prev, note]);
                }
              }}
              onClose={() => {
                triggerSound("click");
                setDialogueOpen(false);
                setInitialDialogueSuspect(null);
              }}
              triggerSound={triggerSound}
            />
          )}
        </AnimatePresence>

        {/* 11. Custom Alert Banner / Modal */}
        <AnimatePresence>
          {customAlert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-sm rounded-2xl border border-red-500/30 bg-zinc-950 p-6 text-zinc-100 shadow-2xl relative overflow-hidden"
              >
                {/* Red warning glowing accent line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 to-[#cf2727]" />
                
                <h4 className="font-mono text-xs font-bold text-red-500 tracking-widest uppercase flex items-center gap-1.5 mb-2">[ SYSTEM WARNING ]</h4>
                <p className="text-sm font-medium leading-relaxed mb-6 font-sans">
                  {customAlert}
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      triggerSound("click");
                      setCustomAlert(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-red-500 hover:text-red-400 text-xs font-bold tracking-wider uppercase transition cursor-pointer"
                  >
                    확인
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
