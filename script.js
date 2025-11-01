let balance = 0;

function updateDisplay() {
    document.getElementById('balance').textContent = `R${balance.toFixed(2)}`;
}

function addMoney() {
    const amt = parseFloat(document.getElementById('amount').value);
    if (!isNaN(amt) && amt > 0) {
        balance += amt;
        updateDisplay();
        document.getElementById('amount').value = '';
    }
}

function subtractMoney() {
    const amt = parseFloat(document.getElementById('amount').value);
    if (!isNaN(amt) && amt > 0) {
        balance -= amt;
        updateDisplay();
        document.getElementById('amount').value = '';
    }
}
