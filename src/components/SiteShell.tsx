import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { addMuteListener, getMuted } from "../lib/mute";

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [hasTrack, setHasTrack] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMutedState] = useState<boolean>(getMuted());

  useEffect(() => {
    const a = new Audio("/music/2.mp3");
    a.loop = true;
    a.volume = getMuted() ? 0 : 0.2;
    a.addEventListener("error", () => setHasTrack(false));
    audioRef.current = a;
    const off = addMuteListener((m) => {
      setMutedState(m);
      try {
        if (a) {
          if (m) {
            a.pause();
            a.volume = 0;
          } else {
            a.volume = 0.2;
            a.play().catch(() => {});
          }
        }
      } catch {
        setHasTrack(false);
      }
    });
    return () => {
      off();
      a.pause();
    };
  }, []);

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setHasTrack(false));
    }
  }

  return (
    <>
      <button
        onClick={toggle}
        style={{
          position: "fixed",
          bottom: "16px",
          left: "16px",
          zIndex: 40,
          background: "white",
          border: "1px solid #333",
          borderRadius: "8px",
          padding: "8px 12px",
          fontSize: "12px",
          fontWeight: "bold",
          textTransform: "uppercase",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span style={{ fontSize: "16px" }}>{muted ? "🔇" : playing ? "🔊" : "🎵"}</span>
        <span>{hasTrack ? "Music Track" : "Track Missing"}</span>
      </button>
    </>
  );
}

export function SecretCan() {
  return (
    <Link
      to="/secret"
      style={{
        position: "fixed",
        bottom: "16px",
        right: "16px",
        zIndex: 40,
        opacity: 0.7,
        textDecoration: "none",
        background: "white",
        border: "1px solid #333",
        borderRadius: "8px",
        padding: "6px 10px",
        color: "#111",
      }}
    >
      <span style={{ fontSize: "32px" }}>🥤</span>
    </Link>
  );
}
