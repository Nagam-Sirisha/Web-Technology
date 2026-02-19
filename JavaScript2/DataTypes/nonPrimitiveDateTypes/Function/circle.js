/*var boxDiv = document.getElementById("box");

function randomColor() {
  var rValue = Math.round(Math.random() * 256);
  var gValue = Math.round(Math.random() * 256);
  var bValue = Math.round(Math.random() * 256);
  return `rgb(${rValue},${gValue},${bValue})`;
}

function generateCircles() {
  var circle = document.createElement("div");

  var size = Math.round(Math.random() * 100) + 20;
  circle.style.width = size + "px";
  circle.style.height = size + "px";

  circle.style.backgroundColor = randomColor();

  circle.classList.add("circle");

  var maxX = boxDiv.clientWidth - size;
  var maxY = boxDiv.clientHeight - size;

  circle.style.left = Math.random() * maxX + "px";
  circle.style.top = Math.random() * maxY + "px";

  boxDiv.appendChild(circle);
}*/



// maam code

var container = document.getElementById("container");
var generateCircles=function ()
{
  var circleElement = document.createElement("div");
  container.appendChild(circleElement);
  var circleSize = Math.floor(Math.random()*90)+20;
  circleElement.style.width=`${circleSize}px`;
  circleElement.style.height = `${circleSize}px`;
  circleElement.style.borderRadius="50%";
  circleElement.style.position="absolute";
  var rValue = Math.round(Math.random() * 256);
  var gValue = Math.round(Math.random() * 256);
  var bValue = Math.round(Math.random() * 256);
  circleElement.style.backgroundColor=`rgb(${rValue},${gValue},${bValue})`;
  circleElement.style.top = Math.random() * 90 + "%";
  circleElement.style.left = Math.random() * 90 + "%";
} 
