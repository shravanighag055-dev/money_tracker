// ===============================
// ExpenseTracker Pro Elite
// ===============================

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");

const balanceAmount =
document.getElementById("balanceAmount");

const incomeAmount =
document.getElementById("incomeAmount");

const expenseAmount =
document.getElementById("expenseAmount");

const savingsRate =
document.getElementById("savingsRate");

const transactionCount =
document.getElementById("transactionCount");

const searchInput =
document.getElementById("searchInput");

const filterCategory =
document.getElementById("filterCategory");

const budgetProgress =
document.getElementById("budgetProgress");

const budgetPercent =
document.getElementById("budgetPercent");

// ===============================
// ADD TRANSACTION
// ===============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const type =
    document.getElementById("type").value;

    const amount =
    Number(document.getElementById("amount").value);

    const category =
    document.getElementById("category").value;

    const date =
    document.getElementById("date").value;

    const description =
    document.getElementById("description").value;

    if (!amount || amount <= 0) {

        alert("Enter valid amount");
        return;

    }

    const transaction = {

        id: Date.now(),

        type,
        amount,
        category,
        date,
        description

    };

    transactions.push(transaction);

    saveData();

    form.reset();

    renderTransactions();
    updateDashboard();
    updateCharts();

});

// ===============================
// SAVE
// ===============================

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

// ===============================
// DELETE
// ===============================

function deleteTransaction(id) {

    transactions =
    transactions.filter(
        item => item.id !== id
    );

    saveData();

    renderTransactions();
    updateDashboard();
    updateCharts();

}

// ===============================
// RENDER
// ===============================

function renderTransactions() {

    let filtered =
    [...transactions];

    const search =
    searchInput.value.toLowerCase();

    const category =
    filterCategory.value;

    if (search) {

        filtered =
        filtered.filter(item =>
            item.description
            .toLowerCase()
            .includes(search)
        );

    }

    if (category !== "all") {

        filtered =
        filtered.filter(item =>
            item.category === category
        );

    }

    transactionList.innerHTML = "";

    if (filtered.length === 0) {

        transactionList.innerHTML = `
        <div class="transaction-item">
        <div class="transaction-left">
        <strong>No Transactions Found</strong>
        <span>Add your first transaction.</span>
        </div>
        </div>
        `;

        transactionCount.innerText =
        "0 Transactions";

        return;

    }

    filtered
        .sort((a, b) => b.id - a.id)
        .forEach(item => {

            const div =
            document.createElement("div");

            div.className =
            "transaction-item";

            div.innerHTML = `

            <div class="transaction-left">

                <strong>
                    ${item.description || "Transaction"}
                </strong>

                <span class="transaction-category">
                    ${item.category}
                    •
                    ${item.date || "No Date"}
                </span>

            </div>

            <div>

                <span class="transaction-amount ${item.type}">
                    ${item.type === "income" ? "+" : "-"}
                    ₹${item.amount}
                </span>

                <button
                class="delete-btn"
                onclick="deleteTransaction(${item.id})">

                Delete

                </button>

            </div>

            `;

            transactionList.appendChild(div);

        });

    transactionCount.innerText =
    `${filtered.length} Transactions`;

}

// ===============================
// DASHBOARD
// ===============================

function updateDashboard() {

    const income =
    transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

    const expense =
    transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

    const balance =
    income - expense;

    balanceAmount.innerText =
    `₹${balance.toLocaleString()}`;

    incomeAmount.innerText =
    `₹${income.toLocaleString()}`;

    expenseAmount.innerText =
    `₹${expense.toLocaleString()}`;

    let rate = 0;

    if (income > 0) {

        rate =
        ((income - expense) / income) * 100;

    }

    savingsRate.innerText =
    `${rate.toFixed(1)}%`;

    // Monthly Budget

    const budget = 30000;

    const used =
    Math.min(
        (expense / budget) * 100,
        100
    );

    budgetProgress.style.width =
    `${used}%`;

    budgetPercent.innerText =
    `${used.toFixed(0)}%`;

}

// ===============================
// SEARCH
// ===============================

searchInput.addEventListener(
    "input",
    renderTransactions
);

filterCategory.addEventListener(
    "change",
    renderTransactions
);

// ===============================
// DARK MODE
// ===============================

const themeBtn =
document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("light")
        ? "light"
        : "dark"
    );

});

if (
    localStorage.getItem("theme")
    === "light"
) {

    document.body.classList.add("light");

}

// ===============================
// PDF EXPORT
// ===============================

document
.getElementById("downloadPdf")
.addEventListener("click", () => {

    const element =
    document.querySelector(".container");

    const options = {

        margin: 0.5,

        filename:
        "ExpenseTracker_Report.pdf",

        image: {
            type: "jpeg",
            quality: 1
        },

        html2canvas: {
            scale: 2
        },

        jsPDF: {
            unit: "in",
            format: "a4",
            orientation: "portrait"
        }

    };

    html2pdf()
    .set(options)
    .from(element)
    .save();

});

// ===============================
// PIE CHART
// ===============================

let pieChart;

function createPieChart() {

    const ctx =
    document
    .getElementById("pieChart")
    .getContext("2d");

    pieChart =
    new Chart(ctx, {

        type: "pie",

        data: {

            labels: [
                "Food",
                "Travel",
                "Shopping",
                "Bills",
                "Entertainment",
                "Other"
            ],

            datasets: [{

                data: [0,0,0,0,0,0],

                backgroundColor: [
                    "#22c55e",
                    "#3b82f6",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6",
                    "#94a3b8"
                ]

            }]

        }

    });

}

// ===============================
// BAR CHART
// ===============================

let barChart;

function createBarChart() {

    const ctx =
    document
    .getElementById("barChart")
    .getContext("2d");

    barChart =
    new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec"
            ],

            datasets: [{

                label:
                "Expenses",

                data:
                new Array(12).fill(0),

                backgroundColor:
                "#22c55e"

            }]

        }

    });

}

// ===============================
// UPDATE CHARTS
// ===============================

function updateCharts() {

    if (!pieChart || !barChart)
    return;

    const categories = {

        Food:0,
        Travel:0,
        Shopping:0,
        Bills:0,
        Entertainment:0,
        Other:0

    };

    transactions.forEach(t => {

        if (t.type === "expense") {

            if (categories[t.category] !== undefined) {

                categories[t.category] +=
                t.amount;

            } else {

                categories.Other +=
                t.amount;

            }

        }

    });

    pieChart.data.datasets[0].data =
    Object.values(categories);

    pieChart.update();

    const monthly =
    new Array(12).fill(0);

    transactions.forEach(t => {

        if (
            t.type === "expense" &&
            t.date
        ) {

            const month =
            new Date(t.date)
            .getMonth();

            monthly[month] +=
            t.amount;

        }

    });

    barChart.data.datasets[0].data =
    monthly;

    barChart.update();

}

// ===============================
// INIT
// ===============================

createPieChart();
createBarChart();

renderTransactions();
updateDashboard();
updateCharts();
