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
    const body = document.getElementById("body");
    body.style.backgroundColor = "rgb(1, 1, 17)";

    document.querySelector(".move").style.webkitTextStroke = "2px white";
    document.querySelector(".head-text").style.color = "blueviolet";
    document.querySelector(".top-widgets button").style.backgroundColor = "transparent";
    document.querySelector(".top-widgets button").style.color = "white";
    document.querySelector(".line").style.backgroundColor = "white";
    document.querySelector(".footer").style.color = "white";
    document.querySelector(".scroll-arrow").style.color = "white";
    document.querySelector(".scroll-arrow").style.borderColor = "white";
    document.querySelector(".github-logo").style.color = "white";
    document.querySelector(".globe-logo").style.color = "white";
    document.querySelector(".menubar").classList.add("white-text");
    document.querySelector(".body-text").style.color = "White"

    const about = document.querySelector(".about");
    about.style.backgroundImage = "url(pictures/darkabout.png)";
    about.querySelectorAll(".sec1-text-body, .jour-body, .mile-text, .edu-body, .doings-body, .beyond-data1-text, .beyond-data2-body-text").forEach((el) => {
        el.style.color = "white";
    });
    about.querySelectorAll(".sec1-text-header, .jour-header, .edu-header, .doings-header, .beyond-header, .beyond-data2-left-text").forEach((el) => {
        el.style.color = "blueviolet";
    });
    about.querySelectorAll(".sec1-text-header span, .jour-header span, .edu-header span, .doings-header span, .beyond-header span").forEach((el) => {
        el.style.color = "#1748c8";
        el.style.webkitTextStroke = "1px white";
    });
    about.querySelectorAll(".sec1-text-title, .jour-title, .edu-title, .doings-title, .beyond-title, .beyond-data2-title").forEach((el) => {
        el.style.color = "white";
    });
    about.querySelectorAll(".sec1-text-line, .jour-line, .edu-line, .doings-line, .beyond-line, .beyond-data2-line").forEach((el) => {
        el.style.backgroundColor = "white";
    });

    const button = document.querySelector(".moon-button");
    button.setAttribute("aria-label", "Switch to light mode");
    button.style.borderColor = "white";
    button.querySelector("svg").innerHTML = '<circle cx="12" cy="12" r="4" style="fill:none;stroke:white;stroke-width:2"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" style="fill:none;stroke:white;stroke-width:2;stroke-linecap:round"/>';
    button.onclick = lightmode;
}

function lightmode() {
    document.getElementById("body").style.backgroundColor = "";
    document.querySelector(".move").style.webkitTextStroke = "";
    document.querySelector(".head-text").style.color = "";
    document.querySelector(".top-widgets button").style.backgroundColor = "";
    document.querySelector(".top-widgets button").style.color = "";
    document.querySelector(".line").style.backgroundColor = "";
    document.querySelector(".footer").style.color = "";
    document.querySelector(".scroll-arrow").style.color = "";
    document.querySelector(".scroll-arrow").style.borderColor = "";
    document.querySelector(".github-logo").style.color = "";
    document.querySelector(".globe-logo").style.color = "";
    document.querySelector(".menubar").classList.remove("white-text");
    document.querySelector(".body-text").style.color = "black"

    const about = document.querySelector(".about");
    about.style.backgroundImage = "url(pictures/lightabout.png)";
    about.querySelectorAll(".sec1-text-body, .jour-body, .mile-text, .edu-body, .doings-body, .beyond-data1-text, .beyond-data2-body-text").forEach((el) => {
        el.style.color = "";
    });
    about.querySelectorAll(".sec1-text-header, .jour-header, .edu-header, .doings-header, .beyond-header, .beyond-data2-left-text").forEach((el) => {
        el.style.color = "";
    });
    about.querySelectorAll(".sec1-text-header span, .jour-header span, .edu-header span, .doings-header span, .beyond-header span").forEach((el) => {
        el.style.color = "";
        el.style.webkitTextStroke = "";
    });
    about.querySelectorAll(".sec1-text-title, .jour-title, .edu-title, .doings-title, .beyond-title, .beyond-data2-title").forEach((el) => {
        el.style.color = "";
    });
    about.querySelectorAll(".sec1-text-line, .jour-line, .edu-line, .doings-line, .beyond-line, .beyond-data2-line").forEach((el) => {
        el.style.backgroundColor = "";
    });

    const button = document.querySelector(".moon-button");
    button.setAttribute("aria-label", "Switch to dark mode");
    button.style.borderColor = "";
    button.querySelector("svg").innerHTML = '<path d="M20.35 15.65A9 9 0 0 1 8.35 3.65 9.75 9.75 0 1 0 20.35 15.65Z"/>';
    button.onclick = darkmode;
}
function animove(){
    document.getElementById("move").innerText = "MOVE."
}
function about(){
    scr
}