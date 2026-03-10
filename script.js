let expression = "";

let display = document.getElementById("display");

function press(value){

expression = expression + value;
display.value = expression;

display.scrollLeft = display.scrollWidth;

}

function clearDisplay(){

expression = "";
display.value = "";

}

function calculate(){

try{

expression = eval(expression).toString();
display.value = expression;

}

catch{

display.value = "Error";
expression = "";

}

}

document.addEventListener("keydown", function(event){

let key = event.key;

if(key >= "0" && key <= "9"){
press(key);
}

if(key === "+" || key === "-" || key === "*" || key === "/"){
press(key);
}

if(key === "Enter"){
event.preventDefault();
calculate();
}

if(key === "Backspace"){
expression = expression.slice(0,-1);
display.value = expression;
}

if(key === "Escape"){
clearDisplay();
}

});