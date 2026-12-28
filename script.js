document.querySelectorAll(".menubar li").forEach((item) => {
    item.addEventListener("mousemove", (event) => {
        const box = item.getBoundingClientRect();
        const mouseX = event.clientX - box.left;
        const offset = (mouseX / box.width - 0.5) * 10;

        item.style.setProperty("--pull", `${offset}px`);
    });

    item.addEventListener("mouseleave", () => {
        item.style.setProperty("--pull", "0px");
    });
});

function darkmode() {
    document.getElementById("body").style.backgroundColor = "rgb(1, 1, 83)";
    document.querySelector(".move").style.webkitTextStroke = "2px white";
    document.querySelector(".head-text").style.color = "white";

    const badge = document.querySelector(".top-widgets button");
    badge.style.backgroundColor = "transparent";
    badge.style.color = "white";
    document.querySelector(".line").style.backgroundColor = "white";
    document.querySelector(".body-text").style.color = "white";
    document.querySelector(".footer").style.color = "white";
    document.querySelector(".scroll-arrow").style.color = "white";
    document.querySelector(".scroll-arrow").style.borderColor = "white";
    document.querySelector(".github-logo").style.color = "white";
    document.querySelector(".globe-logo").style.color = "white";
    document.querySelector(".menubar").classList.add("white-text");

    const button = document.querySelector(".moon-button");
    button.setAttribute("aria-label", "Switch to light mode");
    button.querySelector("svg").innerHTML = '<circle cx="12" cy="12" r="4" style="fill:none;stroke:currentColor;stroke-width:2"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round"/>';
    button.onclick = lightmode;
}

function lightmode() {
    document.getElementById("body").style.backgroundColor = "";
    document.querySelector(".move").style.webkitTextStroke = "";
    document.querySelector(".head-text").style.color = "";

    const badge = document.querySelector(".top-widgets button");
    badge.style.backgroundColor = "";
    badge.style.color = "";
    document.querySelector(".line").style.backgroundColor = "";
    document.querySelector(".body-text").style.color = "";
    document.querySelector(".footer").style.color = "";
    document.querySelector(".scroll-arrow").style.color = "";
    document.querySelector(".scroll-arrow").style.borderColor = "";
    document.querySelector(".github-logo").style.color = "";
    document.querySelector(".globe-logo").style.color = "";
    document.querySelector(".menubar").classList.remove("white-text");

    const button = document.querySelector(".moon-button");
    button.setAttribute("aria-label", "Switch to dark mode");
    button.querySelector("svg").innerHTML = '<path d="M20.35 15.65A9 9 0 0 1 8.35 3.65 9.75 9.75 0 1 0 20.35 15.65Z"/>';
    button.onclick = darkmode;
}
function animove(){
    document.getElementById("move").innerText = "MOVE."
}