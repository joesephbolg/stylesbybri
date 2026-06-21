/* ==========================
LOADER
========================== */

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 2000);
});

/* ==========================
STICKY NAVBAR EFFECT
========================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background = "#ffffff";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.08)";
        header.style.transition = "0.4s";

    }else{

        header.style.background = "rgba(255,255,255,0.95)";
        header.style.boxShadow = "none";

    }

});

/* ==========================
SMOOTH SCROLLING
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: "smooth"
            });

        }

    });

});

/* ==========================
SCROLL REVEAL ANIMATION
========================== */

const reveals = document.querySelectorAll(
    ".card, .gallery-item, .about-image, .about-text, .why-grid div, .cta"
);

function revealElements(){

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("active-reveal");

        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();

/* ==========================
ACTIVE MENU LINK
========================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if(scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href") === "#" + current
        ){

            link.classList.add("active");

        }

    });

});

/* ==========================
BACK TO TOP BUTTON
========================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        topBtn.style.opacity = "1";
        topBtn.style.visibility = "visible";

    }else{

        topBtn.style.opacity = "0";
        topBtn.style.visibility = "hidden";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* ==========================
FLOATING HERO EFFECT
========================== */

const heroContent = document.querySelector(".hero-content");

if(heroContent){

    setInterval(() => {

        heroContent.animate(
        [
            {transform:"translateY(0px)"},
            {transform:"translateY(-10px)"},
            {transform:"translateY(0px)"}
        ],
        {
            duration:3000,
            iterations:1
        });

    },3000);

}

/* ==========================
PARALLAX HERO
========================== */

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.5 + "px";

});

/* ==========================
TEXT TYPING EFFECT
========================== */

const heroTitle = document.querySelector(".hero h3");

if(heroTitle){

    const text = "Luxury Fashion House";

    heroTitle.textContent = "";

    let i = 0;

    function typeText(){

        if(i < text.length){

            heroTitle.textContent += text.charAt(i);

            i++;

            setTimeout(typeText,100);

        }

    }

    typeText();

}

/* ==========================
GALLERY HOVER GLOW
========================== */

document.querySelectorAll(".gallery-item").forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.style.boxShadow =
        "0 20px 50px rgba(11,122,75,0.4)";

    });

    item.addEventListener("mouseleave", () => {

        item.style.boxShadow =
        "0 15px 40px rgba(0,0,0,0.08)";

    });

});

/* ==========================
WELCOME ANIMATION
========================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "1.5s";
        document.body.style.opacity = "1";

    },300);

});