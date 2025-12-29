const card = document.getElementById("profileCard");
const btn = document.getElementById("colorBtn");

const colors = ["#766999ff", "#965051ff", "#7294b8ff", "#6bac64ff", "#a79758ff"];
let index = 0;

btn.addEventListener("click", () => {
    index = (index + 1) % colors.length;
    card.style.background = colors[index];
});
