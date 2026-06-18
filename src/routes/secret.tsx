import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SECRET } from "../content/riddhi";
import { addMuteListener, getMuted } from "../lib/mute";

export const Route = createFileRoute("/secret")({
  component: SecretPage,
});

function SecretPage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const offMuteRef = useRef<(() => void) | null>(null);
  const [showBday, setShowBday] = useState(false);

  useEffect(() => {
    const audio = new Audio("/music/2.mp3");
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;

    (async () => {
      try {
        const muted = getMuted();
        if (!muted) audio.play().catch(() => {});

        const off = addMuteListener((m) => {
          try {
            if (m) {
              audio.pause();
              audio.volume = 0;
            } else {
              audio.volume = 0.2;
              audio.play().catch(() => {});
            }
          } catch {
            // Ignore browser autoplay and audio state races.
          }
        });
        offMuteRef.current = off;
      } catch {
        audio.play().catch(() => {});
      }
    })();

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    return () => {
      offMuteRef.current?.();
      offMuteRef.current = null;
    };
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "60px 20px 120px",
        background: "#0a0a0a",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        .cake-bounce {
          animation: bounce 0.6s ease-in-out infinite;
        }
      `}</style>
      <div style={{ maxWidth: "540px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <p
          style={{
            textAlign: "center",
            fontSize: "10px",
            textTransform: "uppercase",
            letterSpacing: "5px",
            opacity: 0.3,
          }}
        >
          classified ✦ for riddhi only
        </p>

        <div style={{ textAlign: "center", margin: "32px 0" }}>
          <div style={{ display: "inline-block", fontSize: "64px" }}>🥤</div>
        </div>

        <h1
          style={{
            textAlign: "center",
            fontSize: "clamp(36px, 7vw, 56px)",
            fontWeight: 400,
            color: "white",
          }}
        >
          off script.
        </h1>

        <div style={{ width: "60px", height: "2px", background: "#c8102e", margin: "16px auto" }} />

        <div
          style={{
            marginTop: "48px",
            background: "#111",
            border: "1px solid #444",
            borderRadius: "12px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {SECRET.body.map((line, i) => (
            <p
              key={i}
              style={{
                fontSize: "16px",
                lineHeight: 1.8,
                opacity: 0.9,
                color: i === SECRET.body.length - 1 ? "#ccc" : "white",
              }}
            >
              {line}
            </p>
          ))}
        </div>

        <div style={{ marginTop: "48px", textAlign: "right" }}>
          <p
            style={{
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontSize: "22px",
              color: "#c8102e",
            }}
          >
            — me ♡
          </p>
          <p style={{ fontSize: "11px", opacity: 0.35, marginTop: "4px" }}>
            p.s. drink water. then diet coke.
          </p>
        </div>

        {/* polaroid pics section */}
        <div style={{ marginTop: "64px" }}>
          <p
            style={{
              textAlign: "center",
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "3px",
              opacity: 0.3,
              marginBottom: "20px",
            }}
          >
            evidence 📸
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {[
              { pics: ["pic1.jpg", "pic2.jpg"], rot: "-2deg", label: "lol" },
              { pics: ["pic3.jpg", "pic4.jpg"], rot: "2deg", label: "ur face omg" },
              { pics: ["pic5.jpg", "pic6.jpg"], rot: "-1deg", label: "lawllllll" },
              { pics: ["pic7.jpg", "pic8.jpg"], rot: "1deg", label: "🥤" },
            ].map((p, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  padding: "8px 8px 28px",
                  border: "1px solid #ccc",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
                  {p.pics.map((file, j) => (
                    <img
                      key={j}
                      src={`/images/${file}`}
                      alt={file}
                      style={{
                        width: "100%",
                        aspectRatio: "1",
                        objectFit: "cover",
                        display: "block",
                        background: "#1a1a1a",
                      }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.background = "#2a2a2a";
                      }}
                    />
                  ))}
                </div>
                <p
                  style={{
                    marginTop: "6px",
                    textAlign: "center",
                    fontSize: "11px",
                    color: "#333",
                    fontFamily: "Georgia, serif",
                    fontStyle: "italic",
                  }}
                >
                  {p.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "64px", textAlign: "center" }}>
          <div
            className="cake-bounce"
            style={{
              cursor: "pointer",
              fontSize: "80px",
              marginBottom: "20px",
              transition: "transform 0.2s",
            }}
            onClick={() => setShowBday(!showBday)}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            🎂
          </div>
          {showBday && (
            <p
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "#c8102e",
                marginBottom: "20px",
                fontFamily: "Georgia, serif",
              }}
            >
              happiest 13th bday 🎉
            </p>
          )}
          <Link
            to="/"
            style={{
              display: "inline-block",
              background: "white",
              color: "#111",
              border: "1px solid #333",
              borderRadius: "8px",
              padding: "10px 20px",
              fontSize: "13px",
              textDecoration: "none",
            }}
          >
            ← go back
          </Link>
        </div>
      </div>
    </main>
  );
}
