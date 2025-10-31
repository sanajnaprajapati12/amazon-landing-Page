let arrylist = [
  " https://images-eu.ssl-images-amazon.com/images/G/31/img25/Media/D201600756_Vday25_GW_PC_Hero_1_1500x600._CB550687980_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/OHL/24/BAU/feb/PC_hero_1_2x_1._CB582889946_.jpg ",

  "https://images-eu.ssl-images-amazon.com/images/G/31/img24/Beauty/SVD/Sept/Skin_4._CB552242078_.png ",
  " https://images-eu.ssl-images-amazon.com/images/G/31/IMG24/Smart_Watches/MED_MAY/Tall_Hero_1500X600_BAU_NewLaunches._CB554931622_.jpg",
  "https://images-eu.ssl-images-amazon.com/images/G/31/img24/Media/BAU/PC_Hero_2x-toys_1._CB582765723_.jpg ",
  "https://images-eu.ssl-images-amazon.com/images/G/31/IMG25/Home/2025/BAU/Feb/Valentines/BAU_PC_-_Romantic_candles._CB550907494_.jpg ",
  " https://images-eu.ssl-images-amazon.com/images/G/31/img21/MA2025/GW/UBS/Feb/Unrec/2_pc._CB550617369_.jpg",
  
];


 let mybox=document.querySelector(".hero");
         
         let myimg=document.createElement("img");
         let i=0;
         myimg.src=arrylist[i]
         mybox.append(myimg);
         i++;
         setInterval(function(){
            if(i==arrylist.length){
                i=0;
            }

            myimg.src=arrylist[i]
            mybox.append(myimg)
            i++;
         },2000);
     
         myimg.classList="hero";



         
        