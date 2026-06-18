import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  LOADING_LINES,
  INTRO,
  STATS,
  REAL_PHRASES,
  MOODS,
  FINALE,
  UNDER_50_LEVELS,
  LEVEL_ELEVEN,
} from "../content/riddhi";
import { FUN_TRACK_MIX, HOME_TRACK_MIX, useAudioManager } from "../lib/audio-manager";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [drama, setDrama] = useState(50);
  const [dramaResult, setDramaResult] = useState("");
  const [phrase, setPhrase] = useState("");
  const [mood, setMood] = useState("");
  const { setMix } = useAudioManager();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const buttonsObserverRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) return;

    setMix(HOME_TRACK_MIX);
    const statsElement = document.getElementById("stats");
    const buttonsElement = document.getElementById("buttons");

    if (statsElement) {
      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          setMix(entry.isIntersecting ? HOME_TRACK_MIX : FUN_TRACK_MIX);
        },
        { threshold: 0 },
      );
      observerRef.current.observe(statsElement);
    }

    // When the interactive "buttons" section enters the viewport, immediately
    // stop the first track and play the second (tere liye). When leaving,
    // restore the previous behavior.
    if (buttonsElement) {
      buttonsObserverRef.current = new IntersectionObserver(
        ([entry]) => {
          setMix(entry.isIntersecting ? FUN_TRACK_MIX : HOME_TRACK_MIX);
        },
        { threshold: 0 },
      );
      buttonsObserverRef.current.observe(buttonsElement);
    }

    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      buttonsObserverRef.current?.disconnect();
      buttonsObserverRef.current = null;
    };
  }, [loading, setMix]);

  function getDramaRoast(n: number) {
    if (n === 11) return LEVEL_ELEVEN;
    if (n < 50) return UNDER_50_LEVELS[Math.floor(Math.random() * UNDER_50_LEVELS.length)];
    if (n <= 10) return "ur calm?? hain?? sick??";
    if (n <= 30) return "suspicious. what r u hiding";
    if (n <= 50) return "baseline riddhi. fine.";
    if (n <= 70) return "yayayayay we cooking";
    if (n <= 90) return "aree 🥀 breathe (u won't)";
    if (n <= 95) return "bruhh srsly wut 😭";
    return "holyy model gurl of our class!!";
  }

  function pickRandom(arr: string[], notThis: string) {
    let pick = arr[Math.floor(Math.random() * arr.length)];
    while (arr.length > 1 && pick === notThis) {
      pick = arr[Math.floor(Math.random() * arr.length)];
    }
    return pick;
  }

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c8102e",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "72px", marginBottom: "20px" }}>🥤</div>
          <p style={{ fontSize: "16px", letterSpacing: "3px", textTransform: "uppercase" }}>
            {LOADING_LINES[0]}
          </p>
          <p style={{ marginTop: "8px", fontSize: "13px", opacity: 0.6 }}>{LOADING_LINES[1]}</p>
        </div>
      </div>
    );
  }

  return (
    <main style={{ position: "relative", paddingBottom: "80px" }}>
      {/* nav bar at top */}
      <nav
        style={{
          background: "#900",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="diet-coke-logo">diet coke ™</span>
        <span style={{ fontSize: "12px", opacity: 0.6, letterSpacing: "2px" }}>RIDDHI EDITION</span>
      </nav>

      <div className="marquee-container" aria-hidden="true">
        <p className="marquee-text">
          happy birthday riddhi • drama queen vibes • diet coke edition • bruhhh • happy birthday
          riddhi • drama queen vibes • diet coke edition •
        </p>
      </div>

      {/* hero */}
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 20px",
          position: "relative",
          zIndex: 1,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "90px", marginBottom: "32px" }}>🥤</div>

        <h1
          style={{
            fontSize: "clamp(42px, 9vw, 80px)",
            fontWeight: "bold",
            lineHeight: 1.1,
            color: "white",
          }}
        >
          happy birthday
          <br />
          riddhi
        </h1>

        <p style={{ marginTop: "16px", fontSize: "16px", opacity: 0.75 }}>{INTRO.sub}</p>

        <div
          style={{
            marginTop: "32px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            className="btn"
            onClick={() => document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" })}
          >
            scroll down ↓
          </button>
          <button
            className="btn btn-red"
            onClick={() =>
              document.getElementById("buttons")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            skip to the fun part
          </button>
        </div>

        <p
          style={{
            marginTop: "48px",
            fontSize: "13px",
            letterSpacing: "3px",
            opacity: 0.5,
            width: "100%",
            textAlign: "center",
          }}
        >
          ✦ happy birthday ✦ drama queen ✦ diet coke ✦ aree 🥀 ✦ bruhhh ✦ Maannn 😏 ✦ yayayayay ✦
        </p>
      </section>

      <div className="divider" />

      {/* stats */}
      <section id="stats" style={{ padding: "64px 20px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(28px, 5vw, 42px)",
              textAlign: "center",
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              marginBottom: "8px",
            }}
          >
            the riddhi stats
          </h2>
          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              opacity: 0.5,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            based on real events
          </p>

          <div
            style={{
              marginTop: "36px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
              gap: "16px",
            }}
          >
            {STATS.map((s, i) => (
              <div key={i} className="silver-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "30px", fontWeight: "900", color: "#c8102e" }}>
                  {s.value}
                </div>
                <div className="divider" />
                <div
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginTop: "4px",
                    opacity: 0.7,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* buttons section */}
      <section id="buttons" style={{ padding: "64px 20px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "580px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              textAlign: "center",
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              marginBottom: "32px",
            }}
          >
            interactive stuff 🥤
          </h2>

          {/* drama slider */}
          <div className="silver-card" style={{ marginBottom: "20px" }}>
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}
            >
              <h3 style={{ fontSize: "20px", fontFamily: "Georgia, serif" }}>tuff level rn</h3>
              <span
                style={{
                  fontSize: "38px",
                  fontWeight: "900",
                  color: "#c8102e",
                  fontFamily: "Georgia, serif",
                }}
              >
                {drama}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={drama}
              onChange={(e) => {
                setDrama(Number(e.target.value));
                setDramaResult("");
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "10px",
                opacity: 0.5,
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              <span>calm (sus)</span>
              <span>full tuffness</span>
            </div>
            <button
              className="btn btn-red"
              style={{ marginTop: "14px" }}
              onClick={() => setDramaResult(getDramaRoast(drama))}
            >
              diagnose
            </button>
            {dramaResult && <p className="result-text">→ {dramaResult}</p>}
          </div>

          {/* phrase picker */}
          <div
            className="red-card"
            style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "16px" }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: "20px", fontFamily: "Georgia, serif" }}>random thing u say</h3>
              {phrase && <p className="result-text-white">→ {phrase}</p>}
            </div>
            <button className="btn" onClick={() => setPhrase(pickRandom(REAL_PHRASES, phrase))}>
              spin
            </button>
          </div>

          {/* mood */}
          <div
            className="silver-card"
            style={{ display: "flex", alignItems: "center", gap: "16px" }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: "20px", fontFamily: "Georgia, serif" }}>ur mood rn</h3>
              {mood && (
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: "bold",
                    marginTop: "8px",
                    color: mood.includes("stranger things") ? "#00d9ff" : "#c8102e",
                    backgroundColor: mood.includes("stranger things")
                      ? "rgba(0, 217, 255, 0.2)"
                      : "transparent",
                    padding: mood.includes("stranger things") ? "12px 16px" : "0",
                    borderRadius: mood.includes("stranger things") ? "8px" : "0",
                    textShadow: mood.includes("stranger things")
                      ? "0 0 10px rgba(0, 217, 255, 0.6)"
                      : "none",
                  }}
                >
                  → {mood}
                </p>
              )}
            </div>
            <button className="btn btn-red" onClick={() => setMood(pickRandom(MOODS, mood))}>
              check
            </button>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* finale */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <div style={{ maxWidth: "460px", margin: "0 auto" }}>
          <div style={{ fontSize: "52px", marginBottom: "16px" }}>🥤</div>
          <h2
            style={{
              marginTop: "20px",
              fontSize: "clamp(28px, 5vw, 42px)",
              fontWeight: "bold",
            }}
          >
            {FINALE.line1}
          </h2>
          <p style={{ marginTop: "16px", fontSize: "24px" }}>{FINALE.line2}</p>
          <p style={{ marginTop: "8px", fontSize: "13px", opacity: 0.55 }}>{FINALE.line3}</p>

          <button
            onClick={() => (window.location.href = "/secret")}
            className="btn btn-red"
            style={{ marginTop: "40px" }}
          >
            psst... tap the can 🥤
          </button>
        </div>
      </section>

      {/* footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.15)",
          padding: "20px",
          textAlign: "center",
          fontSize: "11px",
          opacity: 0.4,
          letterSpacing: "2px",
          textTransform: "uppercase",
        }}
      >
        made with ♡ and diet coke
      </footer>
    </main>
  );
}
