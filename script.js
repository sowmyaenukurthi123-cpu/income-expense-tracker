
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    displayTransactions();
}

function displayTransactions() {
    const list = document.getElementById("transaction-list");

    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent = transaction.description;

        const amount = document.createElement("strong");
        amount.textContent =
            (transaction.type === "income" ? "+ ₹" : "- ₹") +
            transaction.amount.toFixed(2);

        amount.className =
            transaction.type === "income" ? "income-text" : "expense-text";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteTransaction(transaction.id);

        li.append(details, amount, deleteButton);
        list.appendChild(li);
    });

    document.getElementById("income").textContent = "₹" + totalIncome.toFixed(2);
    document.getElementById("expense").textContent = "₹" + totalExpense.toFixed(2);
    document.getElementById("balance").textContent =
        "₹" + (totalIncome - totalExpense).toFixed(2);
}

function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    displayTransactions();
}

displayTransactions();
