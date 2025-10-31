 async function getdata() {
    let fectingdata1 = await fetch("https://fakestoreapi.com/products");
    console.log(fectingdata1);

    let fectingdata2 = await fectingdata1.json();
    displayALLdata(fectingdata2);
    console.log(fectingdata2);
  }
  getdata();

  function displayALLdata(fectingdata2) {
    fectingdata2.forEach((element) => {
      let div = document.createElement("div");
      let img = document.createElement("img");
      img.src = element.image;
      let title = document.createElement("p");
      title.innerText = element.title;

      let price = document.createElement("h1");
      price.innerText = element.price;

      let category = document.createElement("p");
      category.innerText = element.category;
        
       let btn = document.createElement("btn");
       btn.classList="button"
      
 btn.innerText="Add to card";
  btn.addEventListener("click",function(){
    addData(element);
      
    
  })
      div.append(img, title, price, category,btn);
      document.querySelector(".boxes").append(div);
      img.classList = "img";
      title.classList = "title";
      
    });
  }

let arr=JSON.parse(localStorage.getItem("mydata"))||[];
function addData(element){
  arr.push(element);
  console.log(arr);


  localStorage.setItem("mydata",JSON.stringify(arr));
}