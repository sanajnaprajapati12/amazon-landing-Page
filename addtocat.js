let arr = JSON.parse(localStorage.getItem("mydata")) || [];
console.log(arr);

function displayProduct(arr) {
  let box = document.querySelector(".box2");
  box.innerHTML = null;

  let cart_total = document.querySelector(".Cart_total");
  let totalproduct = 0;
  // document.querySelector(".box2").innerHTML = null;

  arr.forEach(function (element, index) {
    totalproduct = totalproduct + Number(element.price);

    let div = document.createElement("div");
    let img = document.createElement("img");
    img.src = element.image;
    let price = document.createElement("p");
    price.innerText = element.price;
    let btn = document.createElement("button");
    btn.innerText = "remove";
    btn.addEventListener("click", function () {
      remove(index);
    });

    div.append(img, price, btn);
    box.append(div);
    cart_total.textContent =totalproduct;

    img.style.width = "200px";
    img.style.height = "200px";
  });
}
displayProduct(arr);

function remove(index) {
  arr.splice(index, 1);
  console.log(arr);
  localStorage.setItem("mydata", JSON.stringify(arr));
  displayProduct(arr);
}
function checkout() {
  let order = document.querySelector(".submit");
  order.addEventListener("click", function () {
    alert("order placed succesfully");
  });
  // order.style.display = flex;
  // order.style.marginLeft = flex;
  // order.style.cursor = "pointer";
  // btn.classlist = "button";
}

checkout();
