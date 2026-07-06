let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

function addExpense() {

    let title = document.getElementById("title").value;

    let amount = document.getElementById("amount").value;

    let category = document.getElementById("category").value;

    let date = document.getElementById("date").value;

    if (title == "" || amount == "" || date == "") {
        alert("Fill all fields");
        return;
    }

    expenses.push({
        title,
        amount: Number(amount),
        category,
        date
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";

    displayExpenses();

}

function displayExpenses() {

    let list = document.getElementById("expenseList");

    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense, index) => {

        total += expense.amount;

        list.innerHTML += `

<tr>

<td>${expense.title}</td>

<td>₹${expense.amount}</td>

<td>${expense.category}</td>

<td>${expense.date}</td>

<td>
<button class="delete" onclick="deleteExpense(${index})">
Delete
</button>
</td>

</tr>

`;

    });

    document.getElementById("total").innerHTML = "₹" + total;

}

function deleteExpense(index) {

    expenses.splice(index, 1);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

}

function searchExpense() {

    let search = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#expenseList tr");

    rows.forEach(row => {

        let text = row.innerText.toLowerCase();

        row.style.display = text.includes(search) ? "" : "none";

    });

}
