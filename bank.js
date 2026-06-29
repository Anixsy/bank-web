class BankAccount {
    constructor(owner) {
        this.owner = owner;
        this.balance = 0;
        this.isActive = true;
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            return { success: true, message: "Deposited €" + amount + ". New balance: €" + this.balance };
        }

        return { success: false, message: "Deposit amount must be positive!" };
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            return { success: true, message: "Withdrew €" + amount + ". New balance: €" + this.balance };
        }

        return { success: false, message: "Invalid withdrawal." };
    }
}

class Bank {
    constructor() {
        this.accounts = [];
    }

    addAccount(ownerName) {
        const name = ownerName.trim();

        if (!name) {
            return { success: false, message: "Please enter an owner name." };
        }

        if (this.findAccountByName(name) !== null) {
            return { success: false, message: "That account already exists." };
        }

        const account = new BankAccount(name);
        this.accounts.push(account);
        return { success: true, message: "Account created for " + name };
    }

    findAccountByName(name) {
        for (let i = 0; i < this.accounts.length; i++) {
            if (this.accounts[i].owner === name) {
                return this.accounts[i];
            }
        }
        return null;
    }

    transfer(fromName, toName, amount) {
        const from = this.findAccountByName(fromName);
        const to = this.findAccountByName(toName);

        if (from === null) {
            return { success: false, message: "Sender not found." };
        }

        if (to === null) {
            return { success: false, message: "Receiver not found." };
        }

        if (from.balance < amount) {
            return { success: false, message: "Insufficient balance." };
        }

        from.withdraw(amount);
        to.deposit(amount);
        return { success: true, message: "Transferred €" + amount + " from " + fromName + " to " + toName };
    }
}

const bank = new Bank();
bank.addAccount("Anislava");
bank.addAccount("John");
bank.addAccount("Jane");
bank.accounts[0].balance = 10000;
bank.accounts[1].balance = 5000;
bank.accounts[2].balance = 7500;

function renderAccounts() {
    const list = document.getElementById("account-list");

    if (!list) {
        return;
    }

    if (bank.accounts.length === 0) {
        list.innerHTML = "<li>No accounts yet.</li>";
        return;
    }

    list.innerHTML = bank.accounts.map((account) => {
        return "<li><strong>" + account.owner + "</strong> — Balance: €" + account.balance + " (" + (account.isActive ? "Active" : "Inactive") + ")</li>";
    }).join("");
}

function setStatus(message, isError = false) {
    const status = document.getElementById("status");

    if (!status) {
        return;
    }

    status.textContent = message;
    status.className = "status " + (isError ? "error" : "success");
}

function getNumberValue(id) {
    const value = Number(document.getElementById(id).value);

    if (Number.isNaN(value) || value <= 0) {
        return null;
    }

    return value;
}

document.addEventListener("DOMContentLoaded", function () {
    renderAccounts();

    document.getElementById("create-account").addEventListener("click", function () {
        const owner = document.getElementById("owner-name").value;
        const result = bank.addAccount(owner);
        setStatus(result.message, !result.success);
        renderAccounts();
        document.getElementById("owner-name").value = "";
    });

    document.getElementById("deposit-button").addEventListener("click", function () {
        const owner = document.getElementById("owner-name").value.trim();
        const amount = getNumberValue("amount");
        const account = bank.findAccountByName(owner);

        if (!account) {
            setStatus("Account not found!", true);
            return;
        }

        if (amount === null) {
            setStatus("Please enter a valid amount.", true);
            return;
        }

        const result = account.deposit(amount);
        setStatus(result.message, !result.success);
        renderAccounts();
        document.getElementById("amount").value = "";
    });

    document.getElementById("withdraw-button").addEventListener("click", function () {
        const owner = document.getElementById("owner-name").value.trim();
        const amount = getNumberValue("amount");
        const account = bank.findAccountByName(owner);

        if (!account) {
            setStatus("Account not found!", true);
            return;
        }

        if (amount === null) {
            setStatus("Please enter a valid amount.", true);
            return;
        }

        const result = account.withdraw(amount);
        setStatus(result.message, !result.success);
        renderAccounts();
        document.getElementById("amount").value = "";
    });

    document.getElementById("transfer-button").addEventListener("click", function () {
        const fromName = document.getElementById("owner-name").value.trim();
        const toName = document.getElementById("target-owner").value.trim();
        const amount = getNumberValue("amount");

        if (amount === null) {
            setStatus("Please enter a valid amount.", true);
            return;
        }

        const result = bank.transfer(fromName, toName, amount);
        setStatus(result.message, !result.success);
        renderAccounts();
        document.getElementById("owner-name").value = "";
        document.getElementById("target-owner").value = "";
        document.getElementById("amount").value = "";
    });
});