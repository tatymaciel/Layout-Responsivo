const menuToggle = document.querySelector(".menu-toggle");
const menuNav = document.querySelector(".menu-nav");
const overlay = document.querySelector(".menu-overlay");

// Sons de clique
const clickOpen = new Audio("sounds/open.mp3");
const clickClose = new Audio("sounds/close.mp3");
clickOpen.volume = 0.3;
clickClose.volume = 0.3;

menuToggle.addEventListener("click", () => {
  const isActive = menuNav.classList.toggle("ativo");
  menuToggle.classList.toggle("ativo");
  overlay.classList.toggle("ativo");
  menuToggle.setAttribute("aria-expanded", isActive);

  if (isActive) { clickOpen.currentTime = 0; clickOpen.play(); }
  else { clickClose.currentTime = 0; clickClose.play(); }
});

overlay.addEventListener("click", () => {
  menuNav.classList.remove("ativo");
  menuToggle.classList.remove("ativo");
  overlay.classList.remove("ativo");
  menuToggle.setAttribute("aria-expanded", false);
  clickClose.currentTime = 0; clickClose.play();
});
