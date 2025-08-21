// Function to update the total
function updateTotal() {
  var prices = document.getElementsByClassName("unit-price");
  var quantities = document.getElementsByClassName("quantity");
  var total = 0;

  for (var i = 0; i < prices.length; i++) {
    var price = Number(prices[i].innerText.replace("$", ""));
    var qty = Number(quantities[i].innerText);
    total = total + (price * qty);
  }

  document.getElementById("total").innerText = total + " $";
}


// Increase quantity
var plusButtons = document.getElementsByClassName("fa-plus-circle");
for (var i = 0; i < plusButtons.length; i++) {
  plusButtons[i].addEventListener("click", function () {
    var quantity = this.parentNode.querySelector(".quantity");
    quantity.innerText = Number(quantity.innerText) + 1;
    updateTotal();
  });
}


// Decrease quantity

var minusButtons = document.getElementsByClassName("fa-minus-circle");
for (var i = 0; i < minusButtons.length; i++) {
  minusButtons[i].addEventListener("click", function () {
    var quantity = this.parentNode.querySelector(".quantity");
    if (Number(quantity.innerText) > 0) {
      quantity.innerText = Number(quantity.innerText) - 1;
      updateTotal();
    }
  });
}


// Delete item

var deleteButtons = document.getElementsByClassName("fa-trash-alt");
for (var i = 0; i < deleteButtons.length; i++) {
  deleteButtons[i].addEventListener("click", function () {
    var product = this.closest(".card-body");
    product.remove();
    updateTotal();
  });
}


// Like item (heart)

var hearts = document.getElementsByClassName("fa-heart");
for (var i = 0; i < hearts.length; i++) {
  hearts[i].addEventListener("click", function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
}
