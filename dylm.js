function showL(){
    alert("<3");
}
function runL(){
    let height = window.innerHeight;
    let width = window.innerWidth;

    let x = Math.random() * width;
    let y = Math.random() * height;

    document.getElementById("noBtn").style.left = x + "px";
    document.getElementById("noBtn").style.top = y + "px";

}