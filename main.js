const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
	const isOpen = nav.classList.toggle('open');
	menuToggle.setAttribute('aria-expanded', String(isOpen));
	menuToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});

nav.querySelectorAll('a').forEach((link) => {
	link.addEventListener('click', () => {
		nav.classList.remove('open');
		menuToggle.setAttribute('aria-expanded', 'false');
		menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
	});
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
const updateActiveLink = () => {
	const current = [...sections].find((section) => window.scrollY >= section.offsetTop - 100);
	navLinks.forEach((link) => link.classList.toggle('active', current?.id === link.getAttribute('href').slice(1)));
};
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();
