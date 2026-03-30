function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "saran" && password === "1234") {
        localStorage.setItem("user", username);
        window.location = "dashboard.html";
    } else {
        alert("Invalid Login");
    }
}

function signUp() {
    alert("Sign Up with Google - Feature coming soon!");
}

function selectEvent(eventType, topicId) {
    let topic = document.getElementById(topicId).value;
    localStorage.setItem("event", eventType + ": " + topic);
    window.location = "booking.html";
}

let selectedSeats = [];

function selectSeat(seat) {
    let index = selectedSeats.indexOf(seat);
    if (index > -1) {
        // Remove if already selected
        selectedSeats.splice(index, 1);
        event.target.classList.remove('selected');
    } else {
        // Add if not selected
        selectedSeats.push(seat);
        event.target.classList.add('selected');
    }
    document.getElementById("selected-seats").innerText = `Selected Seats: ${selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}`;
}

function goToPayment() {
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat");
        return;
    }
    let seat = selectedSeats.join(', '); // Store as string for simplicity
    localStorage.setItem("seat", seat);
    window.location = "payment.html";
}

function makePayment() {
    let payment = document.getElementById("payment").value;
    localStorage.setItem("payment", payment);
    localStorage.setItem("amount", document.getElementById("amount").value);

    let paymentDetails = {};
    if (document.getElementById("upiFields").style.display === "block") {
        paymentDetails.txnId = document.getElementById("upiTxnId").value;
    }
    if (document.getElementById("cardFields").style.display === "block") {
        paymentDetails.cardHolder = document.getElementById("cardHolder").value;
        paymentDetails.bankName = document.getElementById("bankName").value;
        paymentDetails.accountNumber = document.getElementById("accountNumber").value;
    }
    localStorage.setItem("paymentDetails", JSON.stringify(paymentDetails));

    window.location = "receipt.html";
}

window.onload = function () {
    if (document.getElementById("details")) {

        let details = JSON.parse(localStorage.getItem("paymentDetails") || "{}");
        let text = `<div class="receipt-title">Booking Receipt</div>
<div class="receipt-item"><strong>User:</strong> ${localStorage.getItem("user")}</div>
<div class="receipt-item"><strong>Event:</strong> ${localStorage.getItem("event")}</div>
<div class="receipt-item"><strong>Seat:</strong> ${localStorage.getItem("seat")}</div>
<div class="receipt-item"><strong>Payment:</strong> ${localStorage.getItem("payment")}</div>
<div class="receipt-item"><strong>Amount:</strong> &#8377;${localStorage.getItem("amount")}</div>`;
        if (details.txnId) text += `<div class="receipt-item"><strong>Transaction ID:</strong> ${details.txnId}</div>`;
        if (details.cardHolder) text += `<div class="receipt-item"><strong>Card Holder:</strong> ${details.cardHolder}</div>
<div class="receipt-item"><strong>Bank:</strong> ${details.bankName}</div>
<div class="receipt-item"><strong>Account:</strong> ${details.accountNumber}</div>`;

        document.getElementById("details").innerHTML = text;

        QRCode.toCanvas(document.getElementById("qr"), text, { width: 100, height: 100 });
    }
}

function downloadReceipt() {
    window.print();
}

if (document.getElementById("payment")) {
    document.getElementById("payment").onchange = function() {
        let method = this.value;
        document.getElementById("upiFields").style.display = method === "UPI" ? "block" : "none";
        document.getElementById("cardFields").style.display = (method === "Credit Card" || method === "Debit Card") ? "block" : "none";
    };
    // Trigger on load for default
    document.getElementById("payment").onchange();
}