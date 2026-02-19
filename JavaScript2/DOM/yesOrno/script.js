let yesBtn=()=>{
    document.getElementById("h1").textContent="Thats like my student!!!"
}

let noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {
  let x = Math.floor(Math.random() * 300) - 150; // -150 to +150
  let y = Math.floor(Math.random() * 300) - 150;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});