let display=document.querySelector("#display");
let artibutes=document.querySelectorAll(".artibutes");
let c=document.querySelector(".c");
let beraber=document.querySelector(".beraber");

artibutes.forEach((artibut)=>{
    artibut.addEventListener("click", function(){
        display.innerHTML+=artibut.textContent
    });
});

c.addEventListener("click", displayClear)
beraber.addEventListener("dblclick", displayClear)

function displayClear(){
    display.textContent=""
}

beraber.addEventListener("click",function(){
    x=String(display.innerHTML).replace("=","")
    display.innerHTML=eval(x)
})
