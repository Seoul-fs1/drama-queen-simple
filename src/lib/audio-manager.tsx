import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const TRACK_ONE_VOLUME = 0.2;
const TRACK_TWO_VOLUME = 0.2;
const AUDIO_UNLOCK_KEY = "audioUnlockedThisSession";
const FADE_MS = 1000;

type AudioMix = {
  track1: number;
  track2: number;
};

type AudioManagerContextValue = {
  unlocked: boolean;
  muted: boolean;
  hasAudioError: boolean;
  unlockAudio: () => Promise<void>;
  setMuted: (muted: boolean) => void;
  setMix: (mix: AudioMix) => void;
};

const AudioManagerContext = createContext<AudioManagerContextValue | null>(null);

function getSessionUnlocked() {
  try {
    return sessionStorage.getItem(AUDIO_UNLOCK_KEY) === "true";
  } catch {
    return false;
  }
}

function setSessionUnlocked() {
  try {
    sessionStorage.setItem(AUDIO_UNLOCK_KEY, "true");
  } catch {
    // Session storage can be unavailable in private browsing modes.
  }
}

function applyVolume(audio: HTMLAudioElement | null, volume: number) {
  if (audio) {
    audio.volume = Math.max(0, Math.min(1, volume));
  }
}

function playIfPaused(audio: HTMLAudioElement) {
  if (!audio.paused) return Promise.resolve();
  return audio.play();
}

export function AudioManagerProvider({ children }: { children: ReactNode }) {
  const track1Ref = useRef<HTMLAudioElement | null>(null);
  const track2Ref = useRef<HTMLAudioElement | null>(null);
  const desiredMixRef = useRef<AudioMix>({ track1: TRACK_ONE_VOLUME, track2: 0 });
  const fadeFrameRef = useRef<number | null>(null);
  const unlockedRef = useRef(getSessionUnlocked());
  const mutedRef = useRef(false);

  const [unlocked, setUnlocked] = useState(unlockedRef.current);
  const [muted, setMutedState] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);

  const stopFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const playDesiredTracks = useCallback(async () => {
    const track1 = track1Ref.current;
    const track2 = track2Ref.current;
    if (!track1 || !track2 || mutedRef.current) return;

    const promises: Promise<void>[] = [];
    if (desiredMixRef.current.track1 > 0) promises.push(playIfPaused(track1));
    if (desiredMixRef.current.track2 > 0) promises.push(playIfPaused(track2));

    if (promises.length === 0) return;
    await Promise.all(promises);
  }, []);

  const unlockBothTracks = useCallback(async () => {
    const track1 = track1Ref.current;
    const track2 = track2Ref.current;
    if (!track1 || !track2) return;

    applyVolume(track1, 0);
    applyVolume(track2, 0);
    await Promise.all([playIfPaused(track1), playIfPaused(track2)]);
  }, []);

  const fadeToMix = useCallback(
    (mix: AudioMix) => {
      desiredMixRef.current = mix;
      const track1 = track1Ref.current;
      const track2 = track2Ref.current;
      if (!track1 || !track2) return;

      const target1 = mutedRef.current ? 0 : mix.track1;
      const target2 = mutedRef.current ? 0 : mix.track2;
      const start1 = track1.volume;
      const start2 = track2.volume;
      const startTime = performance.now();

      stopFade();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / FADE_MS);
        applyVolume(track1, start1 + (target1 - start1) * progress);
        applyVolume(track2, start2 + (target2 - start2) * progress);

        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
          return;
        }

        fadeFrameRef.current = null;
        if (target1 === 0) track1.pause();
        if (target2 === 0) track2.pause();
      };

      fadeFrameRef.current = requestAnimationFrame(step);

      if (unlockedRef.current && !mutedRef.current) {
        void playDesiredTracks().catch(() => {
          unlockedRef.current = false;
          setUnlocked(false);
        });
      }
    },
    [playDesiredTracks, stopFade],
  );

  useEffect(() => {
    const track1 = new Audio("/music/1.mp3");
    const track2 = new Audio("/music/2.mp3");
    const markError = () => setHasAudioError(true);

    track1.loop = true;
    track2.loop = true;
    track1.preload = "auto";
    track2.preload = "auto";
    track1.volume = 0;
    track2.volume = 0;
    track1.addEventListener("error", markError);
    track2.addEventListener("error", markError);

    track1Ref.current = track1;
    track2Ref.current = track2;
    fadeToMix(desiredMixRef.current);

    return () => {
      stopFade();
      track1.pause();
      track2.pause();
      track1.removeEventListener("error", markError);
      track2.removeEventListener("error", markError);
      track1Ref.current = null;
      track2Ref.current = null;
    };
  }, [fadeToMix, stopFade]);

  const unlockAudio = useCallback(async () => {
    mutedRef.current = false;
    setMutedState(false);

    try {
      await unlockBothTracks();
      setSessionUnlocked();
      unlockedRef.current = true;
      setUnlocked(true);
      fadeToMix(desiredMixRef.current);
    } catch {
      unlockedRef.current = false;
      setUnlocked(false);
    }
  }, [fadeToMix, unlockBothTracks]);

  const setMuted = useCallback(
    (nextMuted: boolean) => {
      mutedRef.current = nextMuted;
      setMutedState(nextMuted);

      if (nextMuted) {
        stopFade();
        applyVolume(track1Ref.current, 0);
        applyVolume(track2Ref.current, 0);
        track1Ref.current?.pause();
        track2Ref.current?.pause();
        return;
      }

      fadeToMix(desiredMixRef.current);
    },
    [fadeToMix, stopFade],
  );

  const value = useMemo<AudioManagerContextValue>(
    () => ({
      unlocked,
      muted,
      hasAudioError,
      unlockAudio,
      setMuted,
      setMix: fadeToMix,
    }),
    [fadeToMix, hasAudioError, muted, setMuted, unlockAudio, unlocked],
  );

  return (
    <AudioManagerContext.Provider value={value}>
      {children}
      {!unlocked && !muted && (
        <button
          type="button"
          onPointerDown={() => void unlockAudio()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              void unlockAudio();
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: 0,
            background: "rgba(0, 0, 0, 0.68)",
            color: "white",
            fontSize: "clamp(24px, 6vw, 46px)",
            fontWeight: "bold",
            letterSpacing: "0.5px",
            textAlign: "center",
            padding: "24px",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
          aria-label="Tap anywhere to begin"
        >
          🩷 Tap anywhere to begin 🩷
        </button>
      )}
    </AudioManagerContext.Provider>
  );
}

export function useAudioManager() {
  const context = useContext(AudioManagerContext);
  if (!context) {
    throw new Error("useAudioManager must be used inside AudioManagerProvider.");
  }
  return context;
}

export const HOME_TRACK_MIX: AudioMix = { track1: TRACK_ONE_VOLUME, track2: 0 };
export const FUN_TRACK_MIX: AudioMix = { track1: 0, track2: TRACK_TWO_VOLUME };
