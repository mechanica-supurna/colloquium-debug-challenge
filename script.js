
let itemQuantity = 5;
const unitPrice = 2500; // Cost in INR

function updatePricing() {
    let total = unitPrice * itemQuantity;
    document.getElementById('display-price').innerText = "₹" + unitPrice;
    document.getElementById('total-price').innerText = "₹" + total;
}

function passToColloquium() {
    const isChecked = document.getElementById('terms-check').checked;
    if (isChecked) {
        alert("PASS GENERATED: Welcome to Colloquium 2026!");
        document.body.innerHTML = "<h1 style='color:#D4AF37; text-align:center;'>ACCESS GRANTED</h1>";
    } else {
        alert("Verification Required: Accept the Terms.");
    }
}

document.getElementById('purchase-btn').addEventListener('click', function () {
    
    passToColloquium();
});

updatePricing();