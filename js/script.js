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
const searchInput =
document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener(
        "keyup",
        () => {

            const value =
            searchInput.value.toLowerCase();

            document
            .querySelectorAll(".curso-card")
            .forEach(card => {

                const text =
                card.innerText.toLowerCase();

                card.style.display =
                text.includes(value)
                ? "block"
                : "none";

            });

        }
    );

}
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index){

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    dots.forEach(dot =>
        dot.classList.remove("active")
    );

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

document.querySelector(".next")
.addEventListener("click", () => {

    current++;

    if(current >= slides.length){

        current = 0;

    }

    showSlide(current);

});

document.querySelector(".prev")
.addEventListener("click", () => {

    current--;

    if(current < 0){

        current = slides.length - 1;

    }

    showSlide(current);

});

setInterval(() => {

    current++;

    if(current >= slides.length){

        current = 0;

    }

    showSlide(current);

}, 5000);
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 80){

        header.classList.add("scroll");

    }else{

        header.classList.remove("scroll");

    }

});
