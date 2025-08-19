document.addEventListener("DOMContentLoaded", () => {
  const plusButtons = document.querySelectorAll(".btn-plus");
  const minusButtons = document.querySelectorAll(".btn-minus");

  plusButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const quantityInput = button.previousElementSibling;
      quantityInput.value = parseInt(quantityInput.value) + 1;
      updateTotal();
    });
  });
  minusButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const quantityInput = button.nextElementSibling;
      if (parseInt(quantityInput.value) > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
        updateTotal();
      }
    });
  });
  const deleteButtons = document.querySelectorAll(".btn-delete");
  deleteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".cart-item").remove();
      updateTotal();
    });
  });
  const likeButtons = document.querySelectorAll(".btn-like");
  likeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("liked");
    });
  });
  function updateTotal() {
    const items = document.querySelectorAll(".cart-item");
    let total = 0;
    items.forEach((item) => {
      const price = parseFloat(
        item.querySelector(".item-price").textContent.replace("$", "")
      );
      const quantity = parseInt(item.querySelector(".item-quantity").value);
      total += price * quantity;
    });
    document.getElementById("total-price").textContent = "$" + total.toFixed(2);
  }
  updateTotal();
});
