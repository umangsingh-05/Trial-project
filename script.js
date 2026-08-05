const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () =>
{
    if(window.scrollY > 20)
    {
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,.12)";
    }
    else
    {
        navbar.style.boxShadow = "none";
    }
});

const buttons = document.querySelectorAll(".category-bar button");

buttons.forEach(button =>
{
    button.addEventListener("click", () =>
    {
        buttons.forEach(btn => btn.classList.remove("active-category"));
        button.classList.add("active-category");
    });
});

const input = document.getElementById("explore-input");
const generateBtn = document.querySelector(".prompt-box .btn-primary");

if(generateBtn)
{
    generateBtn.addEventListener("click", function(e)
    {
        if(input.value.trim() === "")
        {
            e.preventDefault();
            alert("Please enter a prompt first.");
            input.focus();
        }
    });
}

const observer = new IntersectionObserver(entries =>
{
    entries.forEach(entry =>
    {
        if(entry.isIntersecting)
        {
            entry.target.classList.add("show");
        }
    });
},
{
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section =>
{
    section.classList.add("hidden");
    observer.observe(section);
});

const placeholders =
[
    "Moon rising over mountains",
    "Futuristic city in rain",
    "Pirate ship in storm",
    "Cyberpunk village",
    "Ocean made of glass"
];

let current = 0;

setInterval(() =>
{
    if(input)
    {
        input.placeholder = "🔍 " + placeholders[current];
        current++;

        if(current >= placeholders.length)
        {
            current = 0;
        }
    }
}, 2500);

document.querySelectorAll('a[href^="#"]').forEach(anchor =>
{
    anchor.addEventListener("click", function(e)
    {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target)
        {
            target.scrollIntoView(
            {
                behavior: "smooth"
            });
        }
    });
});

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.id = "topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () =>
{
    topBtn.style.display = window.scrollY > 500 ? "block" : "none";
});

topBtn.addEventListener("click", () =>
{
    window.scrollTo(
    {
        top: 0,
        behavior: "smooth"
    });
});

document.querySelectorAll("img").forEach(img =>
{
    img.loading = "lazy";
});

const navLinks = document.querySelectorAll(".nav-links a");
const menuToggle = document.getElementById("menu-toggle");

navLinks.forEach(link =>
{
    link.addEventListener("click", () =>
    {
        if(menuToggle)
        {
            menuToggle.checked = false;
        }
    });
});

document.querySelectorAll(".explore-card, .business-card, .template-card")
.forEach(card =>
{
    card.addEventListener("mouseenter", () =>
    {
        card.style.transform = "translateY(-8px) scale(1.02)";
    });

    card.addEventListener("mouseleave", () =>
    {
        card.style.transform = "translateY(0) scale(1)";
    });
});