let timer = setInterval(countTimer, 1000);
let totalseconds=sessionStorage.getItem("time");

function countTimer(){
    ++totalseconds;
    console.log(totalseconds);
    sessionStorage.setItem("time", totalseconds);
    

}
countTimer;