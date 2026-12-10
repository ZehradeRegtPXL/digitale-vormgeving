// Mobiele navigatie en automatisch jaartal.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.setAttribute(
      "aria-label",
      menuIsOpen ? "Navigatie sluiten" : "Navigatie openen"
    );
  });
}

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});


// Wisselen tussen originele en bewerkte afbeeldingen

const imageButtons = document.querySelectorAll(".toggle-image");

imageButtons.forEach(button => {
  button.addEventListener("click", function () {

    const card = button.closest(".portfolio-card");
    const image = card.querySelector(".project-image");

    const editedImage = image.dataset.edited;
    const originalImage = image.dataset.original;

    const showingEdited = image.src.endsWith(editedImage);

    if (showingEdited) {
      image.src = originalImage;
      button.textContent = "Bekijk bewerkte versie ↗";
      image.alt = "Originele versie van het Photoshop ontwerp";
    } else {
      image.src = editedImage;
      button.textContent = "Bekijk origineel ↗";
      image.alt = "Bewerkte versie van het Photoshop ontwerp";
    }
  });
});
