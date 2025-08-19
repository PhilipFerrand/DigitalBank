const hamburgerMenu = document.querySelector(".hamburger-icon");
const hamburgerIcon = document.querySelector(".hamburger-icon img");
const mobilMenu = document.querySelector(".modal-mobile-menu");
const filter = document.querySelector(".filter");

const closeMenuImg = `public/images/icon-close.svg`;
const hamburgerImg = `public/images/icon-hamburger.svg`;

console.log(hamburgerIcon);

hamburgerMenu.addEventListener("click", handleMenu);

function handleMenu() {
  mobilMenu.classList.toggle("active-mobile-menu");

  if (mobilMenu.classList.contains("active-mobile-menu")) {
    hamburgerIcon.src = closeMenuImg;
    filter.style.display = "block";
  } else {
    hamburgerIcon.src = hamburgerImg;
    filter.style.display = "none";
  }
}
