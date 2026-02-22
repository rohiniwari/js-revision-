function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;
  let history = [];

  function deposit(amount) {
    if (amount <= 0) {
      return "Amount must be greater than 0";
    }
    balance += amount;
    history.push({ type: "deposit", amount });
    return balance;
  }

  function withdraw(amount) {
    if (amount <= 0) {
      return "Amount must be greater than 0";
    }
    if (amount > balance) {
      return "Insufficient balance";
    }
    balance -= amount;
    history.push({ type: "withdraw", amount });
    return balance;
  }

  function getBalance() {
    return balance;
  }

  function getTransactionHistory() {
    return history;
  }

  return {
    deposit,
    withdraw,
    getBalance,
    getTransactionHistory,
  };
}

module.exports = createBankAccount;
