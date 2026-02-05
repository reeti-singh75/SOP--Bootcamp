let button =document.getElementById("btn");
let img= document.getElementById("img");
let flag=true;



button.addEventListener("click",()=>{

    if(flag){
         img.setAttribute("hidden", true);
           btn.innerText = " Show ";
           flag=false
    }else{
         img.removeAttribute("hidden");      
    btn.innerText = "Hide";
    flag=true;

    }
})


