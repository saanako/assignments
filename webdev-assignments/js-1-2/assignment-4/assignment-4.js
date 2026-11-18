
let number , Name;
Name = prompt("Enter your name.");
number = Math.floor(Math.random() *4) +1 ;


if (number == 1) {
    document.querySelector("#target").innerHTML =
    Name + ", you are Ravenclaw. <br>";
}
if (number == 2){
    document.querySelector("#target").innerHTML =
    Name + ", you are Gryffindor.<br>";
}
if (number == 3){
    document.querySelector("#target").innerHTML = 
    Name + ", you are Slytherin. <br>";
}
if (number == 4){
    document.querySelector("#target").innerHTML =
    Name + ", you are Hufflepuff."
}






