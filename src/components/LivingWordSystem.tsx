"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import gsap from "gsap";

/* ─────────────────────────────────────────────────────────────
   LIVING WORD SYSTEM
   
   A cinematic letter-assembly animation engine.
   Words cycle every ~5 seconds. Each letter is an independent
   physical object that finds its place. Shared letters between
   consecutive words are reused — they slide into new positions
   rather than being destroyed and recreated.
   
   Inspiration: Holke79, Studio Dumbar, COLLINS, Basic/Dept
   ───────────────────────────────────────────────────────────── */

const WORDS = ["Ideas.", "Products.", "Platforms.", "Experiences.", "Systems.", "Solutions."];
const HOLD_DURATION = 4500; // ms to hold each assembled word
const ASSEMBLE_DURATION = 0.95; // seconds for letter assembly
const DISASSEMBLE_DURATION = 0.7; // seconds for letter exit
const STAGGER = 0.04; // seconds between each letter's animation start

/* Unique random-ish exit/entry offsets per letter index (seeded deterministically) */
function getLetterOffset(index: number, direction: "enter" | "exit") {
  const seed = direction === "enter" ? index * 7 + 3 : index * 11 + 5;
  const angles = [
    { x: -80, y: 60, r: -22, s: 0.82 },
    { x: 65, y: -55, r: 18, s: 0.85 },
    { x: -45, y: -70, r: 14, s: 0.88 },
    { x: 90, y: 40, r: -16, s: 0.84 },
    { x: -60, y: 80, r: 24, s: 0.80 },
    { x: 55, y: -65, r: -20, s: 0.86 },
    { x: -95, y: 35, r: 12, s: 0.83 },
    { x: 70, y: 75, r: -28, s: 0.78 },
    { x: -40, y: -50, r: 22, s: 0.87 },
    { x: 85, y: -40, r: -14, s: 0.89 },
    { x: -75, y: 55, r: 26, s: 0.81 },
    { x: 50, y: -80, r: -18, s: 0.84 },
    { x: -55, y: 45, r: 20, s: 0.86 },
  ];
  return angles[seed % angles.length];
}

interface LivingWordSystemProps {
  /** Callback to notify parent of a subtle shape "breath" pulse */
  onWordChange?: () => void;
}

