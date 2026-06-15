let currentDate = new Date();

let currentMonth = currentDate.toLocaleString("default", {
    month: "long"
});

document.getElementById("month").value = currentMonth;


function generateBill(){

    let customerName = document.getElementById("customerName").value;
    let month = document.getElementById("month").value;
    let units = Number(document.getElementById("units").value);
    let charges = Number(document.getElementById("charges").value);
    let surcharge = Number(document.getElementById("surcharge").value);

    let netAmount = units * charges;
    let grossAmount = netAmount + surcharge;

    document.getElementById("showName").innerText = customerName;
    document.getElementById("showMonth").innerText = month;
    document.getElementById("showUnits").innerText = units;
    document.getElementById("showCharges").innerText = charges.toFixed(2);
    document.getElementById("showNet").innerText = netAmount.toFixed(2);
    document.getElementById("showSurcharge").innerText = surcharge.toFixed(2);
    document.getElementById("showGross").innerText = grossAmount.toFixed(2);

    document.getElementById("result").style.display = "block";
}