var timeElement=document.getElementById("time");
var time = new Date().getHours();
// console.log(time);
var container = document.getElementById("container")

if (time >= 0 && time < 12) {
  timeElement.innerHTML = " Morning";
  container.style.background = `url("./../../assest/images/sunrise.jpeg") no-repeat center/cover`;
} else if (time >= 12 && time < 16) {
  timeElement.innerHTML = " Afternoon";
  container.style.background = `url("./../../assest/images/afteroon.jpeg") no-repeat center/cover`;
} else if (time >= 16 && time < 20) {
  timeElement.innerHTML = " Evening";
  container.style.background = `url("./../../assest/images/evening sunset.jpeg.jpeg") no-repeat center/cover`;
} else if (time >= 20 && time < 24) {
  timeElement.innerHTML = " night";
  container.style.background = `url("./../../assest/images/night.jpeg.jpeg") no-repeat center/cover`;
}