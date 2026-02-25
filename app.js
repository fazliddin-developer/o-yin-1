let currentUser = null;

function register() {
  const username = document.getElementById("username").value;
  if (!username) return alert("Enter username");

  const savedData = localStorage.getItem(username);

  if (savedData) {
    currentUser = JSON.parse(savedData);
  } else {
    currentUser = {
      name: username,
      balance: 1000
    };
    saveUser();
  }

  document.getElementById("auth").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  document.getElementById("userDisplay").textContent = username;

  updateBalance();
}

function saveUser() {
  localStorage.setItem(currentUser.name, JSON.stringify(currentUser));
}

function updateBalance() {
  document.getElementById("balance").textContent = currentUser.balance;
  saveUser();
}

function bet(team) {
  const betAmount = parseInt(document.getElementById("betAmount").value);

  if (!betAmount || betAmount <= 0)
    return alert("Enter valid bet");

  if (betAmount > currentUser.balance)
    return alert("Not enough coins");

  const winner = Math.random() < 0.5 ? "A" : "B";

  if (team === winner) {
    currentUser.balance += betAmount;
    document.getElementById("result").textContent =
      "🎉 You won! Winner: Team " + winner;
  } else {
    currentUser.balance -= betAmount;
    document.getElementById("result").textContent =
      "❌ You lost! Winner: Team " + winner;
  }

  updateBalance();
}

function resetGame() {
  if (!confirm("Reset balance to 1000 coins?")) return;
  currentUser.balance = 1000;
  updateBalance();
}