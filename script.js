const botonMenu = document.querySelector(".menu-boton");
const menu = document.querySelector("#menu");
const links = document.querySelectorAll("#menu a");

botonMenu.addEventListener("click", function () {
	const abierto = menu.classList.toggle("abierto");
	botonMenu.setAttribute("aria-expanded", abierto);
});

links.forEach((link) => {
	link.addEventListener("click", () => {
		menu.classList.remove("abierto");
		botonMenu.setAttribute("aria-expanded", "false");
	});
});
