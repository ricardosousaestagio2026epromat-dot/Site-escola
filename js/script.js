/* =========================
   SITE INICIADO
========================= */

console.log("Site iniciado com sucesso");

/* =========================
   SCROLL SUAVE DOS LINKS
========================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function (e) {

        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: 'smooth'
        });

    });

});

/* =========================
   ANIMAÇÃO AO FAZER SCROLL
========================= */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.card, .stat, .sobre-texto, .logo-parceiro'
).forEach(element => {

    observer.observe(element);

});

/* =========================
   BOTÃO VOLTAR AO TOPO
========================= */

const backToTop = document.createElement('button');

backToTop.innerHTML = "↑";

backToTop.id = "backToTop";

document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

window.addEventListener('scroll', () => {

    if (window.scrollY > 300) {

        backToTop.style.display = 'block';

    } else {

        backToTop.style.display = 'none';

    }

});

/* =========================
   FORMULÁRIO
========================= */

const form = document.querySelector('form');

if (form) {

    form.addEventListener('submit', function (e) {

        e.preventDefault();

        alert(
            "Mensagem enviada com sucesso! (Modo demonstração)"
        );

        form.reset();

    });

}
const menuToggle =
document.getElementById("menuToggle");

const nav =
document.querySelector("nav");

if(menuToggle){

    menuToggle.addEventListener(
        "click",
        ()=>{

            nav.classList.toggle("active");

        }
    );

}