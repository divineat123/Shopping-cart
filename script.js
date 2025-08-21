// Function to update the total price of all items in the cart
function updateTotal() {
  var prices = document.getElementsByClassName("unit-price"); // item prices
  var quantities = document.getElementsByClassName("quantity"); // item quantities
  var total = 0;

  // Loop through all items to calculate the total
  for (var i = 0; i < prices.length; i++) {
    var price = Number(prices[i].innerText.replace("$", "")); // remove $ sign and convert to number
    var qty = Number(quantities[i].innerText); // get quantity
    total = total + (price * qty); // add subtotal to total
  }

  // Show the total price in the HTML
  document.getElementById("total").innerText = total + " $";
}


// --- Increase quantity when "+" button is clicked ---
var plusButtons = document.getElementsByClassName("fa-plus-circle");
for (var i = 0; i < plusButtons.length; i++) {
  plusButtons[i].addEventListener("click", function () {
    var quantity = this.parentNode.querySelector(".quantity"); // find the quantity element
    quantity.innerText = Number(quantity.innerText) + 1; // add 1
    updateTotal(); // update the total price
  });
}


// --- Decrease quantity when "-" button is clicked ---
var minusButtons = document.getElementsByClassName("fa-minus-circle");
for (var i = 0; i < minusButtons.length; i++) {
  minusButtons[i].addEventListener("click", function () {
    var quantity = this.parentNode.querySelector(".quantity");
    if (Number(quantity.innerText) > 0) { // only decrease if quantity > 0
      quantity.innerText = Number(quantity.innerText) - 1;
      updateTotal();
    }
  });
}


// --- Delete item when trash icon is clicked ---
var deleteButtons = document.getElementsByClassName("fa-trash-alt");
for (var i = 0; i < deleteButtons.length; i++) {
  deleteButtons[i].addEventListener("click", function () {
    var product = this.parentNode.parentNode; // go up to the product container
    product.remove(); // remove item from the cart
    updateTotal(); // update the total after removal
  });
}


// --- Like item (toggle heart color) ---
var hearts = document.getElementsByClassName("fa-heart");
for (var i = 0; i < hearts.length; i++) {
  hearts[i].addEventListener("click", function () {
    // If heart is red, change back to black, otherwise make it red
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
}
