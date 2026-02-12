import React, { useState } from "react";
import "./App.css";

const colors = ["red", "blue", "green", "orange", "purple", "black"];

// ✅ BORDER MOVEMENT PATH (clockwise)
const movementPath = [
  0, 1, 2, 3, 4, 5,
  11, 17, 23, 29,
  35, 34, 33, 32, 31, 30,
  24, 18, 12, 6
];

function App() {

  const [players, setPlayers] = useState([
    { name: "", color: "", money: 10000, position: -1 }
  ]);

  const [bankMoney, setBankMoney] = useState(20000);
  const [gameStarted, setGameStarted] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

  // ================= BOARD CELLS =================

  const boardCells = [
    "Start",
    "Insurance Purchase",
    "Franchise Income",
    "Profit After Gain",
    "Sale of Fixed Asset",
    "Risk",
    "Dividend Received", "", "", "", "", "Claim Settlement",
    "Fixed Asset Purchase", "", "", "", "", "Advertisement Expenses",
    "Rental Income", "", "", "", "", "Mutual Fund Purchase",
    "Donation Expense", "", "", "", "", "Loss by Fire",
    "FD Maturity",
    "GST",
    "Mutual Fund Maturity",
    "Sponsor Income",
    "Sales",
    "Audit Expense",
  ];

  // ================= RULES =================

  const rules = {
    "Insurance Purchase": -1000,
    "Franchise Income": 2500,
    "Profit After Gain": 3000,
    "Sale of Fixed Asset": 3000,
    "Risk": -4000,
    "Dividend Received": 3000,
    "Claim Settlement": 2000,
    "Fixed Asset Purchase": -8000,
    "Advertisement Expenses": -1500,
    "Rental Income": 1500,
    "Mutual Fund Purchase": -3000,
    "Donation Expense": -2500,
    "Loss by Fire": -2500,
    "FD Maturity": 5000,
    "GST": -3000,
    "Mutual Fund Maturity": 6000,
    "Sponsor Income": -2500,
    "Sales": 4000,
    "Audit Expense": -2000,
  };

  // ================= PLAYER SETUP =================

  const addPlayer = () => {
    if (players.length < 6) {
      setPlayers([
        ...players,
        { name: "", color: "", money: 10000, position: -1 }
      ]);
    }
  };

  const removePlayer = (index) => {
    if (players.length > 1) {
      setPlayers(players.filter((_, i) => i !== index));
    }
  };

  const handleNameChange = (index, value) => {
    const updated = [...players];
    updated[index].name = value;
    setPlayers(updated);
  };

  const selectColor = (playerIndex, color) => {
    const taken = players.some(
      (p, i) => p.color === color && i !== playerIndex
    );

    if (!taken) {
      const updated = [...players];
      updated[playerIndex].color = color;
      setPlayers(updated);
    } else {
      alert("Color already selected!");
    }
  };

  const startGame = () => {
    if (players.length >= 4 && players.every(p => p.name && p.color)) {
      setGameStarted(true);
    } else {
      alert("Minimum 4 players & each must select a color!");
    }
  };

  const changeTurn = () => {
    setCurrentPlayerIndex(prev =>
      prev === players.length - 1 ? 0 : prev + 1
    );
  };

  // ================= TURN SYSTEM =================

  const handleTurn = (diceValue) => {

    const updatedPlayers = [...players];
    let updatedBank = bankMoney;
    const currentPlayer = updatedPlayers[currentPlayerIndex];

    // ENTER BOARD ONLY ON 6
    if (currentPlayer.position === -1) {
      if (diceValue === 6) {
        currentPlayer.position = 0;
      } else {
        changeTurn();
        return;
      }
    } else {
      currentPlayer.position =
        (currentPlayer.position + diceValue) % movementPath.length;
    }

    // 🔥 FIND ACTUAL BOARD INDEX
    const actualIndex = movementPath[currentPlayer.position];
    const landedCell = boardCells[actualIndex];

    // 🔥 APPLY RULE IF EXISTS
    if (rules.hasOwnProperty(landedCell)) {
      const amount = rules[landedCell];

      currentPlayer.money += amount;
      updatedBank -= amount; // subtracting negative adds to bank
    }

    setPlayers(updatedPlayers);
    setBankMoney(updatedBank);

    if (diceValue !== 6) {
      changeTurn();
    }
  };

  // ================= PLAYER SETUP SCREEN =================

  if (!gameStarted) {
    return (
      <div className="main-container">
        <div className="game-box">
          <h1>MONOPOLY GAME</h1>

          <div className="players-grid">
            {players.map((player, index) => (
              <div key={index} className="player-row">
                <span
                  className="delete-btn"
                  onClick={() => removePlayer(index)}
                >
                  ✖
                </span>

                <h4>Player {index + 1}</h4>

                <input
                  type="text"
                  placeholder="Enter Name"
                  value={player.name}
                  onChange={(e) =>
                    handleNameChange(index, e.target.value)
                  }
                />

                <div className="color-options">
                  {colors.map((color, i) => (
                    <span
                      key={i}
                      className={`piece ${
                        player.color === color ? "selected" : ""
                      }`}
                      style={{ color }}
                      onClick={() => selectColor(index, color)}
                    >
                      ♟
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="buttons">
            {players.length < 6 && (
              <button onClick={addPlayer}>Add Player</button>
            )}
            <button onClick={startGame}>Start Game</button>
          </div>
        </div>
      </div>
    );
  }

  // ================= MAIN GAME SCREEN =================

  return (
    <div className="main-container">

      <div className="game-box">
        <p style={{ marginBottom: "20px" }}>
          <strong>Bank Money:</strong> ₹{bankMoney}
        </p>

        {players.map((player, index) => (
          <div key={index}>
            <span style={{ color: player.color, fontSize: "22px" }}>
              ♟
            </span>{" "}
            {player.name} - ₹{player.money}
          </div>
        ))}

        <div className="turn-section">

          <div className="soldiers-row">
            {players.map((player, index) => (
              <span
                key={index}
                style={{
                  color: player.color,
                  fontSize: "30px",
                  border:
                    index === currentPlayerIndex
                      ? "2px solid gold"
                      : "none",
                  borderRadius: "50%",
                  padding: "5px"
                }}
              >
                ♟
              </span>
            ))}
          </div>

          <div className="dice-buttons">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button key={num} onClick={() => handleTurn(num)}>
                {num}
              </button>
            ))}
          </div>

          <div className="current-player-display">
            Current Player:
            <span style={{ color: players[currentPlayerIndex]?.color }}>
              {" "}
              {players[currentPlayerIndex]?.name}
            </span>
          </div>

        </div>
      </div>

      {/* ================= BOARD ================= */}

      <div className="board-wrapper">
        <div className="board">
          {boardCells.map((text, index) => (
            <div key={index} className={`cell ${text === "" ? "empty" : ""}`}>
              {text}

              <div className="cell-soldiers">
                {players.map((player, pIndex) =>
                  movementPath[player.position] === index ? (
                    <span
                      key={pIndex}
                      style={{ color: player.color, fontSize: "22px" }}
                    >
                      ♟
                    </span>
                  ) : null
                )}
              </div>
            </div>
          ))}

          <div className="center-rules">
            <h3>GAME RULES</h3>

            <div className="rules-list">
              {[
                ["Insurance Purchase", -1000],
                ["Franchise Income", 2500],
                ["Profit After Gain", 3000],
                ["Sale of Fixed Asset", 3000],
                ["Risk", -4000],
                ["Dividend Received", 3000],
                ["Claim Settlement", 2000],
                ["Fixed Asset Purchase", -8000],
                ["Advertisement Expenses", -1500],
                ["Rental Income", 1500],
                ["Mutual Fund Purchase", -3000],
                ["Donation Expense", -2500],
                ["Loss by Fire", -2500],
                ["FD Maturity", 5000],
                ["GST", -3000],
                ["Mutual Fund Maturity", 6000],
                ["Sponsor Income", -2500],
                ["Sales", 4000],
                ["Audit Expense", -2000],
              ].map(([name, amount], index) => (
                <div key={index} className="rule-row">
                  <span>{name}</span>
                  <span className={amount > 0 ? "positive" : "negative"}>
                    {amount > 0 ? `+₹${amount}` : `-₹${Math.abs(amount)}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;
