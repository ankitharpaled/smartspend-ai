let totalExpense = 0;
let totalIncome = 50000;

function addExpense(){

    let expenseName = document.getElementById("expenseName").value;

    let expenseAmount = parseInt(document.getElementById("expenseAmount").value);

    let expenseCategory = document.getElementById("expenseCategory").value;

    if(expenseName === "" || isNaN(expenseAmount)){
        alert("Please enter valid details");
        return;
    }

    totalExpense += expenseAmount;

    let balance = totalIncome - totalExpense;

    document.getElementById("expense").innerText = "₹" + totalExpense;

    document.getElementById("balance").innerText = "₹" + balance;

    let table = document.getElementById("expenseTable");

    let row = table.insertRow();

    row.insertCell(0).innerText = expenseName;
    row.insertCell(1).innerText = "₹" + expenseAmount;
    row.insertCell(2).innerText = expenseCategory;

    let insight = "";

    if(totalExpense > 30000){
        insight = "Your expenses are very high this month.";
    }
    else if(totalExpense > 15000){
        insight = "Try reducing unnecessary spending.";
    }
    else{
        insight = "Your spending is under control this month.";
    }

    document.getElementById("insightText").innerText = insight;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}