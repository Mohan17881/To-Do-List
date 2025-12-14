    var score = 0;
    var n = 0;
    document.getElementById("btn").addEventListener("click",()=>{
    let ip = document.getElementById("ip");
    let ipvalue = ip.value.trim();

    if(ipvalue == ""){
      alert("please enter task");
      return;
    }
    
    
    let div = document.createElement("span");
    div.innerText = ipvalue;
    ip.value = "";

    let btn = document.createElement("button");
   
    btn.innerText = "delete";
    let cbtn = document.createElement("button");
    cbtn.id = "btns";
    cbtn.innerText = "Complete";

  let spann = document.createElement("span");
  
   spann.appendChild(cbtn);
   spann.appendChild(btn);

   let listItem = document.createElement("li");
   listItem.id = "listitem";
   listItem.appendChild(div);
   listItem.appendChild(spann);
  


    let p = document.getElementById("tasks");
    if(p.appendChild(listItem)){
      n +=1;
      document.getElementById("nooftasks").innerText = n;
    }
    

   btn.addEventListener("click", () => {
      if(score>=5){
      score -= 5;
      document.getElementById("p").innerText = score;
   }
   if(n>=1){
           n -=1;
      document.getElementById("nooftasks").innerText = n;
      }
   listItem.remove();
     });

   cbtn.addEventListener("click", ()=>{
       
      
      
       score += 10;
      document.getElementById("p").innerText = score;
      if(n>=1){
           n -=1;
      document.getElementById("nooftasks").innerText = n;
      }
      p.removeChild(listItem);
      listItem.remove();
     });
});