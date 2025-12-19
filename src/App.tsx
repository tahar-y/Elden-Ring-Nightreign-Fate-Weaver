import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import confetti from 'canvas-confetti';
import React, { useState } from 'react';
import {
  Coins,
  HelpCircle,
  Repeat,
  Settings,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';

import { DonationModal } from './components/DonationModal';
import { HeroCard } from './components/HeroCard';
import { PlayerInput } from './components/PlayerInput';
import { TutorialModal } from './components/TutorialModal';
import { NIGHTFARER_HEROES } from './data/heroes';
import type { Hero, Player } from './types';

function App() {
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: '', assignedHero: null },
    { id: 2, name: '', assignedHero: null },
    { id: 3, name: '', assignedHero: null },
  ]);

  const [isRevealing, setIsRevealing] = useState(false);
  const [allowDuplicates, setAllowDuplicates] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showDonation, setShowDonation] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [fateState, setFateState] = useState<'waiting' | 'weaving' | 'chosen'>('waiting');

  const ambientAudioRef = useState(() => {
    const audio = new Audio('/sounds/ambient_loop_night.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    return audio;
  })[0];

  const playButtonSound = () => {
    if (!isSoundOn) return;
    const audio = new Audio('/sounds/button_sound.mp3');
    audio.volume = 0.6;
    audio.play().catch(e => console.warn("Button sound failed:", e));
  };

  const playHeroSound = (hero: Hero) => {
    if (!isSoundOn) return;

    if (ambientAudioRef) {
      const fadeOut = setInterval(() => {
        if (ambientAudioRef.volume > 0.05) {
          ambientAudioRef.volume = Math.max(0, ambientAudioRef.volume - 0.05);
        } else {
          ambientAudioRef.volume = 0;
          clearInterval(fadeOut);
        }
      }, 100);
    }

    const audio = new Audio(hero.voiceSrc);
    audio.volume = 0.8;
    audio.play().catch(e => console.warn("Hero sound failed:", e));

    audio.onended = () => {
      if (ambientAudioRef) ambientAudioRef.volume = 0.3;
    };
  };

  React.useEffect(() => {
    const hasSeen = localStorage.getItem('nightreign_tutorial_seen');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setShowTutorial(true);
        localStorage.setItem('nightreign_tutorial_seen', 'true');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  React.useEffect(() => {
    if (isSoundOn) {
      ambientAudioRef.play().catch(() => { });
    } else {
      ambientAudioRef.pause();
    }
  }, [isSoundOn]);

  React.useEffect(() => {
    return () => {
      ambientAudioRef.pause();
      ambientAudioRef.src = '';
    }
  }, []);

  const updatePlayerName = (id: number, name: string) => {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, name } : p));
  };

  const handleReveal = async () => {
    const activePlayerIds = players.filter(p => p.name.trim().length > 0).map(p => p.id);
    if (activePlayerIds.length === 0 || isRevealing) return;

    playButtonSound();
    setIsRevealing(true);
    setFateState('weaving');

    if (fateState === 'chosen') {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 400);
    }

    setRevealedCount(0);
    setPlayers(prev => prev.map(p => ({ ...p, assignedHero: null })));

    await new Promise(r => setTimeout(r, 1000));

    const availableHeroes = [...NIGHTFARER_HEROES];
    const assignments: Hero[] = [];
    const neededCount = activePlayerIds.length;

    if (allowDuplicates) {
      for (let i = 0; i < neededCount; i++) {
        const randomHero = availableHeroes[Math.floor(Math.random() * availableHeroes.length)];
        assignments.push(randomHero);
      }
    } else {
      for (let i = availableHeroes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableHeroes[i], availableHeroes[j]] = [availableHeroes[j], availableHeroes[i]];
      }
      assignments.push(...availableHeroes.slice(0, neededCount));
    }

    setPlayers(prev => prev.map((p) => {
      if (!activePlayerIds.includes(p.id)) return p;
      const activeIdx = activePlayerIds.indexOf(p.id);
      return { ...p, assignedHero: assignments[activeIdx] };
    }));

    for (let i = 0; i < assignments.length; i++) {
      setRevealedCount(i + 1);
      playHeroSound(assignments[i]);
      if (i < assignments.length - 1) {
        await new Promise(r => setTimeout(r, 2000));
      }
    }

    setTimeout(() => {
      setIsRevealing(false);
      setFateState('chosen');

      const lastHero = assignments[assignments.length - 1];

      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: [lastHero.color, '#5a93c7', '#C0C0C0'],
        zIndex: 50,
        gravity: 0.8,
        scalar: 1.2,
        disableForReducedMotion: true
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-charcoal-800 to-[#0d1117] text-silver-300 overflow-x-hidden selection:bg-spectral-500/30 flex flex-col font-sans pb-[120px] cursor-default">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08]"></div>
        <div
          className={clsx(
            "absolute inset-0 bg-black transition-opacity duration-[2500ms]",
            isRevealing ? "opacity-80" : "opacity-0"
          )}
        />
      </div>

      <div className="vignette-overlay" />

      <div className="particles-container">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className={clsx("max-w-7xl w-full mx-auto px-4 py-8 relative z-10 flex-1 flex flex-col", isShaking && "animate-shake")}>
        <header className="flex justify-between items-start mb-8 transition-opacity duration-1000" style={{ opacity: isRevealing ? 0.2 : 1 }}>
          <div className="w-12 relative">
            <button
              onClick={() => { playButtonSound(); setShowTutorial(true); }}
              className="p-2 text-spectral-400 hover:text-spectral-300 transition-colors opacity-60 hover:opacity-100"
              title="View Tutorial"
              disabled={isRevealing}
              aria-label="View Tutorial"
            >
              <HelpCircle className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-fantasy text-silver-500 mb-2 glow-text tracking-wider">
              Nightreign
            </h1>
            <p className="text-silver-400 tracking-[0.2em] uppercase text-sm md:text-base border-t border-b border-spectral-400/30 inline-block py-2 px-6 min-h-[3rem] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={fateState}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.5 }}
                >
                  {fateState === 'waiting' && "The night awaits its chosen…"}
                  {fateState === 'weaving' && "Fate is being woven…"}
                  {fateState === 'chosen' && "The Nightfarers have been chosen."}
                </motion.span>
              </AnimatePresence>
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => { playButtonSound(); setShowSettings(!showSettings); }}
              className="p-2 text-spectral-400 hover:text-spectral-300 transition-colors"
              disabled={isRevealing}
              aria-label="Settings"
            >
              <Settings className="w-6 h-6 animate-[spin_10s_linear_infinite]" />
            </button>

            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-10 w-64 bg-charcoal-800 border-2 border-spectral-400/50 rounded-xl p-4 shadow-2xl z-50"
                >
                  <h3 className="font-fantasy text-spectral-400 mb-4 border-b border-spectral-400/30 pb-2">Fate Settings</h3>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {isSoundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                      <span className="text-sm">Sound Effects</span>
                    </div>
                    <button
                      onClick={() => { playButtonSound(); setIsSoundOn(!isSoundOn); }}
                      className={clsx(
                        "w-10 h-5 rounded-full relative transition-colors",
                        isSoundOn ? "bg-spectral-500" : "bg-charcoal-600"
                      )}
                    >
                      <div className={clsx(
                        "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                        isSoundOn ? "left-6" : "left-1"
                      )} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {allowDuplicates ? <Repeat size={16} /> : <Shuffle size={16} />}
                      <span className="text-sm">Allow Duplicates</span>
                    </div>
                    <button
                      onClick={() => { playButtonSound(); setAllowDuplicates(!allowDuplicates); }}
                      className={clsx(
                        "w-10 h-5 rounded-full relative transition-colors",
                        allowDuplicates ? "bg-spectral-500" : "bg-charcoal-600"
                      )}
                    >
                      <div className={clsx(
                        "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                        allowDuplicates ? "left-6" : "left-1"
                      )} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <section className="flex flex-col md:flex-row justify-center gap-6 mb-12 items-center transition-opacity duration-1000" style={{ opacity: isRevealing ? 0.2 : 1 }}>
          {players.map((p) => (
            <PlayerInput
              key={p.id}
              playerNumber={p.id}
              value={p.name}
              onChange={(val) => updatePlayerName(p.id, val)}
              disabled={isRevealing}
            />
          ))}
        </section>

        <section className="flex flex-wrap justify-center gap-8 md:gap-4 mb-20 px-4 min-h-[460px]">
          {players.filter(p => !isRevealing ? true : p.name.trim().length > 0).map((p) => {
            const hasName = p.name.trim().length > 0;
            if (!hasName) return null;

            const activePlayers = players.filter(pl => pl.name.trim().length > 0);
            const activeIndex = activePlayers.findIndex(pl => pl.id === p.id);

            return (
              <HeroCard
                key={p.id}
                hero={p.assignedHero}
                playerName={p.name}
                isRevealed={revealedCount > activeIndex && !!p.assignedHero}
              />
            );
          })}
        </section>

        <div className="flex justify-center mb-16 mt-auto">
          <AnimatePresence>
            <motion.button
              initial={{ opacity: 1 }}
              animate={{ opacity: isRevealing ? 0.5 : 1 }}
              disabled={isRevealing || players.filter(p => p.name.trim().length > 0).length === 0}
              onClick={handleReveal}
              className={`
                group relative px-16 py-5 bg-charcoal-900 border-2 border-spectral-400 text-spectral-400 font-fantasy text-2xl uppercase tracking-[0.2em]
                hover:bg-spectral-400 hover:text-charcoal-900 transition-all duration-300
                disabled:opacity-20 disabled:cursor-not-allowed disabled:border-charcoal-600 disabled:text-charcoal-600
                shadow-[0_0_30px_rgba(90,147,199,0.2)] hover:shadow-[0_0_60px_rgba(90,147,199,0.5)]
                `}
            >
              <span className="relative z-10 flex items-center gap-3">
                {isRevealing ? '...' : (
                  <>
                    {fateState === 'chosen' ? 'Reforge Fate' : 'Reveal Fate'} <Sparkles className="w-6 h-6" />
                  </>
                )}
              </span>
              {!isRevealing && <div className="absolute inset-0 bg-spectral-400/0 group-hover:bg-spectral-400/10 transition-all duration-300" />}
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      <footer className="w-full py-4 text-center z-10 mt-auto">
        <p className="font-serif text-[10px] uppercase tracking-widest text-[#afcce1]/40" style={{ fontVariant: 'small-caps' }}>
          Woven by Taher • Nightreign Fate Weaver v1.1
        </p>
      </footer>

      <button
        onClick={() => { playButtonSound(); setShowDonation(true); }}
        className="fixed bottom-4 right-4 z-40 px-4 py-2 bg-transparent border border-[#afcce1]/40 text-spectral-300 font-fantasy text-xs uppercase tracking-widest hover:bg-[#0d1117]/80 hover:border-spectral-400 hover:shadow-[0_0_20px_rgba(90,147,199,0.2)] transition-all duration-300 flex items-center gap-2"
        aria-label="Offer a Rune"
      >
        <Coins className="w-4 h-4" />
        Offer a Rune
      </button>

      <TutorialModal isOpen={showTutorial} onClose={() => { playButtonSound(); setShowTutorial(false); }} />
      <DonationModal isOpen={showDonation} onClose={() => { playButtonSound(); setShowDonation(false); }} playButtonSound={playButtonSound} />
    </div>
  );
}

export default App;
