
const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {

    menuButton.classList.toggle("active");
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        menuButton.setAttribute("aria-label", "Mbyll menunë");
    } else {
        menuButton.setAttribute("aria-label", "Hap menunë");
    }

});