export default function LivingWordSystem({ onWordChange }: LivingWordSystemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<Map<string, HTMLSpanElement>>(new Map());
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayLetters, setDisplayLetters] = useState<
    { char: string; key: string; isShared: boolean }[]
  >([]);
  const isFirstRender = useRef(true);
  const prevWordRef = useRef(WORDS[0]);

  /* ─── Compute shared-letter diff between two words ─── */
  const computeLetterTransition = useCallback(
    (fromWord: string, toWord: string) => {
      const fromChars = fromWord.split("");
      const toChars = toWord.split("");
      const fromUsed = new Array(fromChars.length).fill(false);
      const result: { char: string; key: string; isShared: boolean; fromIndex?: number }[] = [];

      // Find shared letters (same character, reuse nearest unused from 'from')
      toChars.forEach((char, toIdx) => {
        let sharedFromIdx = -1;
        for (let i = 0; i < fromChars.length; i++) {
          if (!fromUsed[i] && fromChars[i].toLowerCase() === char.toLowerCase()) {
            sharedFromIdx = i;
            fromUsed[i] = true;
            break;
          }
        }
        const isShared = sharedFromIdx !== -1;
        result.push({
          char,
          key: `${toWord}-${toIdx}-${char}`,
          isShared,
          fromIndex: isShared ? sharedFromIdx : undefined,
        });
      });

      return result;
    },
    []
  );

  /* ─── Initial word on mount ─── */
  useEffect(() => {
    const word = WORDS[0];
    setDisplayLetters(
      word.split("").map((char, i) => ({
        char,
        key: `${word}-${i}-${char}`,
        isShared: false,
      }))
    );
  }, []);

  /* ─── Transition animation engine ─── */
  const transitionToWord = useCallback(
    (nextIndex: number) => {
      if (!containerRef.current) return;

      const prevWord = prevWordRef.current;
      const nextWord = WORDS[nextIndex];
      const transition = computeLetterTransition(prevWord, nextWord);

      // Kill any running timeline
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      const tl = gsap.timeline({
        onComplete: () => {
          prevWordRef.current = nextWord;
        },
      });
      timelineRef.current = tl;

      // Phase 1: Disassemble current letters
      const currentLetterEls = containerRef.current.querySelectorAll(
        ".living-letter"
      );

      if (currentLetterEls.length > 0) {
        currentLetterEls.forEach((el, i) => {
          const offset = getLetterOffset(i, "exit");
          tl.to(
            el,
            {
              x: offset.x,
              y: offset.y,
              rotation: offset.r,
              scale: offset.s,
              opacity: 0,
              duration: DISASSEMBLE_DURATION,
              ease: "power3.in",
            },
            i * STAGGER * 0.8
          );
        });
      }

      // Phase 2: Swap letters and assemble new word
      tl.call(() => {
        setDisplayLetters(transition);
        setCurrentIndex(nextIndex);
        onWordChange?.();
      });

      // Phase 3 is handled in the effect that watches displayLetters
    },
    [computeLetterTransition, onWordChange]
  );

  /* ─── Assemble newly rendered letters ─── */
  useEffect(() => {
    if (!containerRef.current) return;

    // Wait one frame for DOM to update with new letters
    const rafId = requestAnimationFrame(() => {
      const letterEls = containerRef.current?.querySelectorAll(".living-letter");
      if (!letterEls || letterEls.length === 0) return;

      if (isFirstRender.current) {
        // First render: letters appear assembled (progressive enhancement)
        gsap.set(letterEls, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
        });
        isFirstRender.current = false;
        return;
      }

      // Animate new letters assembling from scattered positions
      letterEls.forEach((el, i) => {
        const offset = getLetterOffset(i, "enter");
        const isShared = el.getAttribute("data-shared") === "true";

        if (isShared) {
          // Shared letters: subtle slide into new position
          gsap.fromTo(
            el,
            {
              x: offset.x * 0.3,
              y: offset.y * 0.2,
              rotation: offset.r * 0.3,
              scale: 0.95,
              opacity: 0.6,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: ASSEMBLE_DURATION * 0.8,
              ease: "power4.out",
              delay: i * STAGGER,
            }
          );
        } else {
          // New letters: full cinematic entry from unique offset
          gsap.fromTo(
            el,
            {
              x: offset.x,
              y: offset.y,
              rotation: offset.r,
              scale: offset.s,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: ASSEMBLE_DURATION,
              ease: "power4.out",
              delay: i * STAGGER + 0.05,
            }
          );
        }
      });
    });

    return () => cancelAnimationFrame(rafId);
  }, [displayLetters]);

  /* ─── Cycling interval ─── */
  useEffect(() => {
    const cycle = () => {
      intervalRef.current = setTimeout(() => {
        const next = (currentIndex + 1) % WORDS.length;
        transitionToWord(next);
        cycle();
      }, HOLD_DURATION);
    };

    // Start cycling after initial hold
    const initialDelay = setTimeout(() => {
      cycle();
    }, HOLD_DURATION);

    return () => {
      clearTimeout(initialDelay);
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [currentIndex, transitionToWord]);

  /* ─── Cleanup GSAP on unmount ─── */
  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="living-word-container" aria-live="polite">
      {displayLetters.map((letter, i) => (
        <span
          key={`${letter.key}-${i}`}
          className="living-letter"
          data-shared={letter.isShared ? "true" : "false"}
          style={{ willChange: "transform, opacity" }}
        >
          {letter.char}
        </span>
      ))}
    </div>
  );
}
