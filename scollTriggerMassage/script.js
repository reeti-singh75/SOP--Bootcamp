const content = document.getElementById("content");
const message = document.getElementById("message");

for (let i = 1; i <= 100; i++) {
  const div = document.createElement("div");
  div.innerText = "Item " + i;
  content.appendChild(div);
}

let fired = false;

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const windowHeight = window.innerHeight;
  const fullHeight = document.body.scrollHeight;

  const scrolled = (scrollTop + windowHeight) / fullHeight * 100;

  if (scrolled > 80 && !fired) {
    message.style.display = "block";
    fired = true;
  }
});
