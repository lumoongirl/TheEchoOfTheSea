let contrast = sessionStorage.getItem('contrast');
console.log(contrast);

if(contrast==1){
    console.log("Light Mode On");
    document.body.style.color="black";
    document.body.style.backgroundColor ="#dddddd";
    let box = document.querySelector(".text-box");
    box.style.background = "rgb(255,255,255, 0.6)";   
}