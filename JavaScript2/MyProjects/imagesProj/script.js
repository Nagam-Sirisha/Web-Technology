const images = [
  "./../../../assest/images/bike.jpeg",
  "./../../../assest/images/car.webp",
  "./../../../assest/images/Dogs.jpg",
  "./../../../assest/images/doremon.jpg",
  "./../../../assest/images/OG.jpg",
];

let img = document.getElementById("images");
let previmg = document.getElementById("previous");
let nextimg = document.getElementById("next");
let index = 0;
function update() {
  previmg.disabled = index === 0;
  nextimg.disabled = index === images.length - 1;
}
update();

nextimg.addEventListener("click", () => {
  if (index < images.length - 1) {
    index++;
    img.src = images[index];
  }
  update();
});

previmg.addEventListener("click", () => {
  if (index > 0) {
    index--;
    img.src = images[index];
  }
  update();
});

setInterval(() => {
  index >= images.length ? index++ : (index = 0);

  img.src = images[index];
}, 2000);
