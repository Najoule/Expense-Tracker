const descriptionInput = document.getElementById("descriptionInput");

const amountInput = document.getElementById("amountInput");

const addExpenseBtn = document.getElementById("addExpenseBtn");

const errorMessage = document.getElementById("errorMessage");

const expenseList = document.getElementById("expenseList");

const savedExpenses = localStorage.getItem("expenses");

const expenses = savedExpenses ? JSON.parse(savedExpenses) : [];

const clearExpensesBtn = document.getElementById("clearExpensesBtn");

const sortHighToLowBtn = document.querySelector("#sort-high-to-low-btn");

const sortLowToHighBtn = document.querySelector("#sort-low-to-high-btn");

console.log(sortLowToHighBtn);

const sortNewestToOldestBtn = document.querySelector("#sort-newest-to-oldest-btn");

const soertOldestToNewestBtn = document.querySelector("#sort-oldest-to-newest-btn");

const filterDateInput = document.querySelector("#filter-date");

const filterDateBtn = document.querySelector("#filter-date-btn");

const clearDateFilterBtn = document.getElementById("clearDateFilterBtn");

const searchExpensesInput = document.getElementById("search-expenses");
function searchExpenses() {

    const searchText = searchExpensesInput.value.toLowerCase();

    const filteredExpenses = expenses.filter(function(expense) {

        return expense.description.toLowerCase().includes(searchText);

    });

    renderExpenses(filteredExpenses);

}

console.log(filterDateInput);
console.log(filterDateBtn);

function calculateTotal() {

    let total = 0;

    expenses.forEach(function(expense) {
        total += expense.amount;
    });

    return total;
}

function createExpenseRow(expense) {

    const row = document.createElement("tr");

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = expense.description;
    row.appendChild(descriptionCell);

    const amountCell = document.createElement("td");
    amountCell.textContent = `$${expense.amount.toFixed(2)}`;
    row.appendChild(amountCell);

    const dateCell = document.createElement("td");
    dateCell.textContent = new Date(expense.date).toLocaleDateString();
    row.appendChild(dateCell);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";


    const deleteCell = document.createElement("td");
    deleteCell.appendChild(deleteButton);
    row.appendChild(deleteCell);
    
    
    const editCell = document.createElement("td");
    editCell.appendChild(editButton);
    row.appendChild(editCell);
    

    deleteButton.addEventListener("click", function() {

        const index = expenses.indexOf(expense);

        expenses.splice(index, 1);

        localStorage.setItem("expenses", JSON.stringify(expenses));

        row.remove();

    });

    editButton.addEventListener("click", function() {

    if (editButton.textContent === "Edit") {

        descriptionInput.value = expense.description;
        amountInput.value = expense.amount;
        filterDateInput,value = expense.date.split("T")[0];

        editButton.textContent = "Save";

        

    } else {

    if (descriptionInput.value === "") {
        errorMessage.textContent = "Please enter a description.";
        return;
    }

    if (amountInput.value === "") {
        errorMessage.textContent = "Please enter an amount.";
        return;
    }

    if (isNaN(amountInput.value)) {
        errorMessage.textContent = "Please enter a valid number.";
        return;
    }

    const amount = Number(amountInput.value);

    if (amount <= 0) {
        errorMessage.textContent = "Amount must be greater than zero.";
        return;
    }

    errorMessage.textContent = "";

    expense.description = descriptionInput.value;
    expense.amount = amount;
    expense.date = new Date(filterDateInput.value).toISOString();

    localStorage.setItem("expenses", JSON.stringify(expenses));

    descriptionCell.textContent = expense.description;
    amountCell.textContent = `$${expense.amount.toFixed(2)}`;

    editButton.textContent = "Edit";

    const total = calculateTotal();

    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;

    descriptionInput.value = "";
    amountInput.value = "";
    }

    });

    return row;
}

function renderExpenses(expensesToRender = expenses) {

    expenseList.innerHTML = "";
    
    expensesToRender.forEach(function(expense) {

        const row = createExpenseRow(expense);

        expenseList.appendChild(row);

    });

    const total = expensesToRender.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
    expenseCountDisplay.textContent =
        `You have ${expensesToRender.length} ${expensesToRender.length === 1 ? "expense" : "expenses"}`;
}

function sortExpensesHighToLow() {

    expenses.sort((a, b) => b.amount - a.amount);

    renderExpenses();
}

function sortExpensesLowToHigh() {

    expenses.sort((a, b) => a.amount - b.amount);
    
    renderExpenses();
}

function sortExpensesNewestToOldest() {

    expenses.sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });

    renderExpenses();
}

const totalDisplay = document.getElementById("totalExpenses");
const expenseCountDisplay = document.getElementById("expenseCount");


renderExpenses();



addExpenseBtn.addEventListener("click", function() {

    const description = descriptionInput.value;
    const amountInputValue = amountInput.value;

    if (description === "") {
        errorMessage.textContent = "Please enter a description.";
        return;
    }

    if (amountInputValue === "") {
        errorMessage.textContent = "Please enter an amount.";
        return;
    }

    if (isNaN(amountInputValue)) {
        errorMessage.textContent = "Please enter a valid number.";
        return;
    }

    const amount = Number(amountInputValue);

    if (amount <= 0) {
        errorMessage.textContent = "Amount must be greater than zero.";
        return;
    }

    errorMessage.textContent = "";

    const expense = {
        description: description,
        amount: amount,
        date: new Date().toISOString()
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    const total = calculateTotal();

    totalDisplay.textContent = `Total: $${total.toFixed(2)}`;

    const row = createExpenseRow(expense);

    expenseList.appendChild(row);

    descriptionInput.value = "";
    amountInput.value = "";

});

clearExpensesBtn.addEventListener("click", function() {

    expenses.length = 0;

    localStorage.setItem("expenses", JSON.stringify(expenses));

    expenseList.innerHTML = "";

    renderExpenses();

});

sortHighToLowBtn.addEventListener("click", function() {

    sortExpensesHighToLow();
});


sortLowToHighBtn.addEventListener("click", function () {

    sortExpensesLowToHigh();
});

sortNewestToOldestBtn.addEventListener("click", function() {
    console.log("Newest to Oldest button clicked!")

    sortExpensesNewestToOldest();

    console.log(expenses.map(expense => expense.description));
});

soertOldestToNewestBtn.addEventListener("click", function() {
    sortExpensesOldesttoNewest();
});


function sortExpensesOldesttoNewest() {
    expenses.sort((a, b) => {
        return new Date(a.date) - new Date(b.date);
    });

    renderExpenses();
}

function filterExpensesByDate() {
    const selectedDate = filterDateInput.value;

    const filteredExpenses = expenses.filter(expense => {
        return new Date(expense.date).toLocaleDateString() ===
            new Date(selectedDate).toLocaleDateString();
    });

    renderExpenses(filteredExpenses);
}

filterDateBtn.addEventListener("click", function() {

    const selectedDate = filterDateInput.value;

    const filteredExpenses = expenses.filter(function(expense) {
        return expense.date === selectedDate;
    });


    filterExpensesByDate(filteredExpenses);
});

clearDateFilterBtn.addEventListener("click", function() {

    filterDateInput.value = "";

    renderExpenses();
});

searchExpensesInput.addEventListener("input", function() {
    
    searchExpenses();
});