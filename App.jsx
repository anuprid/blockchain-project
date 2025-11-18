import { useState } from "react";

const MOVES = ["Rock", "Paper", "Scissors"];

function decideWinner(p1Move, p2Move) {
  if (p1Move === null || p2Move === null) return null;
  if (p1Move === p2Move) return "draw";

  if (
    (p1Move === "Rock" && p2Move === "Scissors") ||
    (p1Move === "Scissors" && p2Move === "Paper") ||
    (p1Move === "Paper" && p2Move === "Rock")
  ) {
    return "p1";
  }
  return "p2";
}

function App() {
  const [p1Move, setP1Move] = useState(null);
  const [p2Move, setP2Move] = useState(null);
  const [p1Locked, setP1Locked] = useState(false);
  const [p2Locked, setP2Locked] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState({ p1: 0, p2: 0, draw: 0 });

  function handleSelectMove(player, move) {
    if (revealed) return; // don't allow change after reveal

    if (player === "p1" && !p1Locked) {
      setP1Move(move);
    }
    if (player === "p2" && !p2Locked) {
      setP2Move(move);
    }
  }

  function handleLock(player) {
    if (player === "p1" && p1Move) {
      setP1Locked(true);
    }
    if (player === "p2" && p2Move) {
      setP2Locked(true);
    }
  }

  function handleReveal() {
    if (!p1Locked || !p2Locked) {
      alert("Both players must lock in their move first!");
      return;
    }
    const w = decideWinner(p1Move, p2Move);
    setWinner(w);
    setRevealed(true);

    setScore((prev) => {
      if (w === "p1") return { ...prev, p1: prev.p1 + 1 };
      if (w === "p2") return { ...prev, p2: prev.p2 + 1 };
      return { ...prev, draw: prev.draw + 1 };
    });
  }

  function nextRound() {
    setP1Move(null);
    setP2Move(null);
    setP1Locked(false);
    setP2Locked(false);
    setRevealed(false);
    setWinner(null);
  }

  function resetGame() {
    nextRound();
    setScore({ p1: 0, p2: 0, draw: 0 });
  }

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        minHeight: "100vh",
        background: "#000000",
        color: "#f9fafb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "#111827",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "8px" }}>
          Rock – Paper – Scissors
        </h1>
        <p
          style={{
            textAlign: "center",
            marginBottom: "24px",
            color: "#9ca3af",
          }}
        >
          Two-player local game. Each player chooses a move, locks it, then reveal.
        </p>

        {/* Scoreboard */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            padding: "12px 0",
            marginBottom: "20px",
            borderRadius: "12px",
            background: "#020617",
            border: "1px solid #1f2937",
          }}
        >
          <div>
            <div style={{ fontSize: "14px", color: "#9ca3af" }}>Player 1</div>
            <div style={{ fontSize: "24px", fontWeight: "600" }}>
              {score.p1}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "14px", color: "#9ca3af" }}>Draws</div>
            <div style={{ fontSize: "24px", fontWeight: "600" }}>
              {score.draw}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "14px", color: "#9ca3af" }}>Player 2</div>
            <div style={{ fontSize: "24px", fontWeight: "600" }}>
              {score.p2}
            </div>
          </div>
        </div>

        {/* Players Panels */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          {/* Player 1 */}
          <div
            style={{
              borderRadius: "12px",
              padding: "16px",
              border: "1px solid #1f2937",
              background: "#020617",
            }}
          >
            <h2>Player 1</h2>
            <p style={{ fontSize: "13px", color: "#9ca3af" }}>
              Choose your move and lock it in.
            </p>
            <div style={{ display: "flex", gap: "8px", margin: "8px 0 12px" }}>
              {MOVES.map((m) => (
                <button
                  key={m}
                  onClick={() => handleSelectMove("p1", m)}
                  disabled={p1Locked || revealed}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: "999px",
                    border:
                      p1Move === m ? "2px solid #4f46e5" : "1px solid #374151",
                    background:
                      p1Move === m ? "#1d4ed8" : "rgba(15,23,42,0.9)",
                    color: "#f9fafb",
                    cursor: p1Locked || revealed ? "not-allowed" : "pointer",
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleLock("p1")}
              disabled={!p1Move || p1Locked || revealed}
              style={{
                padding: "8px 14px",
                borderRadius: "999px",
                border: "none",
                background: p1Locked ? "#16a34a" : "#4f46e5",
                color: "#fff",
                cursor:
                  !p1Move || p1Locked || revealed ? "not-allowed" : "pointer",
              }}
            >
              {p1Locked ? "Locked ✓" : "Lock Move"}
            </button>
            <p style={{ marginTop: "8px", fontSize: "13px", color: "#9ca3af" }}>
              Current selection:{" "}
              <strong>{p1Move ? p1Move : "None"}</strong>
            </p>
          </div>

          {/* Player 2 */}
          <div
            style={{
              borderRadius: "12px",
              padding: "16px",
              border: "1px solid #1f2937",
              background: "#020617",
            }}
          >
            <h2>Player 2</h2>
            <p style={{ fontSize: "13px", color: "#9ca3af" }}>
              Choose your move and lock it in.
            </p>
            <div style={{ display: "flex", gap: "8px", margin: "8px 0 12px" }}>
              {MOVES.map((m) => (
                <button
                  key={m}
                  onClick={() => handleSelectMove("p2", m)}
                  disabled={p2Locked || revealed}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: "999px",
                    border:
                      p2Move === m ? "2px solid #f97316" : "1px solid #374151",
                    background:
                      p2Move === m ? "#c2410c" : "rgba(15,23,42,0.9)",
                    color: "#f9fafb",
                    cursor: p2Locked || revealed ? "not-allowed" : "pointer",
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleLock("p2")}
              disabled={!p2Move || p2Locked || revealed}
              style={{
                padding: "8px 14px",
                borderRadius: "999px",
                border: "none",
                background: p2Locked ? "#16a34a" : "#f97316",
                color: "#fff",
                cursor:
                  !p2Move || p2Locked || revealed ? "not-allowed" : "pointer",
              }}
            >
              {p2Locked ? "Locked ✓" : "Lock Move"}
            </button>
            <p style={{ marginTop: "8px", fontSize: "13px", color: "#9ca3af" }}>
              Current selection:{" "}
              <strong>{p2Move ? p2Move : "None"}</strong>
            </p>
          </div>
        </div>

        {/* Reveal + Result */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "16px",
          }}
        >
          <button
            onClick={handleReveal}
            disabled={revealed}
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "none",
              background: "#0f766e",
              color: "#fff",
              fontSize: "15px",
              cursor: revealed ? "not-allowed" : "pointer",
            }}
          >
            Reveal Round
          </button>

          {revealed && (
            <div style={{ marginTop: "16px" }}>
              <p>
                Player 1 played: <strong>{p1Move}</strong>
              </p>
              <p>
                Player 2 played: <strong>{p2Move}</strong>
              </p>
              <h3
                style={{
                  marginTop: "8px",
                  color:
                    winner === "p1" || winner === "p2"
                      ? "limegreen"
                      : "#ef4444",
                  fontWeight: "bold",
                }}
              >
                {winner === "p1"
                  ? "Player 1 wins this round! 🥳"
                  : winner === "p2"
                  ? "Player 2 wins this round! 🥳"
                  : "It's a draw 😄"}
              </h3>
            </div>
          )}
        </div>

        {/* Controls */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          <button
            onClick={nextRound}
            style={{
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid #4b5563",
              background: "#111827",
              color: "#e5e7eb",
              cursor: "pointer",
            }}
          >
            Next Round
          </button>
          <button
            onClick={resetGame}
            style={{
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid #ef4444",
              background: "#7f1d1d",
              color: "#fee2e2",
              cursor: "pointer",
            }}
          >
            Reset Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
