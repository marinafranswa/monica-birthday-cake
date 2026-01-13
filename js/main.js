const match = document.getElementById("match");
const cake = document.getElementById("cake");
let isMatchBurning = false;

document.addEventListener("mousemove", (e) => {
  match.style.left = e.clientX + "px";
  match.style.top = e.clientY + "px";
});

document.addEventListener("dblclick", (e) => {
  if (!isMatchBurning) {
    match.src = "../images/burn-matchstick.png";
    isMatchBurning = true;
  }
});
let message = document.querySelector("p")
cake.addEventListener("click", () => {
    cake.src = "../images/candled-cake.png";
    message.innerHTML="wish you a successful year habibi love you thousands"
});
