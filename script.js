const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNTS = { A: 2, B: 4, C: 6, D: 8 };
const SYMBOLS_VALUES = { A: 5, B: 4, C: 3, D: 2 };

let balance = 0;

function makeDeposit() {
  const depositInput = document.getElementById("deposit").value;
  const amount = parseInt(depositInput);
  if (isNaN(amount) || amount <= 0) {
    alert("Enter a valid deposit amount!");
    return;
  }
  balance += amount;
  document.getElementById("balance").innerText = balance;
  document.getElementById("deposit").value = "";
}

function spin() {
  const symbols = [];
  for (const [symbol, count] of Object.entries(SYMBOLS_COUNTS)) {
    for (let i = 0; i < count; i++) {
      symbols.push(symbol);
    }
  }

  const reels = [];
  for (let i = 0; i < COLS; i++) {
    reels.push([]);
    const reelSymbols = [...symbols];
    for (let j = 0; j < ROWS; j++) {
      const randomIndex = Math.floor(Math.random() * reelSymbols.length);
      const selectSymbol = reelSymbols[randomIndex];
      reels[i].push(selectSymbol);
      reelSymbols.splice(randomIndex, 1);
    }
  }
  return reels;
}

function transpose(reels) {
  const rows = [];
  for (let i = 0; i < ROWS; i++) {
    rows.push([]);
    for (let j = 0; j < COLS; j++) {
      rows[i].push(reels[j][i]);
    }
  }
  return rows;
}

function getWinning(rows, bet, lines) {
  let winnings = 0;
  for (let row = 0; row < lines; row++) {
    const symbols = rows[row];
    if (symbols.every(sym => sym === symbols[0])) {
      winnings += bet * SYMBOLS_VALUES[symbols[0]];
    }
  }
  return winnings;
}

function play() {
  const lines = parseInt(document.getElementById("lines").value);
  const bet = parseInt(document.getElementById("bet").value);

  if (bet * lines > balance) {
    alert("Not enough balance!");
    return;
  }

  balance -= bet * lines;
  document.getElementById("balance").innerText = balance;

  const reelsDivs = [
    document.getElementById("r1"),
    document.getElementById("r2"),
    document.getElementById("r3")
  ];

  let spinCount = 10;
  let spinInterval = setInterval(() => {
    for (let reel of reelsDivs) {
      const randomSymbol = ["A", "B", "C", "D"][Math.floor(Math.random() * 4)];
      reel.innerText = randomSymbol;
    }
    spinCount--;
    if (spinCount <= 0) {
      clearInterval(spinInterval);

      const reels = spin();
      const rows = transpose(reels);

      document.getElementById("r1").innerText = rows[0][0];
      document.getElementById("r2").innerText = rows[0][1];
      document.getElementById("r3").innerText = rows[0][2];

      const winnings = getWinning(rows, bet, lines);
      balance += winnings;
      document.getElementById("balance").innerText = balance;

      document.getElementById("result").innerText =
        winnings > 0 ? `🎉 You won $${winnings}` : "❌ You lost, try again!";
    }
  }, 100);
}
