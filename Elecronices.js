async function  getdata(){
  
   let res = await fetch(
     "https://fakestoreapi.com/products/category/electronics"
   );
   console.log(res);
   let data=await res.json();
   console.log(data)
   displayALLdata(data);
   
}

 getdata();

 function displayALLdata(data){
             data.forEach(element =>{

              let div=document.createElement("div");
               let img=document.createElement("img");
               img.src=element.image;
               let price=document.createElement("p");
               price.innerText=element.price;
                let rating=document.createElement("p");
                rating.innerText=element.rating.rate;

                let btn=document.createElement("button");
                btn.innerText="Add to cart";
                btn.addEventListener("click",function(){
                  addData(element)
                })

                 div.append(img,price,rating,btn);
                let box=document.querySelector(".box");
                box.append(div);
          img.classList="img";
          btn.classList="button";
       

              });
    }
    let  arr= JSON.parse(localStorage.getItem("mydata"))||[];
        
     function addData(element){
      arr.push(element);
      console.log(arr);
      localStorage.setItem("mydata", JSON.stringify(arr));
     }

     
   


