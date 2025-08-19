function handleAnimElement(element, classNameToAdd, heightElementMesure) {
  const { clientHeight } = document.documentElement;
  /* topElement = Distance en pixel entre le haut de l'élément et le haut de la fenêtre */
  /* Si c'est positif, l'élément est encore en dessous*/
  /* Si c’est négatif, c’est que le haut de l’élément est déjà passé au-dessus de l’écran. */
  const topElement = element.getBoundingClientRect().top;

  /* La condition dit : Si on a scrollé assez pour que l’élément soit arrivé dans la zone de déclenchement, alors on lui met la classe */
  if (topElement < clientHeight * heightElementMesure) {
    element.classList.add(classNameToAdd);
  }
}

// ----------------------------------------------------
const whyChooseSection = document.querySelector(".why-choose-section");
const whyChooseCards = document.querySelectorAll(".why-choose-card");

whyChooseCards.forEach((card) => {
  window.addEventListener("scroll", () => {
    handleAnimElement(card, "anim-why-card", 0.5);
  });
});
