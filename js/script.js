import { SpeedInsights } from "@vercel/speed-insights/next"

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = formulario.nome.value;
    const mensagem = formulario.mensagem.value;

    const texto = `Olá, meu nome é ${nome}.

${mensagem}`;

    const numero = "5585997655842";

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
});

/*==============================
    SCROLL REVEAL
==============================*/

const elementos = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

elementos.forEach((el)=>{
    observer.observe(el);
});