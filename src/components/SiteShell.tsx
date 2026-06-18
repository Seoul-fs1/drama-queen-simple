import { Link } from "@tanstack/react-router";
import { useAudioManager } from "../lib/audio-manager";

export function MusicToggle() {
  const { muted, hasAudioError, setMuted, unlockAudio } = useAudioManager();

  function toggle() {
    if (muted) {
      void unlockAudio();
      setMuted(false);
      return;
    }

    setMuted(true);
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
        <span style={{ fontSize: "16px" }}>{muted ? "🔇" : "🔊"}</span>
        <span>{hasAudioError ? "Track Missing" : "Music Track"}</span>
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
